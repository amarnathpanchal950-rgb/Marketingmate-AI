import json
import os
import re
from typing import Any, Dict, List

from models.schemas import (
    CampaignSuggestionRequest,
    ContentGenerationRequest,
    MarketingDoctorRequest,
    OffersRequest,
    SegmentationRequest,
)

try:
    from google import genai
    from google.genai import types
    HAS_GENAI = True
except ImportError:
    HAS_GENAI = False


def _get_gemini_client():
    api_key = os.getenv("GEMINI_API_KEY", "").strip()
    if not api_key or api_key == "your_gemini_api_key_here" or not HAS_GENAI:
        return None
    return genai.Client(api_key=api_key)


def _extract_json(text: str) -> Any:
    cleaned = text.strip()
    # Remove markdown code fences if present
    cleaned = re.sub(r"^```(?:json)?\s*", "", cleaned)
    cleaned = re.sub(r"\s*```$", "", cleaned)
    return json.loads(cleaned)


def _call_gemini_json(prompt: str) -> Any:
    client = _get_gemini_client()
    if client is None:
        return None

    model_name = os.getenv("GEMINI_MODEL", "gemini-2.5-flash")
    try:
        response = client.models.generate_content(
            model=model_name,
            contents=prompt,
            config=types.GenerateContentConfig(
                response_mime_type="application/json",
                temperature=0.7,
            ),
        )
        if not response or not response.text:
            return None
        return _extract_json(response.text)
    except Exception as exc:
        print(f"[MarketMate Gemini Fallback] Gemini call failed: {exc}")
        return None


