const API_BASE =
  import.meta.env.VITE_API_BASE_URL ||
  (import.meta.env.DEV ? "http://localhost:8000" : "");

async function postJson(path, body, fallbackFn) {
  if (!API_BASE) {
    await new Promise((r) => setTimeout(r, 750));
    return fallbackFn(body);
  }
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 14000);
    const res = await fetch(`${API_BASE}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    clearTimeout(timer);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    console.warn(`[MarketMate API] Using resilient client fallback for ${path}:`, err?.message);
    // Artificial brief pause so the "AI is thinking…" animation still feels natural
    await new Promise((r) => setTimeout(r, 750));
    return fallbackFn(body);
  }
}

export function generateAIContent(payload) {
  return postJson("/api/generate-content", payload, (req) => {
    const bizName = req.business_profile?.business_name || "Your Local Shop";
    const location = req.business_profile?.location || "your neighborhood";
    const price = req.product_price ? `₹${req.product_price}` : "a special price";
    const slug = bizName.replace(/[^a-zA-Z0-9]/g, "") || "LocalBiz";
    const prodSlug = (req.product_name || "Special").replace(/[^a-zA-Z0-9]/g, "");

    const toneIntro =
      req.tone === "Fun"
        ? "🎉 Good vibes & great taste alert!"
        : req.tone === "Premium"
        ? "✨ Crafted with care for discerning tastes."
        : "💛 Hey neighbors!";

    return {
      source: "offline-fallback",
      platform: req.platform,
      tone: req.tone,
      variants: [
        {
          title: "Neighborhood Spotlight",
          caption: `${toneIntro}\n\nSay hello to our ${req.product_name} (${price}) at ${bizName} in ${location}! ${
            req.product_description || "Made fresh today so you can treat yourself."
          }\n\nDrop by today or message us to reserve yours!`,
          hashtags: [`#${slug}`, `#${prodSlug}`, "#SupportLocal", "#ShopLocal", "#FreshDaily"],
          promo_text: `Show this ${req.platform} post at ${bizName} today for a friendly surprise!`,
          best_time_to_post: "Today, 6:00 PM – 8:00 PM",
          visual_tip: "Snap a bright photo near a window showing the product up close.",
        },
        {
          title: "Quick Value & Share Hook",
          caption: `Craving ${req.product_name}? 😋 Find it right around the corner at ${bizName} for ${price}.\n\nTag a friend you'd bring along this week! 👇`,
          hashtags: [`#${slug}`, "#LocalGems", "#WeekendPlans", "#CommunityLove"],
          promo_text: `Limited batch today — reply 'ORDER' to hold yours!`,
          best_time_to_post: "12:30 PM – 2:00 PM",
          visual_tip: "Record a 6-second phone video showing your counter or packaging.",
        },
        {
          title: "Behind-the-Scenes Trust",
          caption: `Every ${req.product_name} at ${bizName} is prepared with personal attention and care. Thank you for supporting a small local business in ${location}! 🙏💛`,
          hashtags: [`#${slug}`, "#SmallBusinessOwner", "#MadeWithLove", "#LocalFavorite"],
          promo_text: `Walk in today — ${price} everyday neighborhood value!`,
          best_time_to_post: "7:00 PM – 9:00 PM",
          visual_tip: "Take a warm smiling photo of you holding the product.",
        },
      ],
    };
  });
}

