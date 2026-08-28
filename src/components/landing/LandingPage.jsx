import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Camera, 
  Cpu, 
  IndianRupee, 
  Recycle, 
  Handshake, 
  ArrowRight, 
  ShieldCheck, 
  TrendingUp, 
  FileCheck2, 
  Smartphone, 
  Laptop, 
  Building2, 
  UserCheck, 
  Sparkles,
  MapPin,
  CheckCircle2
} from 'lucide-react';
import { AI_PRESETS } from '../../data/aiCategories';

export const LandingPage = () => {
  const { setCurrentRole, setActiveTab, setCurrentScan, setScanWeight, showToast } = useApp();

  const handleStartScan = (preset = AI_PRESETS[0]) => {
    setCurrentRole('collector');
    setCurrentScan(preset);
    setScanWeight(preset.estimatedWeight || 2.4);
    setActiveTab('identify');
    showToast(`Loaded ${preset.name} in AI Identification Studio`, 'info');
  };

  return (
    <div className="space-y-16 py-6 sm:py-10">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-900 via-emerald-800 to-slate-900 text-white p-8 sm:p-12 lg:p-16 shadow-xl border border-emerald-700/40">
        {/* Subtle Background Pattern */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#86efac_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
        
        <div className="relative z-10 max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-700/80 border border-emerald-500/50 text-emerald-200 text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>Smart India Hackathon • Problem Statement 26229</span>
          </div>

          <div className="space-y-2">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-display font-extrabold tracking-tight text-white leading-tight">
              Kabadiwala <span className="text-emerald-300">Connect</span>
            </h1>
            <p className="text-xl sm:text-2xl font-display font-semibold text-emerald-100">
              “From Scrap to Responsible Recycling.”
            </p>
          </div>

          <p className="text-slate-200 text-sm sm:text-base leading-relaxed max-w-2xl">
            AI-powered e-waste identification and authorized recycler matching for informal waste collectors. Get instant material breakdown, fair indicative market rates, and official digital handover receipts.
          </p>

          {/* Call to Actions */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              onClick={() => handleStartScan(AI_PRESETS[0])}
              className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm shadow-lg shadow-emerald-500/25 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <Camera size={18} />
              <span>Identify E-Waste (AI Demo)</span>
              <ArrowRight size={16} />
            </button>

            <button
              onClick={() => {
                setCurrentRole('collector');
                setActiveTab('dashboard');
              }}
              className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm border border-white/20 backdrop-blur-sm transition-all"
            >
              <UserCheck size={18} />
              <span>Collector Dashboard</span>
            </button>

            <button
              onClick={() => {
                setCurrentRole('recycler');
                setActiveTab('dashboard');
              }}
              className="flex items-center gap-2 px-4 py-3.5 rounded-xl text-emerald-200 hover:text-white font-medium text-xs transition-all"
            >
              <Building2 size={16} />
              <span>Recycler Portal →</span>
            </button>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-emerald-700/50">
            <div>
              <p className="text-2xl font-extrabold text-white">1,284+</p>
              <p className="text-xs text-emerald-300">Registered Collectors</p>
            </div>
            <div>
              <p className="text-2xl font-extrabold text-white">18.6 T</p>
              <p className="text-xs text-emerald-300">E-Waste Diverted</p>
            </div>
            <div>
              <p className="text-2xl font-extrabold text-white">46</p>
              <p className="text-xs text-emerald-300">MPCB Recyclers</p>
            </div>
            <div>
              <p className="text-2xl font-extrabold text-white">₹1.42 Cr</p>
              <p className="text-xs text-emerald-300">Fair Value Payouts</p>
            </div>
          </div>
        </div>
      </section>

      {/* Visual 5-Step Workflow */}
      <section className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900">
            How Kabadiwala Connect Works
          </h2>
          <p className="text-slate-600 text-xs sm:text-sm">
            A simple, transparent 5-step bridge from informal pickup to compliant industrial recycling.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {/* Step 1 */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm relative group hover:border-emerald-500 transition-all">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold mb-3 group-hover:scale-110 transition-transform">
              <Camera size={20} />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
              Step 1
            </span>
            <h3 className="font-display font-bold text-base text-slate-900 mt-2">📸 Upload Photo</h3>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
              Collector snaps a photo of discarded electronics via smartphone or uploads image.
            </p>
          </div>

          {/* Step 2 */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm relative group hover:border-emerald-500 transition-all">
            <div className="w-10 h-10 rounded-xl bg-trust-100 text-trust-800 flex items-center justify-center font-bold mb-3 group-hover:scale-110 transition-transform">
              <Cpu size={20} />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-trust-700 bg-trust-50 px-2 py-0.5 rounded">
              Step 2
            </span>
            <h3 className="font-display font-bold text-base text-slate-900 mt-2">🤖 AI Identify</h3>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
              CNN vision detects item type, category, hazardous components, and estimated weight.
            </p>
          </div>

          {/* Step 3 */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm relative group hover:border-emerald-500 transition-all">
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center font-bold mb-3 group-hover:scale-110 transition-transform">
              <IndianRupee size={20} />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-2 py-0.5 rounded">
              Step 3
            </span>
            <h3 className="font-display font-bold text-base text-slate-900 mt-2">💰 Fair Estimate</h3>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
              Calculates transparent market scrap value per kg to prevent informal underpricing.
            </p>
          </div>

          {/* Step 4 */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm relative group hover:border-emerald-500 transition-all">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold mb-3 group-hover:scale-110 transition-transform">
              <Recycle size={20} />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
              Step 4
            </span>
            <h3 className="font-display font-bold text-base text-slate-900 mt-2">♻️ Match Recycler</h3>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
              Broadcasts to nearby MPCB/CPCB authorized recyclers and compares instant bids.
            </p>
          </div>

          {/* Step 5 */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm relative group hover:border-emerald-500 transition-all">
            <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-800 flex items-center justify-center font-bold mb-3 group-hover:scale-110 transition-transform">
              <Handshake size={20} />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2 py-0.5 rounded">
              Step 5
            </span>
            <h3 className="font-display font-bold text-base text-slate-900 mt-2">🤝 Digital Handover</h3>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
              Collector accepts offer, schedules pickup, and receives a digital QR receipt & instant payout.
            </p>
          </div>
        </div>
      </section>

      {/* 3 Core Value Pillars */}
      <section className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900">
            Why Kabadiwala Connect?
          </h2>
          <p className="text-slate-600 text-xs sm:text-sm">
            Empowering the informal sector while ensuring environmental safety and EPR compliance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Benefit 1 */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-civic space-y-3">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center border border-emerald-200">
              <IndianRupee size={24} />
            </div>
            <h3 className="text-lg font-display font-bold text-slate-900">Fair & Transparent Pricing</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Informal waste collectors often get underpaid by middlemen. Our AI identifies precious material composition (PCBs, Copper, Gold pins) to calculate fair indicative market value.
            </p>
            <ul className="space-y-1.5 text-xs text-slate-700 pt-2 border-t border-slate-100">
              <li className="flex items-center gap-1.5 text-emerald-800 font-medium">
                <CheckCircle2 size={14} className="text-emerald-600" />
                <span>Indicative ₹/kg wholesale benchmark</span>
              </li>
              <li className="flex items-center gap-1.5 text-emerald-800 font-medium">
                <CheckCircle2 size={14} className="text-emerald-600" />
                <span>User-editable weights & grades</span>
              </li>
            </ul>
          </div>

          {/* Benefit 2 */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-civic space-y-3">
            <div className="w-12 h-12 rounded-xl bg-trust-50 text-trust-700 flex items-center justify-center border border-trust-200">
              <ShieldCheck size={24} />
            </div>
            <h3 className="text-lg font-display font-bold text-slate-900">Authorized Recycling Network</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Diverts hazardous e-waste away from informal burning and toxic acid-baths by connecting directly with government-authorized MPCB/CPCB de-manufacturing plants.
            </p>
            <ul className="space-y-1.5 text-xs text-slate-700 pt-2 border-t border-slate-100">
              <li className="flex items-center gap-1.5 text-trust-800 font-medium">
                <CheckCircle2 size={14} className="text-trust-600" />
                <span>100% verified recycler licenses</span>
              </li>
              <li className="flex items-center gap-1.5 text-trust-800 font-medium">
                <CheckCircle2 size={14} className="text-trust-600" />
                <span>Extended Producer Responsibility (EPR)</span>
              </li>
            </ul>
          </div>

          {/* Benefit 3 */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-civic space-y-3">
            <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center border border-amber-200">
              <FileCheck2 size={24} />
            </div>
            <h3 className="text-lg font-display font-bold text-slate-900">Digital Records & Proof</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Every handover generates a verifiable QR receipt, building a formal credit and earnings history for collectors while providing audit trails for state pollution boards.
            </p>
            <ul className="space-y-1.5 text-xs text-slate-700 pt-2 border-t border-slate-100">
              <li className="flex items-center gap-1.5 text-amber-800 font-medium">
                <CheckCircle2 size={14} className="text-amber-600" />
                <span>Instant QR-code receipt generator</span>
              </li>
              <li className="flex items-center gap-1.5 text-amber-800 font-medium">
                <CheckCircle2 size={14} className="text-amber-600" />
                <span>Low-connectivity offline queueing</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Interactive 1-Click Demo Sandbox */}
      <section className="bg-slate-100 rounded-3xl p-6 sm:p-10 border border-slate-200 space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <span className="text-emerald-700 bg-emerald-100 font-bold text-[11px] px-2.5 py-1 rounded-full">
              Quick Test Gallery
            </span>
            <h3 className="text-xl sm:text-2xl font-display font-bold text-slate-900 mt-1">
              Try Preset E-Waste Scenarios
            </h3>
            <p className="text-xs text-slate-600">
              Select any sample item to test the complete AI classification, valuation, and recycler bidding flow:
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {AI_PRESETS.filter(p => !p.isError).map((preset) => (
            <button
              key={preset.id}
              onClick={() => handleStartScan(preset)}
              className="bg-white p-3 rounded-xl border border-slate-200 hover:border-emerald-600 hover:shadow-md transition-all text-left group flex flex-col justify-between"
            >
              <div className="aspect-video w-full rounded-lg overflow-hidden bg-slate-100 mb-2 relative">
                <img 
                  src={preset.image} 
                  alt={preset.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                />
                <span className="absolute bottom-1 right-1 bg-slate-900/80 text-white text-[9px] font-bold px-1.5 py-0.5 rounded">
                  {preset.confidence}% Match
                </span>
              </div>
              <div>
                <p className="font-bold text-xs text-slate-900 group-hover:text-emerald-700 transition-colors line-clamp-1">
                  {preset.detectedItem}
                </p>
                <p className="text-[10px] text-slate-500 line-clamp-1">{preset.category}</p>
              </div>
              <div className="mt-2 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px]">
                <span className="text-emerald-700 font-bold">₹{preset.estimatedValMin} - ₹{preset.estimatedValMax}</span>
                <span className="text-slate-400 group-hover:text-emerald-600 font-bold">Scan →</span>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
