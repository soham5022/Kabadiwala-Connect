import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Building2, 
  Star, 
  MapPin, 
  Truck, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowRight, 
  Scale, 
  Sparkles, 
  Check, 
  Phone, 
  IndianRupee,
  SlidersHorizontal,
  Navigation
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const RecyclerMatching = () => {
  const { 
    recyclers, 
    currentScan, 
    scanWeight, 
    setSelectedRecycler, 
    completeTransaction, 
    setActiveTab, 
    showToast 
  } = useApp();

  const [filterPickupOnly, setFilterPickupOnly] = useState(false);
  const [activeView, setActiveView] = useState('cards'); // 'cards' or 'compare'
  const [selectedOfferId, setSelectedOfferId] = useState('rc-01');

  // Compute realistic dynamic offers based on scanned item & weight
  const getOfferForRecycler = (recycler) => {
    const baseVal = currentScan?.estimatedValMax || 450;
    // Scale by weight ratio
    const weightFactor = (scanWeight / (currentScan?.estimatedWeight || 2.4));
    const finalVal = Math.round(baseVal * weightFactor * recycler.rateMultiplier);
    return Math.max(100, finalVal);
  };

  const bestOfferAmount = Math.max(...recyclers.map(r => getOfferForRecycler(r)));

  const handleAcceptOffer = (recycler) => {
    setSelectedRecycler(recycler);
    const offerAmt = getOfferForRecycler(recycler);
    completeTransaction(offerAmt, recycler, currentScan, scanWeight);

    // Trigger celebratory confetti for winning best price
    try {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 }
      });
    } catch (e) {}

    setActiveTab('handover');
  };

  const filteredRecyclers = filterPickupOnly 
    ? recyclers.filter(r => r.pickupAvailable)
    : recyclers;

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider bg-emerald-50 px-2 py-0.5 rounded">
            Step 3 of 4: Recycler Matching & Bidding
          </span>
          <h1 className="text-xl sm:text-2xl font-display font-extrabold text-slate-900 mt-1">
            Authorized Recycler Offers
          </h1>
          <p className="text-xs text-slate-500">
            Comparing live bids for {currentScan?.detectedItem || 'E-Waste Item'} ({scanWeight} kg) in Mumbai / MMR
          </p>
        </div>

        {/* View Toggle & Filter */}
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <button
            onClick={() => setFilterPickupOnly(!filterPickupOnly)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
              filterPickupOnly
                ? 'bg-emerald-700 text-white border-emerald-800'
                : 'bg-white text-slate-700 hover:bg-slate-50 border-slate-200'
            }`}
          >
            <Truck size={13} />
            <span>Pickup Only</span>
          </button>

          <div className="bg-slate-100 p-1 rounded-xl border border-slate-200 flex items-center">
            <button
              onClick={() => setActiveView('cards')}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                activeView === 'cards'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Cards
            </button>
            <button
              onClick={() => setActiveView('compare')}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                activeView === 'compare'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Compare Matrix
            </button>
          </div>
        </div>
      </div>

      {/* Best Offer Callout Banner */}
      <div className="bg-gradient-to-r from-emerald-800 to-emerald-950 text-white p-4 sm:p-5 rounded-2xl shadow-md border border-emerald-700/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 flex items-center justify-center font-bold">
            <Sparkles size={20} className="text-amber-300" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] bg-amber-400 text-slate-950 px-2 py-0.2 rounded font-bold uppercase">
                Highest Bid
              </span>
              <p className="text-sm font-bold text-white">GreenCycle Recycling Pvt. Ltd.</p>
            </div>
            <p className="text-xs text-emerald-200">
              Offered <strong className="text-white text-sm font-display">₹{bestOfferAmount}</strong> with Doorstep Pickup in Dharavi & Thane
            </p>
          </div>
        </div>

        <button
          onClick={() => handleAcceptOffer(recyclers[0])}
          className="bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-extrabold text-xs px-5 py-2.5 rounded-xl shadow-md transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-1.5 shrink-0"
        >
          <CheckCircle2 size={15} />
          <span>Accept Best Offer (₹{bestOfferAmount})</span>
        </button>
      </div>

      {/* Simulated Locality Map Ribbon */}
      <div className="bg-slate-100 p-3 rounded-xl border border-slate-200 flex items-center justify-between text-xs text-slate-600">
        <div className="flex items-center gap-2">
          <MapPin size={15} className="text-emerald-700" />
          <span>Collector Hub: <strong>Dharavi Sector 3, Mumbai</strong> (Searching within 10 km radius)</span>
        </div>
        <span className="text-[11px] text-emerald-700 font-bold hidden sm:inline">
          ✓ All 4 Recyclers SPCB/CPCB Certified
        </span>
      </div>

      {/* View 1: Recycler Cards */}
      {activeView === 'cards' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredRecyclers.map((recycler) => {
            const offer = getOfferForRecycler(recycler);
            const isBest = offer === bestOfferAmount;

            return (
              <div 
                key={recycler.id}
                className={`bg-white rounded-2xl p-5 border transition-all flex flex-col justify-between space-y-4 ${
                  isBest 
                    ? 'border-emerald-500 shadow-civic-lg ring-1 ring-emerald-500/30' 
                    : 'border-slate-200 shadow-civic hover:border-slate-300'
                }`}
              >
                <div>
                  {/* Top Header of Card */}
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-display font-extrabold text-base text-slate-900">
                          {recycler.name}
                        </h3>
                        {isBest && (
                          <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-200">
                            ★ Best Offer
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-3 text-xs text-slate-500 mt-1">
                        <span className="flex items-center gap-1 text-amber-600 font-bold">
                          <Star size={13} className="fill-amber-400 text-amber-400" />
                          <span>{recycler.rating}</span>
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1 font-medium">
                          <Navigation size={12} className="text-slate-400" />
                          <span>{recycler.distanceKm} km away</span>
                        </span>
                        <span>•</span>
                        <span className="text-slate-500">{recycler.locality}</span>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="text-[10px] text-slate-400 uppercase font-semibold">Offer</span>
                      <p className="text-2xl font-display font-extrabold text-emerald-700">
                        ₹{offer}
                      </p>
                    </div>
                  </div>

                  {/* Verification Badge */}
                  <div className="mt-3 flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 bg-blue-50 text-blue-800 text-[10px] font-bold px-2 py-0.5 rounded border border-blue-200">
                      <ShieldCheck size={11} className="text-blue-700" />
                      <span>{recycler.verificationBadge}</span>
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">
                      Reg: {recycler.eprRegNo}
                    </span>
                  </div>

                  {/* Accepted Categories Tags */}
                  <div className="mt-3 space-y-1">
                    <span className="text-[10px] text-slate-400 font-semibold uppercase">Accepted Materials:</span>
                    <div className="flex flex-wrap gap-1">
                      {recycler.acceptedCategories.map((cat, idx) => (
                        <span key={idx} className="bg-slate-100 text-slate-700 text-[10px] font-medium px-2 py-0.5 rounded">
                          {cat}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom Card Footer with Pickup & Accept CTA */}
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                  <div className="text-xs">
                    <span className={`inline-flex items-center gap-1 font-bold ${
                      recycler.pickupAvailable ? 'text-emerald-700' : 'text-slate-500'
                    }`}>
                      <Truck size={13} />
                      <span>{recycler.pickupAvailable ? 'Doorstep Pickup Available' : 'Self Drop-off Only'}</span>
                    </span>
                    <p className="text-[10px] text-slate-400">Payout: {recycler.avgPayoutTime}</p>
                  </div>

                  <button
                    onClick={() => handleAcceptOffer(recycler)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shadow-sm ${
                      isBest
                        ? 'bg-emerald-700 hover:bg-emerald-800 text-white'
                        : 'bg-slate-900 hover:bg-slate-800 text-white'
                    }`}
                  >
                    <span>Accept Offer</span>
                    <ArrowRight size={13} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* View 2: Offer Comparison Matrix (Section 9) */
        <div className="bg-white rounded-2xl border border-slate-200 shadow-civic overflow-hidden">
          <div className="p-4 bg-slate-50 border-b border-slate-200">
            <h3 className="font-display font-bold text-sm text-slate-900">
              Recycler Offer Comparison Table
            </h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100 text-slate-600 font-bold uppercase text-[10px] tracking-wider border-b border-slate-200">
                <tr>
                  <th className="px-5 py-3.5">Recycler</th>
                  <th className="px-4 py-3.5 text-right">Distance</th>
                  <th className="px-4 py-3.5 text-right">Offer (₹)</th>
                  <th className="px-4 py-3.5 text-center">Doorstep Pickup</th>
                  <th className="px-4 py-3.5">Auth Status</th>
                  <th className="px-5 py-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700">
                {filteredRecyclers.map((recycler) => {
                  const offer = getOfferForRecycler(recycler);
                  const isBest = offer === bestOfferAmount;

                  return (
                    <tr key={recycler.id} className={isBest ? 'bg-emerald-50/50' : 'hover:bg-slate-50'}>
                      <td className="px-5 py-4 font-bold text-slate-900">
                        <div className="flex items-center gap-2">
                          <span>{recycler.name}</span>
                          {isBest && (
                            <span className="bg-emerald-200 text-emerald-900 text-[9px] font-extrabold px-1.5 py-0.2 rounded">
                              Best Offer
                            </span>
                          )}
                        </div>
                        <p className="text-[10px] text-slate-400 font-normal">{recycler.locality}</p>
                      </td>
                      <td className="px-4 py-4 text-right font-medium text-slate-600">
                        {recycler.distanceKm} km
                      </td>
                      <td className="px-4 py-4 text-right">
                        <span className={`font-display font-extrabold text-base ${
                          isBest ? 'text-emerald-700' : 'text-slate-900'
                        }`}>
                          ₹{offer}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-center">
                        <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold ${
                          recycler.pickupAvailable ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-600'
                        }`}>
                          {recycler.pickupAvailable ? 'Yes' : 'No (Drop-off)'}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                          <CheckCircle2 size={11} />
                          <span>Verified</span>
                        </span>
                      </td>
                      <td className="px-5 py-4 text-right">
                        <button
                          onClick={() => handleAcceptOffer(recycler)}
                          className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all shadow-sm ${
                            isBest
                              ? 'bg-emerald-700 hover:bg-emerald-800 text-white'
                              : 'bg-slate-900 hover:bg-slate-800 text-white'
                          }`}
                        >
                          Accept
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