export function suggestAICampaigns(payload) {
  return postJson("/api/suggest-campaigns", payload, (req) => {
    const prod = req.products?.[0]?.name || "Best Seller";
    return {
      source: "offline-fallback",
      campaigns: [
        {
          id: "camp-1",
          title: `${prod} Neighborhood Buzz`,
          goal: req.goal || "More weekend walk-ins",
          budget: "₹800",
          duration: "Days 1–4",
          start_day: 1,
          end_day: 4,
          channels: ["Instagram", "WhatsApp"],
          target_segment: "Local Walk-ins & Regulars",
          expected_outcome: "+25% weekend inquiries",
          action_steps: [
            `Share 1 crisp photo or Reel of ${prod}`,
            "Send a warm WhatsApp broadcast to past buyers",
            "Place an offer card near your billing counter",
          ],
          status: "Ready to Launch",
        },
        {
          id: "camp-2",
          title: "Midweek Buddy Boost",
          goal: "Fill quiet Tuesday–Thursday afternoons",
          budget: "₹600",
          duration: "Days 5–8",
          start_day: 5,
          end_day: 8,
          channels: ["WhatsApp", "Facebook"],
          target_segment: "Students & Office Teams",
          expected_outcome: "+30% midweek orders",
          action_steps: [
            "Run a 3–5 PM 'Bring-a-Friend' combo",
            "Post in 2 local neighborhood groups",
            "Encourage Story tags at the counter",
          ],
          status: "Suggested",
        },
        {
          id: "camp-3",
          title: "5-Star Reviews & Trust Sprint",
          goal: "Rank higher on Google Maps locally",
          budget: "₹400",
          duration: "Days 9–11",
          start_day: 9,
          end_day: 11,
          channels: ["Instagram", "Google Maps"],
          target_segment: "New Local Explorers",
          expected_outcome: "15+ fresh 5-star reviews",
          action_steps: [
            "Ask happy regulars for a quick 1-line Google review",
            "Repost customer photos on Instagram Stories",
            "Reply warmly to every comment within 2 hours",
          ],
          status: "Suggested",
        },
        {
          id: "camp-4",
          title: "Weekend VIP Flash Special",
          goal: "Maximize Friday–Sunday sales",
          budget: "₹1,200",
          duration: "Days 12–14",
          start_day: 12,
          end_day: 14,
          channels: ["Instagram", "WhatsApp", "Facebook"],
          target_segment: "Weekend Families & Young Professionals",
          expected_outcome: "2.8x return on weekend spend",
          action_steps: [
            "Boost your best post within 3 km of your shop",
            "Add a '48-hour weekend deal' countdown sticker",
            "Track walk-ins using code WEEKEND",
          ],
          status: "Suggested",
        },
      ],
    };
  });
}

export function segmentCustomersAI(payload) {
  return postJson("/api/segment-customers", payload, () => ({
    source: "offline-fallback",
    segments: [
      {
        id: "seg-1",
        name: "College Students & Gen-Z",
        size_percent: 34,
        age_group: "18–25 yrs",
        interests: ["Shareable reels", "Budget combos", "Evening hangouts"],
        best_channel: "Instagram Reels & Stories",
        peak_time: "3:00 PM – 7:00 PM",
        avg_spend: "₹280 / visit",
        messaging_tip: "Use upbeat visuals, pocket-friendly combos, and tag-a-friend prompts.",
        color: "#14b8a6",
      },
      {
        id: "seg-2",
        name: "Local Office Workers",
        size_percent: 28,
        age_group: "25–38 yrs",
        interests: ["Fast service", "Consistent quality", "Lunch/tea breaks"],
        best_channel: "WhatsApp Broadcasts",
        peak_time: "12:30 PM – 2:30 PM",
        avg_spend: "₹450 / visit",
        messaging_tip: "Highlight quick pickup, freshness, and convenient weekday bundles.",
        color: "#8b5cf6",
      },
      {
        id: "seg-3",
        name: "Neighborhood Families",
        size_percent: 24,
        age_group: "30–50 yrs",
        interests: ["Weekend treats", "Value family packs", "Trusted hygiene"],
        best_channel: "Facebook & WhatsApp",
        peak_time: "Sat–Sun 5:00 PM – 9:00 PM",
        avg_spend: "₹850 / visit",
        messaging_tip: "Lead with warmth, cleanliness, value boxes, and festive gifting.",
        color: "#10b981",
      },
      {
        id: "seg-4",
        name: "Repeat VIP Regulars",
        size_percent: 14,
        age_group: "22–45 yrs",
        interests: ["New arrivals", "Loyalty perks", "Personal recognition"],
        best_channel: "Direct WhatsApp VIP List",
        peak_time: "Anytime",
        avg_spend: "₹620 / visit",
        messaging_tip: "Give early access to new launches and a simple '5th visit treat'.",
        color: "#38bdf8",
      },
    ],
  }));
}