def generate_content(req: ContentGenerationRequest) -> Dict[str, Any]:
    biz = req.business_profile
    biz_name = biz.business_name if biz else "Your Local Shop"
    biz_type = biz.business_type if biz else "Local Business"
    location = biz.location if biz else "your neighborhood"
    price_str = f"₹{int(req.product_price)}" if req.product_price else "special price"

    prompt = f"""
You are MarketMate AI, a warm, plain-English marketing helper for non-technical small business owners in India.
Generate 3 distinct, ready-to-post marketing content variants as valid JSON.

Business: {biz_name} ({biz_type}) in {location}
Product/Service: {req.product_name} ({price_str})
Details: {req.product_description or 'Freshly crafted local favorite'}
Platform: {req.platform}
Tone: {req.tone}
Goal: {req.goal}
Extra notes: {req.custom_notes or 'None'}

Return JSON matching this exact structure:
{{
  "variants": [
    {{
      "title": "Short catchy angle name",
      "caption": "Ready-to-post caption in plain friendly language with emojis",
      "hashtags": ["#tag1", "#tag2", "#tag3", "#tag4", "#tag5"],
      "promo_text": "Short punchy 1-line offer or WhatsApp/story text",
      "best_time_to_post": "e.g., Today 6:30 PM - 8:00 PM",
      "visual_tip": "Simple photo/video tip anyone can shoot on a phone"
    }}
  ]
}}
"""
    ai_data = _call_gemini_json(prompt)
    if ai_data and isinstance(ai_data.get("variants"), list) and len(ai_data["variants"]) > 0:
        return {
            "source": "gemini",
            "platform": req.platform,
            "tone": req.tone,
            "variants": ai_data["variants"][:3],
        }

    # Dynamic tailored fallback so demo never breaks
    tone_map = {
        "Fun": ("🎉 Good vibes alert!", "Grab yours before today's batch disappears!"),
        "Premium": ("✨ Crafted with care.", "Elevate your everyday moments with quality you can taste."),
        "Friendly": ("💛 Hey neighbors!", "Drop by today — we saved the best ones just for you."),
    }
    opener, closer = tone_map.get(req.tone, tone_map["Friendly"])
    slug = re.sub(r"[^a-zA-Z0-9]", "", biz_name) or "LocalBusiness"
    prod_slug = re.sub(r"[^a-zA-Z0-9]", "", req.product_name) or "Special"

    if req.platform == "WhatsApp":
        variants = [
            {
                "title": "Warm VIP Broadcast",
                "caption": f"{opener}\n\nFreshly ready at *{biz_name}* ({location}): *{req.product_name}* for just {price_str}! 🙌\n\n{req.product_description or 'Made fresh today with love.'}\n\nReply *YES* to reserve yours or walk in before 8 PM! {closer}",
                "hashtags": [f"#{slug}", f"#{prod_slug}", "#LocalFavorite", "#WhatsAppExclusive"],
                "promo_text": f"Show this WhatsApp message at {biz_name} for a quick priority pick-up!",
                "best_time_to_post": "11:30 AM or 5:30 PM",
                "visual_tip": "Attach one bright close-up photo taken near a window.",
            },
            {
                "title": "Evening Treat Reminder",
                "caption": f"Looking for a quick evening pick-me-up near {location}? 😋\n\nTry our *{req.product_name}* ({price_str}) today at *{biz_name}*.\n\nBring a friend along — everything feels better shared!",
                "hashtags": [f"#{slug}", "#EveningVibes", "#SupportLocal"],
                "promo_text": f"Today only: Ask for the '{req.product_name} Buddy Deal' at the counter.",
                "best_time_to_post": "4:30 PM - 6:00 PM",
                "visual_tip": "Send a 5-second vertical clip showing your counter or packaging.",
            },
        ]
    else:
        variants = [
            {
                "title": "Storytelling Spotlight",
                "caption": f"{opener}\n\nMeet our crowd favorite at {biz_name}: {req.product_name} ({price_str}). {req.product_description or 'Crafted fresh every single day for our amazing community.'}\n\nVisit us in {location} today! {closer}",
                "hashtags": [f"#{slug}", f"#{prod_slug}", "#SupportLocal", "#SmallBusinessLove", "#MadeWithCare"],
                "promo_text": f"Tap 'Save' & show this post at {biz_name} for a smile + bonus treat!",
                "best_time_to_post": "6:30 PM - 8:30 PM",
                "visual_tip": "Shoot in natural daylight at a 45-degree angle with clean background.",
            },
            {
                "title": "Quick Value Hook",
                "caption": f"Why settle for ordinary when {req.product_name} is right around the corner in {location}? ✨\n\nAt {biz_name}, quality comes first — starting at {price_str}. Tag someone you'd share this with! 👇",
                "hashtags": [f"#{slug}", "#LocalGems", "#TrendingNearYou", "#QualityFirst", "#WeekendPlans"],
                "promo_text": f"Limited fresh batch today — DM us 'ORDER' to hold yours!",
                "best_time_to_post": "12:30 PM - 2:00 PM",
                "visual_tip": "Add a text sticker on your photo showing the price clearly.",
            },
            {
                "title": "Behind-the-Scenes Trust",
                "caption": f"A peek behind our counter at {biz_name} 👀\n\nEvery {req.product_name} goes through our personal quality check before reaching your hands. Thank you for supporting a small local dream in {location}! 💛",
                "hashtags": [f"#{slug}", "#BehindTheScenes", "#SmallBizOwner", "#ShopLocalIndia", "#CommunityFirst"],
                "promo_text": f"Drop by {biz_name} this week — {price_str} everyday value!",
                "best_time_to_post": "7:00 PM - 9:00 PM",
                "visual_tip": "Snap a smiling photo of you or your team holding the product.",
            },
        ]

    return {
        "source": "fallback",
        "platform": req.platform,
        "tone": req.tone,
        "variants": variants,
    }


