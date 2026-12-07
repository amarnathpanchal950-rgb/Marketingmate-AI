from typing import Any, Dict, List, Optional
from pydantic import BaseModel, Field


class BusinessProfile(BaseModel):
    user_id: Optional[str] = "demo-user"
    business_name: str = Field(..., min_length=1)
    business_type: str = "Café & Bakery"
    location: str = "Indiranagar, Bengaluru"
    products_summary: str = ""
    target_audience: str = "College students, young professionals, local families"
    monthly_budget: str = "₹3,000 - ₹8,000"
    brand_tone: str = "Friendly"


class ProductItem(BaseModel):
    id: Optional[str] = None
    user_id: Optional[str] = "demo-user"
    name: str
    price: float
    category: str = "Best Seller"
    description: str = ""


class ContentGenerationRequest(BaseModel):
    business_profile: Optional[BusinessProfile] = None
    product_name: str
    product_price: Optional[float] = None
    product_description: Optional[str] = ""
    platform: str = "Instagram"  # Instagram, Facebook, WhatsApp
    tone: str = "Friendly"       # Fun, Premium, Friendly
    goal: str = "More walk-ins and orders"
    custom_notes: Optional[str] = ""


class GeneratedContentVariant(BaseModel):
    title: str
    caption: str
    hashtags: List[str]
    promo_text: str
    best_time_to_post: str
    visual_tip: str


class ContentGenerationResponse(BaseModel):
    source: str  # "gemini" or "fallback"
    platform: str
    tone: str
    variants: List[GeneratedContentVariant]


class CampaignSuggestionRequest(BaseModel):
    business_profile: BusinessProfile
    products: List[ProductItem] = []
    goal: str = "Increase weekend footfall"
    duration_days: int = 14


class CampaignItem(BaseModel):
    id: str
    title: str
    goal: str
    budget: str
    duration: str
    start_day: int
    end_day: int
    channels: List[str]
    target_segment: str
    expected_outcome: str
    action_steps: List[str]
    status: str = "Suggested"


class CampaignSuggestionResponse(BaseModel):
    source: str
    campaigns: List[CampaignItem]


class SegmentationRequest(BaseModel):
    business_profile: BusinessProfile
    products: List[ProductItem] = []


class CustomerSegment(BaseModel):
    id: str
    name: str
    size_percent: int
    age_group: str
    interests: List[str]
    best_channel: str
    peak_time: str
    avg_spend: str
    messaging_tip: str
    color: str


class SegmentationResponse(BaseModel):
    source: str
    segments: List[CustomerSegment]


class OffersRequest(BaseModel):
    business_profile: BusinessProfile
    products: List[ProductItem] = []
    occasion: Optional[str] = "Upcoming Weekend & Local Festivities"


class OfferSuggestion(BaseModel):
    id: str
    offer_type: str  # BOGO, Festival Deal, Loyalty, Combo
    title: str
    description: str
    promo_code: str
    expected_impact: str
    lift_percent: int
    best_for: str
    margin_tip: str


class OffersResponse(BaseModel):
    source: str
    offers: List[OfferSuggestion]


class MarketingMetricsInput(BaseModel):
    reach: int = 12400
    engagement_rate: float = 3.2
    clicks: int = 380
    conversions: int = 24
    ad_spend: float = 4500
    revenue_generated: float = 16200
    top_channel: str = "Instagram"
    posting_frequency_per_week: int = 2


class MarketingDoctorRequest(BaseModel):
    business_profile: BusinessProfile
    metrics: MarketingMetricsInput


class DoctorProblem(BaseModel):
    severity: str  # high, medium, low
    title: str
    plain_explanation: str


class DoctorAction(BaseModel):
    priority: str  # Quick Win, High Impact, Long Term
    action: str
    expected_result: str
    how_to_do_it: str


class MarketingDoctorResponse(BaseModel):
    source: str
    health_score: int
    grade_label: str
    summary: str
    problems: List[DoctorProblem]
    improvements: List[DoctorAction]


class SaveRecordRequest(BaseModel):
    user_id: str = "demo-user"
    collection: str
    item_id: Optional[str] = None
    data: Dict[str, Any]
