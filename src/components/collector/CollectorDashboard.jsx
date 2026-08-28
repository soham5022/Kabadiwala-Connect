import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Camera, 
  IndianRupee, 
  Package, 
  Clock, 
  Calendar, 
  TrendingUp, 
  ArrowRight, 
  CheckCircle2, 
  FileText, 
  WifiOff, 
  RefreshCw,
  QrCode,
  ShieldCheck,
  ChevronRight,
  Building2,
  Sparkles
} from 'lucide-react';
import { AI_PRESETS } from '../../data/aiCategories';

export const CollectorDashboard = () => {
  const { 
    userProfile, 
    transactions, 
    setActiveTab, 
    setCurrentScan, 
    setScanWeight, 
    setReceiptModalTx, 
    isOffline, 
    offlineQueue, 
    syncOfflineQueue,
    lang 
  } = useApp();

  const handleStartIdentify = () => {
    setCurrentScan(AI_PRESETS[0]);
    setScanWeight(2.4);
    setActiveTab('identify');
  };

  return (
    <div className="space-y-6">
      {/* Collector Profile Header & Welcome */}
      <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-700 to-emerald-500 text-white flex items-center justify-center font-extrabold text-lg shadow-md shadow-emerald-700/20">
            RK
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-display font-extrabold text-slate-900">
                Namaste, {userProfile.name}
              </h1>
              <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                <ShieldCheck size={11} />
                <span>SPCB Verified</span>
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Collector ID: <span className="font-mono font-medium text-slate-700">{userProfile.badgeNumber}</span> • {userProfile.locality}
            </p>
          </div>
        </div>

        {/* Low Connectivity Notification Banner (USP) */}
        {isOffline && (
          <div className="bg-amber-50 border border-amber-300 text-amber-900 px-3 py-2 rounded-xl text-xs flex items-center gap-2 w-full sm:w-auto">
            <WifiOff size={16} className="text-amber-600 shrink-0" />
            <div className="text-left">
              <p className="font-bold text-[11px]">Low Connectivity Mode Active</p>
              <p className="text-[10px] text-amber-700">Records queued locally ({offlineQueue.length} pending)</p>
            </div>
            <button
              onClick={syncOfflineQueue}
              className="ml-auto bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-2 py-1 rounded text-[10px] flex items-center gap-1 shadow-sm"
            >
              <RefreshCw size={10} />
              <span>Sync</span>
            </button>
          </div>
        )}
      </div>

      {/* Prominent Action Card: "Identify New E-Waste" */}
      <div className="bg-gradient-to-r from-emerald-800 via-emerald-700 to-emerald-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-10 bg-[radial-gradient(#ffffff_2px,transparent_2px)] [background-size:16px_16px] pointer-events-none" />
        
        <div className="relative z-10 max-w-xl space-y-3">
          <span className="inline-flex items-center gap-1.5 bg-emerald-950/60 text-emerald-300 text-[11px] font-bold px-3 py-1 rounded-full border border-emerald-500/30">
            <Sparkles size={12} className="text-amber-300" />
            <span>AI Identification Ready</span>
          </span>

          <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-white">
            Identify New E-Waste Item
          </h2>

          <p className="text-emerald-100 text-xs sm:text-sm leading-relaxed">
            Snap a photo or upload an image of discarded electronics. Our neural network detects metal components, estimates weight, and unlocks best recycler bids.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              onClick={handleStartIdentify}
              className="flex items-center gap-2 bg-emerald-400 hover:bg-emerald-300 text-slate-950 px-6 py-3 rounded-xl font-extrabold text-sm shadow-lg shadow-emerald-950/30 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <Camera size={18} />
              <span>📷 Upload E-Waste Photo</span>
              <ArrowRight size={16} />
            </button>

            <button
              onClick={() => setActiveTab('offers')}
              className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-4 py-3 rounded-xl text-xs font-semibold border border-white/20 transition-colors"
            >
              <Building2 size={15} />
              <span>View Recycler Bids</span>
            </button>
          </div>
        </div>
      </div>

      {/* 4 Core Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Earnings */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-civic space-y-1.5">
          <div className="flex items-center justify-between text-slate-500 text-xs font-medium">
            <span>Total Earnings</span>
            <div className="p-2 rounded-xl bg-emerald-50 text-emerald-700">
              <IndianRupee size={16} />
            </div>
          </div>
          <p className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900">
            ₹{userProfile.totalEarnings.toLocaleString('en-IN')}
          </p>
          <div className="flex items-center gap-1 text-[11px] text-emerald-700 font-semibold">
            <TrendingUp size={12} />
            <span>+18% from last month</span>
          </div>
        </div>

        {/* Items Recycled */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-civic space-y-1.5">
          <div className="flex items-center justify-between text-slate-500 text-xs font-medium">
            <span>Items Recycled</span>
            <div className="p-2 rounded-xl bg-blue-50 text-blue-700">
              <Package size={16} />
            </div>
          </div>
          <p className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900">
            {userProfile.itemsRecycled}
          </p>
          <p className="text-[11px] text-slate-500">
            Diverted from informal burning
          </p>
        </div>

        {/* Pending Requests */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-civic space-y-1.5">
          <div className="flex items-center justify-between text-slate-500 text-xs font-medium">
            <span>Pending Requests</span>
            <div className="p-2 rounded-xl bg-amber-50 text-amber-700">
              <Clock size={16} />
            </div>
          </div>
          <p className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900">
            {userProfile.pendingRequestsCount}
          </p>
          <p className="text-[11px] text-amber-700 font-medium">
            Scheduled for pickup
          </p>
        </div>

        {/* This Month */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-civic space-y-1.5">
          <div className="flex items-center justify-between text-slate-500 text-xs font-medium">
            <span>This Month</span>
            <div className="p-2 rounded-xl bg-purple-50 text-purple-700">
              <Calendar size={16} />
            </div>
          </div>
          <p className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900">
            ₹{userProfile.thisMonthEarnings.toLocaleString('en-IN')}
          </p>
          <p className="text-[11px] text-purple-700 font-medium">
            August 2026 Cycle
          </p>
        </div>
      </div>

      {/* Recent Transactions Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-civic overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="font-display font-bold text-base text-slate-900">
              Recent Transactions & Handover Records
            </h3>
            <p className="text-xs text-slate-500">
              Transparent digital records verified by Authorized Recyclers
            </p>
          </div>

          <button
            onClick={() => setActiveTab('earnings')}
            className="text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1 self-start sm:self-auto"
          >
            <span>View Full Ledger</span>
            <ChevronRight size={14} />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-semibold uppercase text-[10px] tracking-wider border-b border-slate-200">
              <tr>
                <th className="px-5 py-3">Date</th>
                <th className="px-4 py-3">Item</th>
                <th className="px-4 py-3">Material Composition</th>
                <th className="px-4 py-3 text-right">Weight</th>
                <th className="px-4 py-3 text-right">Value (₹)</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-center">Receipt</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {transactions.slice(0, 5).map((tx) => (
                <tr key={tx.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="px-5 py-3.5 font-medium text-slate-500 whitespace-nowrap">
                    {tx.date}
                  </td>
                  <td className="px-4 py-3.5 font-bold text-slate-900 whitespace-nowrap">
                    <div className="flex items-center gap-1.5">
                      <span>{tx.item}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-slate-600">
                    <span className="inline-block bg-slate-100 px-2 py-0.5 rounded text-[11px] font-medium text-slate-700">
                      {tx.material}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-right font-medium whitespace-nowrap">
                    {tx.weight} kg
                  </td>
                  <td className="px-4 py-3.5 text-right font-bold text-emerald-700 text-sm whitespace-nowrap">
                    ₹{tx.finalAmount}
                  </td>
                  <td className="px-4 py-3.5 whitespace-nowrap">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                      tx.status === 'Completed'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}>
                      <CheckCircle2 size={11} />
                      <span>{tx.status}</span>
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-center whitespace-nowrap">
                    <button
                      onClick={() => setReceiptModalTx(tx)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-emerald-800 font-semibold text-[11px] transition-colors border border-slate-200 hover:border-emerald-300"
                      title="View Digital QR Receipt"
                    >
                      <QrCode size={12} className="text-emerald-700" />
                      <span>Receipt</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
