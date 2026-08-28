import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  X, 
  Printer, 
  Download, 
  CheckCircle2, 
  ShieldCheck, 
  QrCode, 
  Recycle,
  Calendar,
  Weight,
  User,
  Building,
  DollarSign
} from 'lucide-react';

export const ReceiptModal = () => {
  const { receiptModalTx, setReceiptModalTx, showToast } = useApp();

  if (!receiptModalTx) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    showToast('Digital Handover PDF certificate downloaded to your device!', 'success');
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-lg w-full overflow-hidden animate-in fade-in zoom-in-95 duration-200 my-auto">
        {/* Header Bar */}
        <div className="bg-emerald-800 text-white px-5 py-4 flex items-center justify-between no-print">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-emerald-700">
              <ShieldCheck size={18} className="text-emerald-200" />
            </div>
            <div>
              <h3 className="font-display font-bold text-sm">Official E-Waste Handover Receipt</h3>
              <p className="text-[11px] text-emerald-200">CPCB Form-2 (E-Waste Rules 2022 / EPR Compliant)</p>
            </div>
          </div>
          <button
            onClick={() => setReceiptModalTx(null)}
            className="text-emerald-200 hover:text-white p-1 rounded-lg hover:bg-emerald-700 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Printable Certificate Area */}
        <div id="printable-receipt" className="p-6 text-slate-800 space-y-5 bg-white">
          {/* Official Letterhead */}
          <div className="text-center border-b-2 border-dashed border-slate-200 pb-4">
            <div className="flex items-center justify-center gap-2 mb-1">
              <div className="w-7 h-7 rounded-lg bg-emerald-700 text-white flex items-center justify-center font-bold text-xs">
                KC
              </div>
              <span className="font-display font-extrabold text-base text-emerald-900 tracking-tight">
                KABADIWALA CONNECT
              </span>
            </div>
            <p className="text-[10px] text-slate-500 uppercase tracking-widest font-semibold">
              National E-Waste Formalization Registry • Central Pollution Control Board
            </p>
            <div className="inline-block mt-2 bg-emerald-50 text-emerald-800 text-[11px] font-bold px-3 py-1 rounded-full border border-emerald-200">
              ✓ Digital Handover Token: {receiptModalTx.id}
            </div>
          </div>

          {/* Core Grid Details */}
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
              <div className="text-[10px] text-slate-400 font-semibold uppercase flex items-center gap-1 mb-1">
                <User size={12} className="text-slate-500" />
                <span>Collector (कबाड़ी मित्र)</span>
              </div>
              <p className="font-bold text-slate-800 text-sm">{receiptModalTx.collectorName || 'Ramesh Kumar'}</p>
              <p className="text-[11px] text-slate-500">ID: {receiptModalTx.collectorId || 'KAB-MH-8841'}</p>
              <span className="inline-block mt-1 bg-emerald-100 text-emerald-800 text-[9px] font-bold px-1.5 py-0.5 rounded">
                Aadhaar / SPCB Verified
              </span>
            </div>

            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
              <div className="text-[10px] text-slate-400 font-semibold uppercase flex items-center gap-1 mb-1">
                <Building size={12} className="text-slate-500" />
                <span>Authorized Recycler</span>
              </div>
              <p className="font-bold text-slate-800 text-sm leading-tight">{receiptModalTx.recycler}</p>
              <p className="text-[11px] text-slate-500">{receiptModalTx.recyclerLocality || 'Thane, Mumbai'}</p>
              <span className="inline-block mt-1 bg-blue-100 text-blue-800 text-[9px] font-bold px-1.5 py-0.5 rounded">
                MPCB Authorized Unit
              </span>
            </div>
          </div>

          {/* Item & Value Table */}
          <div className="border border-slate-200 rounded-xl overflow-hidden text-xs">
            <div className="bg-slate-100 px-3 py-2 font-bold text-slate-700 grid grid-cols-12 text-[11px]">
              <span className="col-span-6">E-Waste Description</span>
              <span className="col-span-3 text-right">Net Weight</span>
              <span className="col-span-3 text-right">Agreed Value</span>
            </div>
            <div className="p-3 grid grid-cols-12 items-center bg-white border-t border-slate-100">
              <div className="col-span-6">
                <p className="font-bold text-slate-900">{receiptModalTx.item}</p>
                <p className="text-[10px] text-slate-500">{receiptModalTx.category}</p>
                <p className="text-[10px] text-emerald-700 font-medium">Material: {receiptModalTx.material}</p>
              </div>
              <div className="col-span-3 text-right">
                <span className="font-bold text-slate-800 text-sm">{receiptModalTx.weight} kg</span>
                <p className="text-[9px] text-slate-400">Scale verified</p>
              </div>
              <div className="col-span-3 text-right">
                <span className="font-bold text-emerald-700 text-base">₹{receiptModalTx.finalAmount}</span>
                <p className="text-[9px] text-emerald-600 font-medium">{receiptModalTx.paymentMode || 'Instant UPI'}</p>
              </div>
            </div>
          </div>

          {/* QR Code & Verification Stamp Section */}
          <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              {/* Simulated Crisp QR Code */}
              <div className="w-20 h-20 bg-white p-1.5 rounded-lg border border-slate-300 flex flex-col items-center justify-center shadow-inner relative group">
                <QrCode size={64} className="text-slate-900" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-5 h-5 bg-emerald-600 rounded flex items-center justify-center text-white text-[8px] font-bold">
                    KC
                  </div>
                </div>
              </div>
              <div className="text-[11px] space-y-0.5">
                <p className="font-bold text-slate-800">Scan for Verification</p>
                <p className="text-slate-500 text-[10px]">Tamper-proof digital ledger hash</p>
                <p className="text-slate-600 font-mono text-[9px]">Date: {receiptModalTx.date}</p>
                <div className="flex items-center gap-1 text-emerald-700 font-semibold text-[10px]">
                  <CheckCircle2 size={12} />
                  <span>Status: {receiptModalTx.status || 'Collection Scheduled'}</span>
                </div>
              </div>
            </div>

            {/* Official EPR Stamp Box */}
            <div className="w-24 h-24 border-2 border-emerald-700/60 rounded-full flex flex-col items-center justify-center text-center p-1 transform rotate-[-6deg] bg-emerald-50/50">
              <span className="text-[7px] uppercase font-bold text-emerald-900 tracking-tighter">EPR COMPLIANT</span>
              <ShieldCheck size={16} className="text-emerald-700 my-0.5" />
              <span className="text-[7px] font-bold text-emerald-800">CPCB REGISTRY</span>
              <span className="text-[6px] text-slate-500 font-mono">2026-MH</span>
            </div>
          </div>

          {/* Legal Compliance Footnote */}
          <p className="text-[9px] text-slate-400 text-center leading-relaxed">
            This digital certificate certifies that the above e-waste has been transferred from registered informal collector to an authorized recycling facility under Ministry of Environment, Forest and Climate Change (MoEFCC) E-Waste (Management) Rules 2022.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="bg-slate-50 px-6 py-4 border-t border-slate-200 flex items-center justify-between gap-3 no-print">
          <button
            onClick={() => setReceiptModalTx(null)}
            className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-800 bg-white border border-slate-300 rounded-xl hover:bg-slate-100 transition-colors"
          >
            Close
          </button>
          
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-100 border border-slate-300 rounded-xl shadow-sm transition-colors"
            >
              <Printer size={14} />
              <span>Print Receipt</span>
            </button>

            <button
              onClick={handleDownload}
              className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-emerald-700 hover:bg-emerald-800 rounded-xl shadow-sm transition-colors"
            >
              <Download size={14} />
              <span>Download PDF</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
