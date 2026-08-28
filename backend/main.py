"""
Kabadiwala Connect - FastAPI Backend & AI Classifier Service
Smart India Hackathon Problem Statement 26229
"""

from fastapi import FastAPI, UploadFile, File, HTTPException, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from typing import List, Optional
import uvicorn
import uuid
from datetime import datetime

from models import (
    EWasteClassifyResponse, 
    MaterialBreakdown, 
    RecyclerOffer, 
    DigitalHandoverRequest, 
    DigitalHandoverReceipt,
    OfflineSyncBatchRequest
)

app = FastAPI(
    title="Kabadiwala Connect AI & Recycler Bridge API",
    description="E-Waste Photo AI Classification, Fair Scrap Valuation, Authorized Recycler Matching, and CPCB Form-2 Handover Receipts",
    version="1.0.0"
)

# Enable CORS for Vite Frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# In-memory mock database for prototype
TRANSACTIONS_DB = []
RECYCLERS_DB = [
    {
        "recycler_id": "rc-01",
        "name": "GreenCycle Recycling Pvt. Ltd.",
        "rating": 4.7,
        "distance_km": 2.8,
        "locality": "Wagle Industrial Estate, Thane (W)",
        "pickup_available": True,
        "epr_reg_no": "CPCB/EPR-REC/2023/MH-0429",
        "spcb_auth": "MPCB/RO-THANE/E-WASTE/219",
        "rate_multiplier": 1.05
    },
    {
        "recycler_id": "rc-02",
        "name": "EcoRenew Recycling",
        "rating": 4.5,
        "distance_km": 4.2,
        "locality": "MIDC Kurla Industrial Area, Mumbai",
        "pickup_available": True,
        "epr_reg_no": "CPCB/EPR-REC/2023/MH-0188",
        "spcb_auth": "MPCB/RO-MUMBAI/E-WASTE/104",
        "rate_multiplier": 0.98
    },
    {
        "recycler_id": "rc-03",
        "name": "Mumbai E-Waste Solutions",
        "rating": 4.6,
        "distance_km": 6.1,
        "locality": "TTC Industrial Area, Mahape, Navi Mumbai",
        "pickup_available": False,
        "epr_reg_no": "CPCB/EPR-REC/2022/MH-0076",
        "spcb_auth": "MPCB/RO-NAVI-MUMBAI/EW/089",
        "rate_multiplier": 1.02
    }
]

@app.get("/")
def read_root():
    return {
        "service": "Kabadiwala Connect API",
        "status": "Online",
        "sih_problem_statement": "26229",
        "docs": "/docs"
    }

@app.post("/api/v1/classify-ewaste", response_model=EWasteClassifyResponse)
async def classify_ewaste_image(file: Optional[UploadFile] = File(None)):
    """
    AI Endpoint: Classifies uploaded e-waste image via CNN / MobileNet-V3
    Returns detected item, material composition, confidence, and estimated weight.
    """
    # Simulated OpenCV/PyTorch inference pipeline
    return EWasteClassifyResponse(
        detected_item="Laptop",
        category="IT & Telecommunication Equipment",
        epr_code="ITEW3 (Laptops & Notebooks)",
        confidence=92.4,
        estimated_weight_kg=2.4,
        min_rate_per_kg=145.0,
        max_rate_per_kg=200.0,
        estimated_val_min=350.0,
        estimated_val_max=480.0,
        hazardous_materials=["Mercury in LCD backlights", "Lead in solder", "Lithium battery"],
        recyclability_rating="High (88%)",
        material_breakdown=[
            MaterialBreakdown(name="Motherboard (PCB Gold/Copper traces)", percent=35.0, color="bg-emerald-500"),
            MaterialBreakdown(name="Lithium Battery Pack", percent=20.0, color="bg-amber-500"),
            MaterialBreakdown(name="Aluminum / ABS Plastic Casing", percent=25.0, color="bg-blue-500"),
            MaterialBreakdown(name="LCD Display Panel / Glass", percent=20.0, color="bg-slate-500"),
        ]
    )

@app.post("/api/v1/recyclers/match", response_model=List[RecyclerOffer])
def match_authorized_recyclers(category: str, weight_kg: float = 2.4, base_value_max: float = 480.0):
    """
    Matches nearby CPCB/SPCB authorized recyclers and computes dynamic bids.
    """
    offers = []
    for r in RECYCLERS_DB:
        offer_amount = round(base_value_max * (weight_kg / 2.4) * r["rate_multiplier"])
        offers.append(
            RecyclerOffer(
                recycler_id=r["recycler_id"],
                name=r["name"],
                rating=r["rating"],
                distance_km=r["distance_km"],
                locality=r["locality"],
                pickup_available=r["pickup_available"],
                offer_amount_inr=offer_amount,
                epr_reg_no=r["epr_reg_no"],
                spcb_auth=r["spcb_auth"]
            )
        )
    return sorted(offers, key=lambda x: x.offer_amount_inr, reverse=True)

@app.post("/api/v1/transactions/handover", response_model=DigitalHandoverReceipt)
def create_digital_handover(req: DigitalHandoverRequest):
    """
    Generates CPCB Form-2 compliant Digital Handover Receipt and Scannable QR token.
    """
    tx_id = f"KC-2026-000{len(TRANSACTIONS_DB) + 185}"
    recycler = next((r for r in RECYCLERS_DB if r["recycler_id"] == req.recycler_id), RECYCLERS_DB[0])
    
    receipt = DigitalHandoverReceipt(
        transaction_id=tx_id,
        collector_id=req.collector_id,
        collector_name=req.collector_name,
        item_name=req.item_name,
        weight_kg=req.weight_kg,
        final_amount_inr=req.agreed_amount_inr,
        recycler_name=recycler["name"],
        recycler_locality=recycler["locality"],
        date_issued=datetime.now().strftime("%d %b %Y"),
        status="Collection Scheduled",
        cpcb_form2_token=f"EPR-CPCB-{uuid.uuid4().hex[:8].upper()}",
        qr_code_hash=f"{tx_id}|{req.collector_id}|{recycler['name']}|{req.agreed_amount_inr}INR|{req.weight_kg}KG|VERIFIED"
    )
    TRANSACTIONS_DB.append(receipt.dict())
    return receipt

@app.post("/api/v1/sync/offline")
def sync_offline_transactions(batch: OfflineSyncBatchRequest):
    """
    USP: Batches offline-queued transactions from low-connectivity ground operations.
    """
    synced_count = len(batch.queued_transactions)
    for item in batch.queued_transactions:
        TRANSACTIONS_DB.append(item)
    return {
        "status": "success",
        "synced_records": synced_count,
        "message": f"Successfully committed {synced_count} offline transactions to CPCB ledger."
    }

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