def suggest_campaigns(req: CampaignSuggestionRequest) -> Dict[str, Any]:
    biz = req.business_profile
    product_names = ", ".join([p.name for p in req.products[:5]]) or biz.products_summary or "Signature offerings"

    prompt = f"""
You are MarketMate AI, helping a non-technical small business owner plan simple, high-ROI marketing campaigns.
Return valid JSON with 4 realistic campaigns scheduled over the next {req.duration_days} days.

Business: {biz.business_name} ({biz.business_type}) in {biz.location}
Products: {product_names}
Target Audience: {biz.target_audience}
Monthly Budget: {biz.monthly_budget}
Goal: {req.goal}

Return JSON:
{{
  "campaigns": [
    {{
      "id": "camp-1",
      "title": "Campaign name",
      "goal": "Clear simple goal",
      "budget": "e.g. ₹1,200",
      "duration": "e.g. Days 1–4",
      "start_day": 1,
      "end_day": 4,
      "channels": ["Instagram", "WhatsApp"],
      "target_segment": "Who it targets",
      "expected_outcome": "Plain English expected result",
      "action_steps": ["Step 1", "Step 2", "Step 3"],
      "status": "Suggested"
    }}
  ]
}}
"""
    ai_data = _call_gemini_json(prompt)
    if ai_data and isinstance(ai_data.get("campaigns"), list) and len(ai_data["campaigns"]) > 0:
        return {"source": "gemini", "campaigns": ai_data["campaigns"][:4]}

    top_product = req.products[0].name if req.products else "Best Seller"
    return {
        "source": "fallback",
        "campaigns": [
            {
                "id": "camp-1",
                "title": f"{top_product} Neighborhood Buzz",
                "goal": req.goal,
                "budget": "₹800",
                "duration": "Days 1–4",
                "start_day": 1,
                "end_day": 4,
                "channels": ["Instagram", "WhatsApp"],
                "target_segment": "Local Walk-ins & Repeat Customers",
                "expected_outcome": "+25% weekend inquiries & 15–25 new walk-ins",
                "action_steps": [
                    f"Post 1 Reel/photo showing {top_product} being prepared",
                    "Send a short WhatsApp broadcast to past customers",
                    "Put a small QR/offer tent card at your billing counter",
                ],
                "status": "Ready to Launch",
            },
            {
                "id": "camp-2",
                "title": "Bring-a-Friend Midweek Boost",
                "goal": "Fix slow Tuesday–Thursday hours",
                "budget": "₹600",
                "duration": "Days 5–8",
                "start_day": 5,
                "end_day": 8,
                "channels": ["WhatsApp", "Facebook"],
                "target_segment": "College Students & Office Teams",
                "expected_outcome": "+30% midweek afternoon orders",
                "action_steps": [
                    "Launch a '2-for-1' or combo deal between 2 PM and 5 PM",
                    "Post in 2 local community Facebook/WhatsApp groups",
                    "Ask happy customers to tag a friend on Instagram Stories",
                ],
                "status": "Suggested",
            },
            {
                "id": "camp-3",
                "title": "Customer Love & Reviews Sprint",
                "goal": "Build trust on Google Maps & Instagram",
                "budget": "₹400",
                "duration": "Days 9–11",
                "start_day": 9,
                "end_day": 11,
                "channels": ["Instagram", "Google Maps"],
                "target_segment": "First-time Neighborhood Explorers",
                "expected_outcome": "15+ fresh 5-star reviews & higher local search rank",
                "action_steps": [
                    "Share customer selfies/testimonials on Instagram Stories",
                    "Offer a tiny thank-you treat for leaving a Google review",
                    "Reply warmly to every comment and DM within 2 hours",
                ],
                "status": "Suggested",
            },
            {
                "id": "camp-4",
                "title": "Weekend VIP Flash Drop",
                "goal": "Maximize Friday–Sunday sales",
                "budget": "₹1,200",
                "duration": "Days 12–14",
                "start_day": 12,
                "end_day": 14,
                "channels": ["Instagram", "WhatsApp", "Facebook"],
                "target_segment": "Weekend Families & Young Professionals",
                "expected_outcome": "2.8x return on ad spend over the weekend",
                "action_steps": [
                    "Boost your top-performing post to a 3 km radius around your shop",
                    "Create urgency with a '48-hour weekend special' sticker",
                    "Track redemptions with a simple keyword code at checkout",
                ],
                "status": "Suggested",
            },
        ],
    }


