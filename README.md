## Collection ledger · portfolio build

Run `npm ci` and `npm run dev` with Node 24. Click **Price a batch** or open `/analysis/index.html`. Enter one line per item. Use the format item name, weight in kg, agreed rate in rupees per kg. The ledger groups your items and calculates payouts. Choose **Try an example** for a reproducible test input. The new tool works locally and exports measured results as JSON. The preloaded dashboard and scenario flows are illustrative.

Example rates are fictional. The ledger uses only the weights and prices you enter. Export the calculation before closing. Run `node --test tests/measure.test.mjs` and `npm run build` to verify.

# ♻️ Kabadiwala Connect
### Smart India Hackathon (SIH) Problem Statement 26229
> **"From Scrap to Responsible Recycling."**
> AI-powered e-waste identification, fair scrap valuation, authorized recycler matching, and digital handover compliance for informal waste collectors.

---

## 📌 Problem Statement Overview
Informal e-waste collectors (kabadiwalas) handle over 90% of India's e-waste but lack the tools to identify high-value components (PCBs, gold plating, rare earths), calculate fair wholesale rates, or connect directly with state-authorized recyclers. This results in severe underpricing, unsafe informal dismantling (acid leaching, open burning), and lack of Extended Producer Responsibility (EPR) traceability.

**Kabadiwala Connect** provides a transparent 5-step bridge:
$$\text{E-Waste Photo} \longrightarrow \text{AI Classification} \longrightarrow \text{Scrap Valuation} \longrightarrow \text{Recycler Matching} \longrightarrow \text{Digital Handover Receipt}$$

---

## 🚀 Key Features

### 1. 🤖 AI E-Waste Identification Studio
- Neural network material classification (MobileNet-V3 / CNN).
- Real-time laser scanning animation with component bounding boxes.
- Breakdown of metal compositions (Gold traces, Copper, Aluminum, Plastics, Lithium battery packs).
- Hazardous substance alerts (Lead solder, Beryllium, Mercury).
- Estimated weight with **interactive user edit mode**.
- Fallback manual category selector for low-quality or unrecognized scrap.

### 2. 💰 Transparent Scrap Valuation Engine
- Wholesale indicative market benchmarks (e.g. ₹145 – ₹200/kg → ₹350 – ₹480 for 2.4 kg laptop scrap).
- Shows fair price premium (+₹130) over predatory informal middlemen.
- Compliant with Indian civic-tech disclaimers.

### 3. ♻️ Authorized Recycler Matching & Bidding
- Real-time matching with MPCB & CPCB authorized de-manufacturing units (e.g. *GreenCycle Recycling Pvt. Ltd.*, *EcoRenew Recycling*, *Mumbai E-Waste Solutions*).
- Dynamic offer comparison matrix with Best Offer badges and doorstep pickup indicators.

### 4. 🤝 Digital Handover & Scannable QR Receipts
- Unique transaction tokens (e.g. `KC-2026-000184`).
- 5-stage lifecycle progress tracker.
- Official printable/downloadable CPCB Form-2 Handover Receipt with scannable QR verification.

### 5. 📶 Low-Connectivity / Offline Mode (USP)
- Ground-level offline queueing for low-signal scrapyards and basement sorting clusters.
- Stored locally via IndexedDB / LocalStorage with a one-click **"Sync Now"** batch commit.

### 6. 🏛️ Multi-Role Civic Portals
- **👷 Kabadiwala / Collector Portal**: Mobile-first, bilingual labels (हिंदी / English), high contrast.
- **♻️ Authorized Recycler Portal**: Live collector requests pool, interactive quotation engine, and collection route manager.
- **🏛️ State Pollution Board (CPCB/SPCB) Dashboard**: Tracks 18.6 Tonnes diverted, 1,284 registered collectors, MMR ward-level collection analytics, and EPR audit logs.

---

## 💻 Tech Stack
- **Frontend**: React 18, Vite, Tailwind CSS, Lucide Icons, Canvas Confetti.
- **Backend Architecture**: FastAPI (Python), Pydantic schemas, SQLite / In-Memory database.
- **AI Classification Pipeline**: MobileNet-V3 Transfer Learning with OpenCV edge contour analysis.

---

## 🏃 Running the Prototype Locally

```bash
# 1. Clone repository & install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Open browser at http://localhost:5178/
```

### Python FastAPI Backend (Optional)
```bash
cd backend
pip install -r requirements.txt
python main.py
# API Docs available at http://localhost:8000/docs
```

---

## 📜 Regulatory & Legal Standards
- **E-Waste (Management) Rules 2022** (MoEFCC, Govt. of India)
- **Central Pollution Control Board (CPCB) EPR Guidelines**
- **Maharashtra Pollution Control Board (MPCB) Authorization Standards**
