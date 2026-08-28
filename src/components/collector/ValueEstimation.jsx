import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  IndianRupee, 
  Scale, 
  Layers, 
  HelpCircle, 
  ArrowRight, 
  TrendingUp, 
  ShieldCheck, 
  AlertCircle, 
  Building2, 
  ArrowLeft 
} from 'lucide-react';

export const ValueEstimation = () => {
  const { currentScan, scanWeight, setActiveTab } = useApp();

  const minRate = currentScan?.minRatePerKg || 145;
  const maxRate = currentScan?.maxRatePerKg || 200;
  const minVal = Math.round(minRate * scanWeight);
  const maxVal = Math.round(maxRate * scanWeight);
  const informalBrokerLowVal = Math.round(minVal * 0.65); // Informal middleman underpricing

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Navigation Breadcrumb */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => setActiveTab('identify')}
          className="flex items-center gap-1 text-xs font-bold text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft size={14} />
          <span>← Back to AI Identification</span>
        </button>

        <span className="text-xs text-slate-500 font-medium">
          Step 2 of 4: Indicative Scrap Valuation
        </span>
      </div>

      {/* Main Transparent Scrap Value Estimation Card */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-civic-lg overflow-hidden">
        {/* Top Highlight Banner */}
        <div className="bg-gradient-to-r from-emerald-800 via-emerald-700 to-emerald-900 text-white p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="bg-emerald-950/60 text-emerald-300 text-[11px] font-bold px-3 py-1 rounded-full border border-emerald-500/30 inline-block mb-2">
                Wholesale Recycler Benchmark
              </span>
              <p className="text-xs text-emerald-200 uppercase tracking-wider font-semibold">
                Estimated Fair Scrap Value
              </p>
              <div className="flex items-baseline gap-2 mt-1">
                <h1 className="text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight">
                  ₹{minVal} – ₹{maxVal}
                </h1>
                <span className="text-emerald-200 text-xs font-semibold">
                  (for {scanWeight} kg)
                </span>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 text-left sm:text-right shrink-0">
              <span className="text-[11px] text-emerald-200 block">Indicative Market Scrap Rate</span>
              <p className="text-xl sm:text-2xl font-bold text-white mt-0.5">
                ₹{minRate} – ₹{maxRate} <span className="text-xs font-normal text-emerald-200">/ kg</span>
              </p>
              <p className="text-[10px] text-emerald-300 font-medium mt-1">
                Based on MMR Wholesale Index
              </p>
            </div>
          </div>
        </div>

        {/* Detailed Breakdown Grid */}
        <div className="p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Material */}
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-1">
              <div className="flex items-center gap-1.5 text-slate-500 text-xs font-medium">
                <Layers size={14} className="text-emerald-700" />
                <span>Material Grade</span>
              </div>
              <p className="font-bold text-slate-900 text-sm">
                {currentScan?.detectedItem || 'Mixed Electronics'}
              </p>
              <p className="text-[11px] text-slate-500 line-clamp-1">
                {currentScan?.category}
              </p>
            </div>

            {/* Estimated Weight */}
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-1">
              <div className="flex items-center gap-1.5 text-slate-500 text-xs font-medium">
                <Scale size={14} className="text-emerald-700" />
                <span>Net Weight</span>
              </div>
              <p className="font-bold text-slate-900 text-sm">
                {scanWeight} kg
              </p>
              <p className="text-[11px] text-emerald-700 font-medium">
                User-editable on scale
              </p>
            </div>

            {/* Price Benefit vs Informal Middlemen */}
            <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-200 space-y-1">
              <div className="flex items-center gap-1.5 text-emerald-800 text-xs font-medium">
                <TrendingUp size={14} className="text-emerald-700" />
                <span>Fair Price Premium</span>
              </div>
              <p className="font-bold text-emerald-900 text-sm">
                +₹{Math.round(minVal - informalBrokerLowVal)} higher
              </p>
              <p className="text-[11px] text-emerald-700 font-medium">
                vs. unregulated scrap dealer (₹{informalBrokerLowVal})
              </p>
            </div>
          </div>

          {/* Critical Disclaimer as required by prompt */}
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-start gap-3 text-xs text-amber-900">
            <AlertCircle size={18} className="text-amber-600 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="font-bold">Indicative Market Estimate Disclaimer</p>
              <p className="text-amber-800 leading-relaxed text-[11px]">
                “Indicative market estimate. Final price depends on actual scale weight, exact material composition, battery health, and verified recycler rates.”
              </p>
            </div>
          </div>

          {/* Action CTA to Find Recyclers */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-100">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <ShieldCheck size={16} className="text-emerald-700" />
              <span>4 Authorized MPCB Recyclers ready to bid on this lot</span>
            </div>

            <button
              onClick={() => setActiveTab('offers')}
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white px-8 py-3.5 rounded-xl font-bold text-sm shadow-md shadow-emerald-700/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Find Recycler Offers →</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