def segment_customers(req: SegmentationRequest) -> Dict[str, Any]:
    biz = req.business_profile
    prompt = f"""
You are MarketMate AI. Identify 4 practical customer segments for this small business so the owner immediately knows who buys from them and where to reach them.

Business: {biz.business_name} ({biz.business_type}) in {biz.location}
Products: {biz.products_summary or ', '.join(p.name for p in req.products)}
Owner's audience note: {biz.target_audience}

Return valid JSON:
{{
  "segments": [
    {{
      "id": "seg-1",
      "name": "Segment Name",
      "size_percent": 35,
      "age_group": "e.g. 18-24",
      "interests": ["Interest 1", "Interest 2", "Interest 3"],
      "best_channel": "Instagram Reels",
      "peak_time": "4 PM - 8 PM",
      "avg_spend": "₹350",
      "messaging_tip": "Plain English tip on what to say to them",
      "color": "#14b8a6"
    }}
  ]
}}
Make sure size_percent across the 4 segments adds up to 100. Use distinct hex colors from: #14b8a6, #10b981, #8b5cf6, #38bdf8.
"""
    ai_data = _call_gemini_json(prompt)
    if ai_data and isinstance(ai_data.get("segments"), list) and len(ai_data["segments"]) > 0:
        return {"source": "gemini", "segments": ai_data["segments"][:4]}

    return {
        "source": "fallback",
        "segments": [
            {
                "id": "seg-1",
                "name": "College Students & Gen-Z",
                "size_percent": 34,
                "age_group": "18–25 yrs",
                "interests": ["Aesthetic reels", "Budget combos", "Hangout spots"],
                "best_channel": "Instagram Reels & Stories",
                "peak_time": "3:00 PM – 7:00 PM",
                "avg_spend": "₹280 / visit",
                "messaging_tip": "Lead with fun visuals, student-friendly combos, and shareable moments.",
                "color": "#14b8a6",
            },
            {
                "id": "seg-2",
                "name": "Local Office Workers",
                "size_percent": 28,
                "age_group": "25–38 yrs",
                "interests": ["Quick service", "Quality consistency", "Weekday perks"],
                "best_channel": "WhatsApp Broadcasts",
                "peak_time": "12:30 PM – 2:30 PM",
                "avg_spend": "₹450 / visit",
                "messaging_tip": "Highlight speed, freshness, and convenient pre-order or lunch bundles.",
                "color": "#8b5cf6",
            },
            {
                "id": "seg-3",
                "name": "Neighborhood Families",
                "size_percent": 24,
                "age_group": "30–50 yrs",
                "interests": ["Weekend treats", "Value packs", "Clean & trusted"],
                "best_channel": "Facebook & WhatsApp",
                "peak_time": "Sat–Sun 5:00 PM – 9:00 PM",
                "avg_spend": "₹850 / visit",
                "messaging_tip": "Focus on trust, warmth, family packs, and festival gifting options.",
                "color": "#10b981",
            },
            {
                "id": "seg-4",
                "name": "Repeat VIP Regulars",
                "size_percent": 14,
                "age_group": "22–45 yrs",
                "interests": ["New launches", "Loyalty rewards", "Personal touch"],
                "best_channel": "Direct WhatsApp VIP List",
                "peak_time": "Anytime",
                "avg_spend": "₹620 / visit",
                "messaging_tip": "Give them early access to new items and a simple '5th visit free' thank you.",
                "color": "#38bdf8",
            },
        ],
    }


