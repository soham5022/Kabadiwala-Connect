from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime

# ===============================
# Pydantic Schemas for FastAPI
# ===============================

class MaterialBreakdown(BaseModel):
    name: str
    percent: float
    color: str

class EWasteClassifyResponse(BaseModel):
    detected_item: str
    category: str
    epr_code: str
    confidence: float
    estimated_weight_kg: float
    min_rate_per_kg: float
    max_rate_per_kg: float
    estimated_val_min: float
    estimated_val_max: float
    hazardous_materials: List[str]
    recyclability_rating: str
    material_breakdown: List[MaterialBreakdown]
    timestamp: datetime = Field(default_factory=datetime.utcnow)

class RecyclerOffer(BaseModel):
    recycler_id: str
    name: str
    rating: float
    distance_km: float
    locality: str
    pickup_available: bool
    offer_amount_inr: float
    epr_reg_no: str
    spcb_auth: str

class DigitalHandoverRequest(BaseModel):
    collector_id: str
    collector_name: str
    item_name: str
    category: str
    weight_kg: float
    agreed_amount_inr: float
    recycler_id: str
    pickup_type: str

class DigitalHandoverReceipt(BaseModel):
    transaction_id: str
    collector_id: str
    collector_name: str
    item_name: str
    weight_kg: float
    final_amount_inr: float
    recycler_name: str
    recycler_locality: str
    date_issued: str
    status: str
    cpcb_form2_token: str
    qr_code_hash: str

class OfflineSyncBatchRequest(BaseModel):
    collector_id: str
    queued_transactions: List[dict]
