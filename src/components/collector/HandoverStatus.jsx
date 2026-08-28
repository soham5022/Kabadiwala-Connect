import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  CheckCircle2, 
  Clock, 
  QrCode, 
  Printer, 
  Truck, 
  Phone, 
  Calendar, 
  ShieldCheck, 
  IndianRupee, 
  Scale, 
  Layers, 
  ArrowRight,
  UserCheck
} from 'lucide-react';

export const HandoverStatus = () => {
  const { 
    activeTransaction, 
    transactions, 
    setReceiptModalTx, 
    setActiveTab, 
    showToast 
  } = useApp();

  // Fallback to most recent transaction if activeTransaction is null
  const tx = activeTransaction || transactions[0];

  const timelineSteps = [
    { num: 1, title: 'AI Identified', desc: 'Item & hazardous components verified', completed: true },
    { num: 2, title: 'Offer Accepted', desc: `Agreed at ₹${tx?.finalAmount || 450} with ${tx?.recycler || 'GreenCycle'}`, completed: true },
    { num: 3, title: 'Collection Scheduled', desc: `${tx?.pickupType || 'Recycler Pickup'} assigned for today (3:30 PM)`, completed: true, current: true },
    { num: 4, title: 'Handover Pending', desc: 'Weighing scale validation & QR scan by driver', completed: false },
    { num: 5, title: 'Recycling Certificate', desc: 'CPCB Form-2 compliance issued to collector', completed: false },
  ];

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Top Success Banner */}
      <div className="bg-gradient-to-r from-emerald-800 via-emerald-700 to-emerald-900 text-white rounded-3xl p-6 sm:p-8 shadow-civic-lg border border-emerald-700/60">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="bg-emerald-950/60 text-emerald-300 text-[11px] font-bold px-3 py-1 rounded-full border border-emerald-500/30 inline-block mb-2">
              ✓ Digital Handover Active
            </span>
            <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-white">
              Transaction ID: <span className="font-mono text-emerald-300">{tx?.id || 'KC-2026-000184'}</span>
            </h1>
            <p className="text-xs text-emerald-100 mt-1">
              Registered with Central Pollution Control Board (CPCB) EPR Network
            </p>
          </div>

          <button
            onClick={() => setReceiptModalTx(tx)}
            className="flex items-center justify-center gap-2 bg-white hover:bg-emerald-50 text-emerald-900 px-5 py-3 rounded-xl font-extrabold text-xs shadow-md transition-all hover:scale-105 active:scale-95 shrink-0"
          >
            <QrCode size={16} className="text-emerald-700" />
            <span>Generate Digital Receipt</span>
          </button>
        </div>
      </div>

      {/* Transaction Details & Timeline Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Left 7 cols: Handover Details & Recycler Contact */}
        <div className="md:col-span-7 space-y-4">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-civic space-y-4">
            <h3 className="font-display font-bold text-base text-slate-900 border-b border-slate-100 pb-3 flex items-center justify-between">
              <span>Lot & Handover Summary</span>
              <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded">
                Status: Scheduled
              </span>
            </h3>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                <span className="text-[10px] text-slate-400 uppercase font-semibold">Item & Category</span>
                <p className="font-bold text-slate-900 text-sm mt-0.5">{tx?.item || 'Laptop'}</p>
                <p className="text-[10px] text-slate-500">{tx?.category || 'IT Equipment'}</p>
              </div>

              <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                <span className="text-[10px] text-slate-400 uppercase font-semibold">Estimated Weight</span>
                <p className="font-bold text-slate-900 text-sm mt-0.5">{tx?.weight || 2.4} kg</p>
                <p className="text-[10px] text-emerald-700 font-medium">To be weighed on scale</p>
              </div>

              <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                <span className="text-[10px] text-slate-400 uppercase font-semibold">Agreed Recycler</span>
                <p className="font-bold text-slate-900 text-xs mt-0.5 leading-tight">{tx?.recycler || 'GreenCycle Recycling Pvt. Ltd.'}</p>
                <p className="text-[10px] text-slate-500">{tx?.recyclerLocality || 'Thane (W)'}</p>
              </div>

              <div className="bg-emerald-50 p-3 rounded-xl border border-emerald-200">
                <span className="text-[10px] text-emerald-800 uppercase font-semibold">Agreed Value</span>
                <p className="font-extrabold text-emerald-800 text-lg mt-0.5">₹{tx?.finalAmount || 450}</p>
                <p className="text-[10px] text-emerald-700 font-medium">Instant UPI on pickup</p>
              </div>
            </div>

            {/* Logistics / Driver Pickup Box */}
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2 text-xs">
              <div className="flex items-center justify-between text-slate-700 font-bold">
                <span className="flex items-center gap-1.5">
                  <Truck size={14} className="text-emerald-700" />
                  <span>Pickup Logistics Details</span>
                </span>
                <span className="text-emerald-700 bg-emerald-100 text-[10px] px-2 py-0.2 rounded font-bold">
                  Vehicle Assigned: MH-04-EB-2914
                </span>
              </div>
              <p className="text-slate-600 text-[11px]">
                Driver: <strong>Suresh Patil</strong> (+91 98201 44829) will arrive with a certified digital Bluetooth scale at your designated collection point.
              </p>
            </div>
          </div>
        </div>

        {/* Right 5 cols: 5-Stage Live Timeline */}
        <div className="md:col-span-5 space-y-4">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-civic space-y-4">
            <h3 className="font-display font-bold text-sm text-slate-900 border-b border-slate-100 pb-3">
              Digital Handover Lifecycle
            </h3>

            <div className="space-y-4">
              {timelineSteps.map((step, idx) => (
                <div key={idx} className="flex items-start gap-3 relative">
                  {/* Connecting vertical line */}
                  {idx !== timelineSteps.length - 1 && (
                    <div className={`absolute left-3.5 top-6 bottom-[-16px] w-0.5 ${
                      step.completed ? 'bg-emerald-600' : 'bg-slate-200'
                    }`} />
                  )}

                  {/* Step Dot */}
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 text-xs font-bold z-10 ${
                    step.completed 
                      ? 'bg-emerald-700 text-white shadow-sm ring-2 ring-emerald-100' 
                      : 'bg-slate-100 text-slate-400 border border-slate-300'
                  }`}>
                    {step.completed ? <CheckCircle2 size={15} /> : step.num}
                  </div>

                  {/* Step Content */}
                  <div className="text-xs space-y-0.5">
                    <p className={`font-bold ${
                      step.completed ? 'text-slate-900' : 'text-slate-400'
                    }`}>
                      {step.title}
                    </p>
                    <p className="text-[11px] text-slate-500 leading-snug">
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab('earnings')}
              className="w-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold py-3 rounded-xl shadow-sm transition-colors text-center"
            >
              View Updated Earnings →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
