import os
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from models.schemas import (
    CampaignSuggestionRequest,
    CampaignSuggestionResponse,
    ContentGenerationRequest,
    ContentGenerationResponse,
    MarketingDoctorRequest,
    MarketingDoctorResponse,
    OffersRequest,
    OffersResponse,
    SaveRecordRequest,
    SegmentationRequest,
    SegmentationResponse,
)
from services.firestore_service import delete_document, list_documents, save_document
from services.gemini_service import (
    analyze_marketing_doctor,
    generate_content,
    recommend_offers,
    segment_customers,
    suggest_campaigns,
)

load_dotenv()

app = FastAPI(
    title="MarketMate AI Backend",
    description="Smart marketing assistant API powered by Gemini & Firestore for small business owners.",
    version="1.0.0",
)

raw_origins = os.getenv("CORS_ORIGINS", "http://localhost:5173,http://127.0.0.1:5173")
origins = [o.strip() for o in raw_origins.split(",") if o.strip()]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins or ["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def root():
    return {
        "service": "MarketMate AI API",
        "status": "ok",
        "docs": "/docs",
        "health": "/health",
    }


@app.get("/health")
def health_check():
    has_gemini = bool(os.getenv("GEMINI_API_KEY", "").strip() and os.getenv("GEMINI_API_KEY") != "your_gemini_api_key_here")
    return {
        "status": "ok",
        "service": "MarketMate AI",
        "gemini_configured": has_gemini,
    }


@app.post("/api/generate-content", response_model=ContentGenerationResponse)
def api_generate_content(req: ContentGenerationRequest):
    result = generate_content(req)
    return result


@app.post("/api/suggest-campaigns", response_model=CampaignSuggestionResponse)
def api_suggest_campaigns(req: CampaignSuggestionRequest):
    result = suggest_campaigns(req)
    return result


@app.post("/api/segment-customers", response_model=SegmentationResponse)
def api_segment_customers(req: SegmentationRequest):
    result = segment_customers(req)
    return result


@app.post("/api/recommend-offers", response_model=OffersResponse)
def api_recommend_offers(req: OffersRequest):
    result = recommend_offers(req)
    return result


@app.post("/api/marketing-doctor", response_model=MarketingDoctorResponse)
def api_marketing_doctor(req: MarketingDoctorRequest):
    result = analyze_marketing_doctor(req)
    return result


@app.post("/api/data/save")
def api_save_record(req: SaveRecordRequest):
    allowed = {"profiles", "products", "campaigns", "content", "offers", "reports"}
    if req.collection not in allowed:
        raise HTTPException(status_code=400, detail=f"Invalid collection. Allowed: {sorted(allowed)}")
    return save_document(req.user_id, req.collection, req.data, req.item_id)


@app.get("/api/data/{user_id}/{collection}")
def api_list_records(user_id: str, collection: str):
    return {"items": list_documents(user_id, collection)}


@app.delete("/api/data/{user_id}/{collection}/{item_id}")
def api_delete_record(user_id: str, collection: str, item_id: str):
    deleted = delete_document(user_id, collection, item_id)
    return {"deleted": deleted}
