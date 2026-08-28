import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Building2, 
  Package, 
  Truck, 
  CheckCircle2, 
  IndianRupee, 
  MapPin, 
  Scale, 
  Send, 
  Layers, 
  Clock, 
  ShieldCheck, 
  User, 
  ArrowRight,
  Filter,
  Check
} from 'lucide-react';

export const RecyclerDashboard = () => {
  const { 
    incomingRequests, 
    sendRecyclerOffer, 
    markRequestAccepted, 
    showToast 
  } = useApp();

  const [activeTab, setActiveTab] = useState('incoming'); // 'incoming', 'collections', 'completed'
  const [selectedReqForOffer, setSelectedReqForOffer] = useState(null);
  const [customOfferInput, setCustomOfferInput] = useState('');

  const handleOpenOfferModal = (req) => {
    setSelectedReqForOffer(req);
    setCustomOfferInput(req.myOffer || req.suggestedMaxPrice || '450');
  };

  const handleSubmitOffer = (e) => {
    e.preventDefault();
    if (selectedReqForOffer && customOfferInput) {
      sendRecyclerOffer(selectedReqForOffer.id, customOfferInput);
      setSelectedReqForOffer(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Recycler Facility Header */}
      <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-trust-700 to-trust-500 text-white flex items-center justify-center font-extrabold text-lg shadow-md shadow-trust-700/20">
            <Building2 size={24} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-display font-extrabold text-slate-900">
                GreenCycle Recycling Pvt. Ltd.
              </h1>
              <span className="bg-blue-100 text-blue-800 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                <ShieldCheck size={11} />
                <span>MPCB / CPCB Certified</span>
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Authorization: <span className="font-mono font-medium text-slate-700">CPCB/EPR-REC/2023/MH-0429</span> • Wagle Estate, Thane
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-xl border border-slate-200">
          <button
            onClick={() => setActiveTab('incoming')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'incoming'
                ? 'bg-white text-trust-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Incoming Requests ({incomingRequests.length})
          </button>
          <button
            onClick={() => setActiveTab('collections')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'collections'
                ? 'bg-white text-trust-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Active Routes (5)
          </button>
          <button
            onClick={() => setActiveTab('completed')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'completed'
                ? 'bg-white text-trust-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Completed (24)
          </button>
        </div>
      </div>

      {/* 4 Recycler Metrics Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-civic space-y-1">
          <div className="flex items-center justify-between text-slate-500 text-xs font-medium">
            <span>Incoming Requests</span>
            <div className="p-2 rounded-xl bg-amber-50 text-amber-700">
              <Package size={16} />
            </div>
          </div>
          <p className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900">
            {incomingRequests.length + 4}
          </p>
          <p className="text-[11px] text-amber-700 font-semibold">
            From verified collectors nearby
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-civic space-y-1">
          <div className="flex items-center justify-between text-slate-500 text-xs font-medium">
            <span>Accepted Collections</span>
            <div className="p-2 rounded-xl bg-blue-50 text-blue-700">
              <Truck size={16} />
            </div>
          </div>
          <p className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900">
            5
          </p>
          <p className="text-[11px] text-blue-700 font-semibold">
            Driver routes scheduled today
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-civic space-y-1">
          <div className="flex items-center justify-between text-slate-500 text-xs font-medium">
            <span>Completed Lots</span>
            <div className="p-2 rounded-xl bg-emerald-50 text-emerald-700">
              <CheckCircle2 size={16} />
            </div>
          </div>
          <p className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900">
            24
          </p>
          <p className="text-[11px] text-emerald-700 font-semibold">
            EPR certificates issued
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-civic space-y-1">
          <div className="flex items-center justify-between text-slate-500 text-xs font-medium">
            <span>Total Material Collected</span>
            <div className="p-2 rounded-xl bg-purple-50 text-purple-700">
              <Scale size={16} />
            </div>
          </div>
          <p className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900">
            186 kg
          </p>
          <p className="text-[11px] text-purple-700 font-semibold">
            High-recovery precious metals
          </p>
        </div>
      </div>

      {/* Main Request Pool */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-civic p-5 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div>
            <h3 className="font-display font-bold text-base text-slate-900">
              Live Incoming E-Waste Collector Requests
            </h3>
            <p className="text-xs text-slate-500">
              Review AI material scans from informal collectors and dispatch competitive bids
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {incomingRequests.map((req) => (
            <div 
              key={req.id}
              className="bg-slate-50 rounded-2xl p-5 border border-slate-200 hover:border-trust-400 transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                {/* Header & Image */}
                <div className="flex items-start gap-3">
                  <img
                    src={req.image}
                    alt={req.item}
                    className="w-16 h-16 rounded-xl object-cover border border-slate-300 shrink-0"
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="font-display font-extrabold text-sm text-slate-900">
                        {req.item}
                      </h4>
                      <span className="text-[10px] text-slate-400 font-mono">{req.timestamp}</span>
                    </div>
                    <p className="text-xs text-slate-600 mt-0.5">{req.material}</p>
                    <div className="flex items-center gap-1.5 text-[11px] text-slate-500 mt-1">
                      <MapPin size={12} className="text-emerald-600" />
                      <span>{req.collectorLocality}</span>
                      <span>•</span>
                      <span className="font-medium text-emerald-700">{req.collectorDistance}</span>
                    </div>
                  </div>
                </div>

                {/* Weight & Price Range */}
                <div className="bg-white p-3 rounded-xl border border-slate-200 grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="text-[10px] text-slate-400 font-semibold uppercase">Estimated Weight</span>
                    <p className="font-bold text-slate-800 text-sm mt-0.5">{req.estimatedWeight} kg</p>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 font-semibold uppercase">AI Benchmark Range</span>
                    <p className="font-bold text-emerald-700 text-sm mt-0.5">₹{req.suggestedMinPrice} – ₹{req.suggestedMaxPrice}</p>
                  </div>
                </div>
              </div>

                {/* Offer Status and Buttons */}
              <div className="pt-2 border-t border-slate-200 flex items-center justify-between gap-2">
                <div className="text-xs">
                  {req.myOffer ? (
                    <div>
                      <span className="text-[10px] text-slate-500 uppercase">Your Offer:</span>
                      <p className="font-extrabold text-trust-700 text-sm">₹{req.myOffer}</p>
                    </div>
                  ) : (
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase">Highest Current Bid:</span>
                      <p className="font-bold text-slate-700 text-xs">₹{req.currentHighestOffer}</p>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleOpenOfferModal(req)}
                    className="bg-trust-600 hover:bg-trust-700 text-white font-bold text-xs px-3.5 py-2 rounded-xl transition-colors shadow-sm flex items-center gap-1.5"
                  >
                    <Send size={12} />
                    <span>{req.myOffer ? 'Update Offer' : 'Make Offer'}</span>
                  </button>

                  <button
                    onClick={() => markRequestAccepted(req.id)}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-3 py-2 rounded-xl transition-colors shadow-sm flex items-center gap-1"
                    title="Accept collector's request directly"
                  >
                    <Check size={13} />
                    <span>Accept</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recycler Make Offer Modal */}
      {selectedReqForOffer && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-md w-full p-6 space-y-4 animate-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="font-display font-bold text-base text-slate-900">
                  Submit Recycler Offer
                </h3>
                <p className="text-xs text-slate-500">
                  {selectedReqForOffer.item} ({selectedReqForOffer.estimatedWeight} kg)
                </p>
              </div>
              <button
                onClick={() => setSelectedReqForOffer(null)}
                className="text-slate-400 hover:text-slate-600 p-1"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmitOffer} className="space-y-4">
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs space-y-1">
                <div className="flex justify-between">
                  <span className="text-slate-500">Collector:</span>
                  <strong className="text-slate-800">{selectedReqForOffer.collectorName}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Location:</span>
                  <span className="text-slate-700">{selectedReqForOffer.collectorLocality}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Suggested AI Benchmark:</span>
                  <strong className="text-emerald-700">₹{selectedReqForOffer.suggestedMinPrice} - ₹{selectedReqForOffer.suggestedMaxPrice}</strong>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Your Offer Amount (₹ INR):
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-slate-400">₹</span>
                  <input
                    type="number"
                    value={customOfferInput}
                    onChange={(e) => setCustomOfferInput(e.target.value)}
                    className="w-full pl-8 pr-4 py-2.5 rounded-xl border border-slate-300 font-extrabold text-base text-slate-900 focus:outline-none focus:border-trust-600"
                    placeholder="e.g. 450"
                    required
                    min="50"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setSelectedReqForOffer(null)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-bold text-white bg-trust-600 hover:bg-trust-700 rounded-xl shadow-sm flex items-center gap-1.5"
                >
                  <Send size={13} />
                  <span>Send Offer (₹{customOfferInput || '450'})</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
