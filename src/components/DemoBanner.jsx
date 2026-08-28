import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Play, 
  Camera, 
  Calculator, 
  Scale, 
  QrCode, 
  TrendingUp, 
  Building2, 
  BarChart3, 
  WifiOff, 
  ChevronRight, 
  Sparkles,
  CheckCircle2,
  X
} from 'lucide-react';
import { AI_PRESETS } from '../data/aiCategories';

export const DemoBanner = () => {
  const [isOpen, setIsOpen] = useState(true);
  const { 
    setCurrentRole, 
    setActiveTab, 
    setCurrentScan, 
    setScanWeight, 
    setSelectedRecycler,
    completeTransaction,
    setIsOffline,
    isOffline,
    showToast,
    recyclers
  } = useApp();

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 right-4 z-50 bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold py-2 px-3 rounded-full shadow-lg flex items-center gap-1.5 border border-emerald-600 animate-bounce"
      >
        <Sparkles size={14} className="text-amber-300" />
        <span>SIH Jury Demo Guide</span>
      </button>
    );
  }

  return (
    <div className="bg-gradient-to-r from-slate-900 via-emerald-950 to-slate-900 text-white border-b border-emerald-800/60 px-3 py-2 text-xs relative z-30 shadow-md">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-2">
        {/* Left Badge */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-md font-bold text-[11px] border border-emerald-500/40">
            <Sparkles size={12} className="text-amber-400" />
            <span>SIH 2-Min Demo Walkthrough:</span>
          </div>
          <span className="text-slate-300 text-[11px] hidden sm:inline">
            Click any step to demonstrate instant end-to-end workflow:
          </span>
        </div>

        {/* Quick Demo Step Jumpers */}
        <div className="flex flex-wrap items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 w-full md:w-auto">
          {/* Step 1: AI Scan */}
          <button
            onClick={() => {
              setCurrentRole('collector');
              setActiveTab('identify');
              setCurrentScan(AI_PRESETS[0]);
              setScanWeight(2.4);
              showToast('1. Loaded Laptop AI scan simulation (2.4 kg)', 'info');
            }}
            className="flex items-center gap-1 bg-emerald-900/80 hover:bg-emerald-700 text-emerald-200 hover:text-white px-2 py-1 rounded text-[11px] font-medium transition-colors border border-emerald-700/50"
          >
            <Camera size={11} className="text-emerald-400" />
            <span>1. AI Scan</span>
          </button>

          {/* Step 2: Value Estimate */}
          <button
            onClick={() => {
              setCurrentRole('collector');
              setActiveTab('estimate');
              setCurrentScan(AI_PRESETS[0]);
              setScanWeight(2.4);
              showToast('2. Transparent valuation: ₹350 - ₹480', 'info');
            }}
            className="flex items-center gap-1 bg-emerald-900/80 hover:bg-emerald-700 text-emerald-200 hover:text-white px-2 py-1 rounded text-[11px] font-medium transition-colors border border-emerald-700/50"
          >
            <Calculator size={11} className="text-emerald-400" />
            <span>2. Valuation</span>
          </button>

          {/* Step 3: Compare Recyclers */}
          <button
            onClick={() => {
              setCurrentRole('collector');
              setActiveTab('offers');
              showToast('3. Recycler matching & offer comparison', 'info');
            }}
            className="flex items-center gap-1 bg-emerald-900/80 hover:bg-emerald-700 text-emerald-200 hover:text-white px-2 py-1 rounded text-[11px] font-medium transition-colors border border-emerald-700/50"
          >
            <Scale size={11} className="text-emerald-400" />
            <span>3. Best Offer ₹450</span>
          </button>

          {/* Step 4: Digital Handover & Receipt */}
          <button
            onClick={() => {
              setCurrentRole('collector');
              setSelectedRecycler(recyclers[0]);
              const tx = completeTransaction(450, recyclers[0], AI_PRESETS[0], 2.4);
              setActiveTab('handover');
              showToast('4. Digital Handover Receipt generated (KC-2026-000184)', 'success');
            }}
            className="flex items-center gap-1 bg-emerald-700 hover:bg-emerald-600 text-white px-2 py-1 rounded text-[11px] font-bold transition-colors border border-emerald-500 shadow-sm"
          >
            <QrCode size={11} className="text-amber-300" />
            <span>4. Accept & QR Receipt</span>
          </button>

          {/* Step 5: Earnings */}
          <button
            onClick={() => {
              setCurrentRole('collector');
              setActiveTab('earnings');
            }}
            className="flex items-center gap-1 bg-emerald-900/80 hover:bg-emerald-700 text-emerald-200 hover:text-white px-2 py-1 rounded text-[11px] font-medium transition-colors border border-emerald-700/50"
          >
            <TrendingUp size={11} className="text-emerald-400" />
            <span>5. Earnings</span>
          </button>

          {/* Step 6: Recycler Portal */}
          <button
            onClick={() => {
              setCurrentRole('recycler');
              setActiveTab('dashboard');
              showToast('Switched to Authorized Recycler Portal', 'info');
            }}
            className="flex items-center gap-1 bg-trust-900/80 hover:bg-trust-700 text-trust-200 hover:text-white px-2 py-1 rounded text-[11px] font-medium transition-colors border border-trust-700/50"
          >
            <Building2 size={11} className="text-trust-400" />
            <span>Recycler View</span>
          </button>

          {/* Step 7: Govt Dashboard */}
          <button
            onClick={() => {
              setCurrentRole('admin');
              setActiveTab('dashboard');
              showToast('Switched to Government CPCB Monitoring', 'info');
            }}
            className="flex items-center gap-1 bg-purple-950/80 hover:bg-purple-800 text-purple-200 hover:text-white px-2 py-1 rounded text-[11px] font-medium transition-colors border border-purple-700/50"
          >
            <BarChart3 size={11} className="text-purple-400" />
            <span>Govt Audit</span>
          </button>

          {/* Step 8: Offline Mode Toggle */}
          <button
            onClick={() => {
              setIsOffline(!isOffline);
              showToast(isOffline ? 'Switched back to Online' : '📶 Simulating Low Connectivity Ground Mode', 'info');
            }}
            className={`flex items-center gap-1 px-2 py-1 rounded text-[11px] font-medium transition-colors border ${
              isOffline 
                ? 'bg-amber-500 text-slate-950 border-amber-300 font-bold' 
                : 'bg-slate-800 text-slate-300 hover:text-white border-slate-700'
            }`}
          >
            <WifiOff size={11} />
            <span>{isOffline ? 'Offline Active' : 'Test Offline'}</span>
          </button>
        </div>

        {/* Close Banner */}
        <button
          onClick={() => setIsOpen(false)}
          className="text-slate-400 hover:text-slate-200 p-1 hover:bg-slate-800 rounded self-end md:self-center"
          title="Minimize Demo Banner"
        >
          <X size={14} />
        </button>
      </div>
    </div>
  );
};
