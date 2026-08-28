import React, { useState } from 'react';
import { 
  ADMIN_STATS, 
  AUTHORIZED_RECYCLERS 
} from '../../data/sampleData';
import { 
  ShieldCheck, 
  Users, 
  Building2, 
  Scale, 
  FileText, 
  TrendingUp, 
  MapPin, 
  Layers, 
  CheckCircle2, 
  Download, 
  Search,
  Filter,
  BarChart2,
  Calendar
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const AdminDashboard = () => {
  const { showToast } = useApp();
  const [selectedWard, setSelectedWard] = useState('ALL');

  return (
    <div className="space-y-6">
      {/* State / Central Pollution Control Board Header */}
      <div className="bg-slate-900 text-white rounded-2xl p-5 sm:p-6 border border-slate-800 shadow-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-700 to-purple-500 text-white flex items-center justify-center font-extrabold text-lg shadow-md shadow-purple-700/20">
            <ShieldCheck size={26} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-display font-extrabold text-white">
                National E-Waste Program Monitoring & EPR Registry
              </h1>
              <span className="bg-purple-900/80 text-purple-200 text-[10px] font-bold px-2 py-0.5 rounded-full border border-purple-600">
                CPCB Civic-Tech Portal
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Maharashtra Pollution Control Board (MPCB) • MMR Urban Informal Sector Integration
            </p>
          </div>
        </div>

        <button
          onClick={() => showToast('Annual State E-Waste Compliance Report PDF generated!', 'success')}
          className="flex items-center gap-1.5 bg-purple-600 hover:bg-purple-500 text-white px-4 py-2 rounded-xl text-xs font-bold transition-colors shadow-sm"
        >
          <Download size={14} />
          <span>Export EPR Audit Report</span>
        </button>
      </div>

      {/* 4 Core Administrative Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Registered Collectors */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-civic space-y-1">
          <div className="flex items-center justify-between text-slate-500 text-xs font-medium">
            <span>Registered Collectors</span>
            <div className="p-2 rounded-xl bg-emerald-50 text-emerald-700">
              <Users size={16} />
            </div>
          </div>
          <p className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900">
            {ADMIN_STATS.totalRegisteredCollectors.toLocaleString('en-IN')}
          </p>
          <p className="text-[11px] text-emerald-700 font-semibold flex items-center gap-1">
            <CheckCircle2 size={12} />
            <span>100% Aadhaar/SPCB verified</span>
          </p>
        </div>

        {/* Authorized Recyclers */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-civic space-y-1">
          <div className="flex items-center justify-between text-slate-500 text-xs font-medium">
            <span>Authorized Recyclers</span>
            <div className="p-2 rounded-xl bg-blue-50 text-blue-700">
              <Building2 size={16} />
            </div>
          </div>
          <p className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900">
            {ADMIN_STATS.authorizedRecyclersCount}
          </p>
          <p className="text-[11px] text-blue-700 font-semibold">
            Licensed de-manufacturing facilities
          </p>
        </div>

        {/* E-Waste Diverted */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-civic space-y-1">
          <div className="flex items-center justify-between text-slate-500 text-xs font-medium">
            <span>E-Waste Diverted</span>
            <div className="p-2 rounded-xl bg-purple-50 text-purple-700">
              <Scale size={16} />
            </div>
          </div>
          <p className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900">
            {ADMIN_STATS.totalEWasteCollectedTonnes} <span className="text-sm font-normal text-slate-500">Tonnes</span>
          </p>
          <p className="text-[11px] text-purple-700 font-semibold">
            Safeguarded from soil/water contamination
          </p>
        </div>

        {/* Handover Transactions */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-civic space-y-1">
          <div className="flex items-center justify-between text-slate-500 text-xs font-medium">
            <span>Logged Transactions</span>
            <div className="p-2 rounded-xl bg-amber-50 text-amber-700">
              <FileText size={16} />
            </div>
          </div>
          <p className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900">
            {ADMIN_STATS.totalTransactionsCount.toLocaleString('en-IN')}
          </p>
          <p className="text-[11px] text-amber-700 font-semibold">
            Total Payouts: {ADMIN_STATS.totalPayoutsDisbursedINR}
          </p>
        </div>
      </div>

      {/* 2 Visual Analytics Cards: Category Breakdown + Monthly Trend */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Category Breakdown (6 cols) */}
        <div className="lg:col-span-6 bg-white p-6 rounded-2xl border border-slate-200 shadow-civic space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-bold text-base text-slate-900 flex items-center gap-2">
              <Layers size={16} className="text-emerald-700" />
              <span>E-Waste Collected by Material Category</span>
            </h3>
            <span className="text-xs font-bold text-slate-500">Total: 18.6 Tonnes</span>
          </div>

          <div className="space-y-3 pt-2">
            {ADMIN_STATS.categoriesDistribution.map((cat, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex justify-between text-xs text-slate-700 font-medium">
                  <span>{cat.name}</span>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900">{cat.tonnes} T</span>
                    <span className="text-slate-400">({cat.value}%)</span>
                  </div>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                  <div 
                    className="h-full rounded-full transition-all duration-500" 
                    style={{ width: `${cat.value}%`, backgroundColor: cat.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Collection Trends Bar Visualizer (6 cols) */}
        <div className="lg:col-span-6 bg-white p-6 rounded-2xl border border-slate-200 shadow-civic space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-bold text-base text-slate-900 flex items-center gap-2">
              <BarChart2 size={16} className="text-purple-700" />
              <span>Monthly Collection Trend (Tonnes)</span>
            </h3>
            <span className="text-xs font-bold text-purple-700 bg-purple-50 px-2.5 py-0.5 rounded-full border border-purple-200">
              +145% Growth
            </span>
          </div>

          <div className="pt-4 grid grid-cols-6 gap-3 items-end h-48">
            {ADMIN_STATS.monthlyTrend.map((m, idx) => (
              <div key={idx} className="flex flex-col items-center gap-2 h-full justify-end group">
                <span className="text-[10px] font-bold text-slate-700">
                  {m.tonnes}T
                </span>
                <div className="w-full bg-slate-100 rounded-xl h-32 flex items-end p-1 overflow-hidden">
                  <div
                    className="w-full rounded-lg bg-gradient-to-t from-purple-700 to-purple-500 transition-all duration-500"
                    style={{ height: `${(m.tonnes / 5) * 100}%` }}
                  />
                </div>
                <span className="text-xs font-semibold text-slate-600">{m.month}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Ward & Locality Breakdown Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-civic overflow-hidden space-y-3 p-5">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div>
            <h3 className="font-display font-bold text-base text-slate-900">
              Ward-Level E-Waste Collection & Collector Deployment
            </h3>
            <p className="text-xs text-slate-500">
              Ground intelligence across Mumbai Metropolitan Region (MMR)
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-semibold uppercase text-[10px] tracking-wider border-b border-slate-200">
              <tr>
                <th className="px-5 py-3">Ward / Locality Cluster</th>
                <th className="px-4 py-3 text-right">Active Collectors</th>
                <th className="px-4 py-3 text-right">Collected (Tonnes)</th>
                <th className="px-5 py-3">Dominant Scrap Category</th>
                <th className="px-4 py-3 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {ADMIN_STATS.wardCollections.map((w, idx) => (
                <tr key={idx} className="hover:bg-slate-50 transition-colors">
                  <td className="px-5 py-3.5 font-bold text-slate-900">
                    <div className="flex items-center gap-1.5">
                      <MapPin size={13} className="text-emerald-700" />
                      <span>{w.ward}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-right font-medium">
                    {w.activeCollectors}
                  </td>
                  <td className="px-4 py-3.5 text-right font-extrabold text-emerald-800 text-sm">
                    {w.collectedTonnes} T
                  </td>
                  <td className="px-5 py-3.5 text-slate-600">
                    <span className="bg-slate-100 px-2 py-0.5 rounded text-[11px] font-medium text-slate-700">
                      {w.topMaterial}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-center">
                    <span className="inline-block bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full">
                      Active Cluster
                    </span>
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