def recommend_offers(req: OffersRequest) -> Dict[str, Any]:
    biz = req.business_profile
    products = ", ".join(p.name for p in req.products[:5]) or biz.products_summary or "Popular items"

    prompt = f"""
You are MarketMate AI. Recommend 4 profit-smart promotional offers for a small business.
Business: {biz.business_name} ({biz.business_type}) in {biz.location}
Products: {products}
Occasion/Timing: {req.occasion}

Return valid JSON:
{{
  "offers": [
    {{
      "id": "off-1",
      "offer_type": "Combo",
      "title": "Offer headline",
      "description": "Simple description customer immediately understands",
      "promo_code": "SHORTCODE",
      "expected_impact": "+28% average order value",
      "lift_percent": 28,
      "best_for": "Slow weekday afternoons",
      "margin_tip": "Plain English tip to protect profit margin"
    }}
  ]
}}
Use offer_type values among: Combo, BOGO, Festival Deal, Loyalty.
"""
    ai_data = _call_gemini_json(prompt)
    if ai_data and isinstance(ai_data.get("offers"), list) and len(ai_data["offers"]) > 0:
        return {"source": "gemini", "offers": ai_data["offers"][:4]}

    lead_item = req.products[0].name if req.products else "Signature Item"
    second_item = req.products[1].name if len(req.products) > 1 else "Add-on Treat"

    return {
        "source": "fallback",
        "offers": [
            {
                "id": "off-1",
                "offer_type": "Combo",
                "title": f"Power Pair: {lead_item} + {second_item}",
                "description": f"Bundle {lead_item} with {second_item} at 15% off instead of discounting a single item.",
                "promo_code": "PAIR15",
                "expected_impact": "+32% average bill size",
                "lift_percent": 32,
                "best_for": "Increasing order value without hurting margins",
                "margin_tip": "Pair your highest-margin add-on with your best-seller so every combo stays profitable.",
            },
            {
                "id": "off-2",
                "offer_type": "BOGO",
                "title": "Happy Hour 2-for-1 (Tue–Thu, 3–5 PM)",
                "description": "Buy 1 get the 2nd at 50% off (or BOGO on select items) only during your quietest hours.",
                "promo_code": "BUDDY50",
                "expected_impact": "+40% midweek footfall",
                "lift_percent": 40,
                "best_for": "Filling empty afternoon slots",
                "margin_tip": "Restrict to quiet hours only so full-price weekend buyers aren't discounted.",
            },
            {
                "id": "off-3",
                "offer_type": "Loyalty",
                "title": "5-Visit Neighbor Stamp Card",
                "description": "Buy 4 times and get a free surprise treat or ₹150 off on the 5th visit.",
                "promo_code": "VIP5",
                "expected_impact": "2.4x repeat customer rate",
                "lift_percent": 25,
                "best_for": "Turning first-timers into weekly regulars",
                "margin_tip": "A free treat costs less than paying for new ads to acquire a stranger.",
            },
            {
                "id": "off-4",
                "offer_type": "Festival Deal",
                "title": f"{req.occasion or 'Weekend'} Celebration Pack",
                "description": "Limited-edition gift or group box with free personalized note & priority pickup.",
                "promo_code": "FESTIVE",
                "expected_impact": "+38% weekend bookings",
                "lift_percent": 38,
                "best_for": "Capturing group & family spending",
                "margin_tip": "Take pre-orders via WhatsApp to eliminate inventory waste.",
            },
        ],
    }