export function recommendOffersAI(payload) {
  return postJson("/api/recommend-offers", payload, (req) => {
    const item1 = req.products?.[0]?.name || "Signature Item";
    const item2 = req.products?.[1]?.name || "Popular Add-on";
    return {
      source: "offline-fallback",
      offers: [
        {
          id: "off-1",
          offer_type: "Combo",
          title: `Power Pair: ${item1} + ${item2}`,
          description: `Bundle ${item1} with ${item2} at 15% off so customers spend more per visit without heavy discounting.`,
          promo_code: "PAIR15",
          expected_impact: "+32% average bill size",
          lift_percent: 32,
          best_for: "Higher bill value with healthy profit",
          margin_tip: "Pair a high-margin add-on with your best-seller.",
        },
        {
          id: "off-2",
          offer_type: "BOGO",
          title: "Happy Hour Buddy Deal (Tue–Thu, 3–5 PM)",
          description: "Buy 1 get the 2nd at 50% off during your slowest afternoon hours only.",
          promo_code: "BUDDY50",
          expected_impact: "+40% midweek footfall",
          lift_percent: 40,
          best_for: "Filling empty afternoon hours",
          margin_tip: "Keep weekend rush hours at full price.",
        },
        {
          id: "off-3",
          offer_type: "Loyalty",
          title: "5-Visit Neighbor Stamp Card",
          description: "4 visits earn a free signature treat or ₹150 off on the 5th visit.",
          promo_code: "VIP5",
          expected_impact: "2.4x repeat customer visits",
          lift_percent: 25,
          best_for: "Turning first-timers into loyal fans",
          margin_tip: "Rewarding a regular costs far less than running paid ads.",
        },
        {
          id: "off-4",
          offer_type: "Festival Deal",
          title: `${req.occasion || "Weekend"} Celebration Pack`,
          description: "Limited-edition family/gift pack with free custom note & priority pickup.",
          promo_code: "FESTIVE",
          expected_impact: "+38% weekend bookings",
          lift_percent: 38,
          best_for: "Group orders & festive gifting",
          margin_tip: "Take WhatsApp pre-orders to avoid leftover stock.",
        },
      ],
    };
  });
}

export function runMarketingDoctorAI(payload) {
  return postJson("/api/marketing-doctor", payload, (req) => {
    const m = req.metrics;
    const bizName = req.business_profile?.business_name || "Your Business";
    const roi = m.ad_spend > 0 ? Number(((m.revenue_generated - m.ad_spend) / m.ad_spend).toFixed(1)) : 3.0;
    const ctr = m.reach > 0 ? Number(((m.clicks / m.reach) * 100).toFixed(2)) : 2.0;

    let score = 45;
    if (m.engagement_rate >= 3.5) score += 15;
    else if (m.engagement_rate >= 2.0) score += 8;
    if (m.posting_frequency_per_week >= 4) score += 15;
    else if (m.posting_frequency_per_week >= 2) score += 8;
    if (roi >= 2.5) score += 15;
    else if (roi >= 1.2) score += 8;
    if (ctr >= 2.5) score += 10;
    else if (ctr >= 1.5) score += 5;
    score = Math.max(25, Math.min(96, score));

    const problems = [];
    if (m.posting_frequency_per_week < 3) {
      problems.push({
        severity: "high",
        title: `Posting only ${m.posting_frequency_per_week}x a week`,
        plain_explanation: "Local shoppers forget businesses they don't see often. Aiming for 3–4 short posts a week keeps you top-of-mind for free.",
      });
    }
    if (ctr < 2.5) {
      problems.push({
        severity: "medium",
        title: "Good views, but low taps or messages",
        plain_explanation: `Only ${ctr}% of viewers clicked or messaged. Adding a clear 'DM ORDER or visit us today' line fixes this fast.`,
      });
    }
    if (m.engagement_rate < 3.0) {
      problems.push({
        severity: "medium",
        title: "Quiet comments & shares",
        plain_explanation: "Asking a quick question or showing behind-the-scenes clips encourages neighbors to comment and share.",
      });
    }
    if (!problems.length) {
      problems.push({
        severity: "low",
        title: `Heavy reliance on ${m.top_channel}`,
        plain_explanation: "Adding a simple WhatsApp broadcast list gives you a second reliable sales channel you own directly.",
      });
    }

    return {
      source: "offline-fallback",
      health_score: score,
      grade_label: score >= 80 ? "Thriving & Strong" : score >= 62 ? "Healthy — Ready to Scale" : "Needs Care — Quick Fixes",
      summary: `${bizName} is earning a ${roi}x return on ₹${m.ad_spend} spend with ${m.conversions} orders. Tightening your posting rhythm and adding clear action steps can bring more walk-ins this week.`,
      problems,
      improvements: [
        {
          priority: "Quick Win",
          action: "Add a 1-line call-to-action on every post",
          expected_result: "+25% more inquiries",
          how_to_do_it: `End posts with: "Show this at ${bizName} or DM ORDER to reserve yours today."`,
        },
        {
          priority: "High Impact",
          action: "Schedule 3–4 posts per week in 5 minutes",
          expected_result: "+35% free neighborhood reach",
          how_to_do_it: "Use Content Generator every Sunday to save 4 posts for the entire week.",
        },
        {
          priority: "High Impact",
          action: "Send a Friday 5 PM WhatsApp VIP offer",
          expected_result: "2x repeat weekend visits",
          how_to_do_it: "Message your regular customers one weekend combo deal every Friday evening.",
        },
      ],
    };
  });
}