def analyze_marketing_doctor(req: MarketingDoctorRequest) -> Dict[str, Any]:
    biz = req.business_profile
    m = req.metrics
    roi = round((m.revenue_generated - m.ad_spend) / m.ad_spend, 2) if m.ad_spend > 0 else 3.0
    ctr = round((m.clicks / m.reach) * 100, 2) if m.reach > 0 else 0

    prompt = f"""
You are "AI Marketing Doctor" inside MarketMate AI. Analyze this small business's marketing health in plain, encouraging, non-technical language.

Business: {biz.business_name} ({biz.business_type}) in {biz.location}
Metrics:
- Reach: {m.reach}
- Engagement Rate: {m.engagement_rate}%
- Link/Profile Clicks: {m.clicks} (CTR ~{ctr}%)
- Orders/Conversions: {m.conversions}
- Ad Spend: ₹{m.ad_spend}
- Revenue Generated: ₹{m.revenue_generated} (ROI ~{roi}x)
- Top Channel: {m.top_channel}
- Posting Frequency: {m.posting_frequency_per_week} posts/week

Return valid JSON:
{{
  "health_score": 72,
  "grade_label": "Good — Room to Grow",
  "summary": "2-sentence warm diagnosis in plain English",
  "problems": [
    {{
      "severity": "high",
      "title": "Short problem title",
      "plain_explanation": "Why this matters in everyday business terms"
    }}
  ],
  "improvements": [
    {{
      "priority": "Quick Win",
      "action": "Clear action title",
      "expected_result": "e.g. +20% more clicks",
      "how_to_do_it": "Simple 1-sentence step the owner can do today"
    }}
  ]
}}
"""
    ai_data = _call_gemini_json(prompt)
    if ai_data and isinstance(ai_data.get("health_score"), (int, float)):
        return {
            "source": "gemini",
            "health_score": max(10, min(100, int(ai_data["health_score"]))),
            "grade_label": ai_data.get("grade_label", "Healthy Momentum"),
            "summary": ai_data.get("summary", ""),
            "problems": ai_data.get("problems", [])[:4],
            "improvements": ai_data.get("improvements", [])[:4],
        }

    # Intelligent rule-based fallback scoring based on the user's real input numbers
    score = 45
    if m.engagement_rate >= 3.5:
        score += 15
    elif m.engagement_rate >= 2.0:
        score += 8

    if m.posting_frequency_per_week >= 4:
        score += 15
    elif m.posting_frequency_per_week >= 2:
        score += 8

    if roi >= 2.5:
        score += 15
    elif roi >= 1.2:
        score += 8

    if ctr >= 2.5:
        score += 10
    elif ctr >= 1.5:
        score += 5

    score = max(25, min(96, score))
    if score >= 80:
        grade = "Thriving & Strong"
    elif score >= 62:
        grade = "Healthy — Ready to Scale"
    else:
        grade = "Needs Care — Quick Fixes Available"

    problems = []
    if m.posting_frequency_per_week < 3:
        problems.append({
            "severity": "high",
            "title": f"Only {m.posting_frequency_per_week} posts per week",
            "plain_explanation": "Local customers forget shops they don't see regularly. Posting less than 3 times a week lowers your free visibility.",
        })
    if ctr < 2.5:
        problems.append({
            "severity": "medium",
            "title": "People see your posts, but few tap or message",
            "plain_explanation": f"Only {ctr}% of people who saw your posts clicked through. Your posts need a clearer 'What to do next' line.",
        })
    if m.engagement_rate < 3.0:
        problems.append({
            "severity": "medium",
            "title": "Low comments & shares",
            "plain_explanation": "Posts without questions or behind-the-scenes photos get fewer replies, so apps show them to fewer neighbors.",
        })
    if not problems:
        problems.append({
            "severity": "low",
            "title": "Reliance on a single channel",
            "plain_explanation": f"Most traffic comes from {m.top_channel}. Adding WhatsApp follow-ups will protect your sales.",
        })

    improvements = [
        {
            "priority": "Quick Win",
            "action": "Add a clear call-to-action on every post",
            "expected_result": "+25% more DMs & walk-ins",
            "how_to_do_it": f"End every caption with: 'Show this post at {biz.business_name} or DM ORDER to reserve yours today.'",
        },
        {
            "priority": "High Impact",
            "action": "Boost to 3–4 short posts per week",
            "expected_result": "+35% free local reach",
            "how_to_do_it": "Use MarketMate's Content Generator every Sunday night to prepare 4 posts in 5 minutes.",
        },
        {
            "priority": "High Impact",
            "action": "Start a WhatsApp VIP broadcast list",
            "expected_result": "2x repeat customer visits",
            "how_to_do_it": "Save numbers of happy customers (with permission) and send 1 weekend offer every Friday at 5 PM.",
        },
    ]

    return {
        "source": "fallback",
        "health_score": score,
        "grade_label": grade,
        "summary": f"{biz.business_name} is generating a {roi}x return on ₹{int(m.ad_spend)} spend, with {m.conversions} conversions. Fixing posting consistency and clearer call-to-actions can unlock immediate extra walk-ins.",
        "problems": problems,
        "improvements": improvements,
    }
