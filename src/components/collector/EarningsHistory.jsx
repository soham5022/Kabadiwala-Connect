import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  IndianRupee, 
  TrendingUp, 
  Calendar, 
  Package, 
  QrCode, 
  Search, 
  Filter, 
  Download, 
  ArrowUpRight,
  ShieldCheck
} from 'lucide-react';

export const EarningsHistory = () => {
  const { userProfile, transactions, setReceiptModalTx, showToast } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('ALL');

  const monthlyBreakdown = [
    { month: 'Mar', amount: 1400, percent: 35 },
    { month: 'Apr', amount: 1950, percent: 50 },
    { month: 'May', amount: 2400, percent: 62 },
    { month: 'Jun', amount: 2850, percent: 72 },
    { month: 'Jul', amount: 3100, percent: 80 },
    { month: 'Aug', amount: userProfile.thisMonthEarnings, percent: 95 },
  ];

  const filteredTransactions = transactions.filter(tx => {
    const matchesSearch = tx.item.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          tx.recycler.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          tx.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = filterCategory === 'ALL' || tx.category.toLowerCase().includes(filterCategory.toLowerCase());
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider bg-emerald-50 px-2 py-0.5 rounded">
            Financial Transparency & Passbook
          </span>
          <h1 className="text-xl sm:text-2xl font-display font-extrabold text-slate-900 mt-1">
            Collector Earnings & Transaction History
          </h1>
          <p className="text-xs text-slate-500">
            Official passbook linked with Aadhaar & UPI ({userProfile.upiId})
          </p>
        </div>

        <button
          onClick={() => showToast('Full financial passbook exported as CSV!', 'success')}
          className="flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 px-3.5 py-2 rounded-xl text-xs font-bold transition-colors border border-slate-200"
        >
          <Download size={14} />
          <span>Export Statement</span>
        </button>
      </div>

      {/* 3 Core Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-civic space-y-1">
          <div className="flex items-center justify-between text-slate-500 text-xs font-medium">
            <span>Total Lifetime Earnings</span>
            <div className="p-2 rounded-xl bg-emerald-50 text-emerald-700">
              <IndianRupee size={18} />
            </div>
          </div>
          <p className="text-3xl font-display font-extrabold text-slate-900">
            ₹{userProfile.totalEarnings.toLocaleString('en-IN')}
          </p>
          <p className="text-[11px] text-emerald-700 font-semibold flex items-center gap-1">
            <TrendingUp size={12} />
            <span>100% direct bank / UPI payouts</span>
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-civic space-y-1">
          <div className="flex items-center justify-between text-slate-500 text-xs font-medium">
            <span>This Month (August 2026)</span>
            <div className="p-2 rounded-xl bg-purple-50 text-purple-700">
              <Calendar size={18} />
            </div>
          </div>
          <p className="text-3xl font-display font-extrabold text-slate-900">
            ₹{userProfile.thisMonthEarnings.toLocaleString('en-IN')}
          </p>
          <p className="text-[11px] text-purple-700 font-semibold">
            Across {transactions.length} active lots
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-civic space-y-1">
          <div className="flex items-center justify-between text-slate-500 text-xs font-medium">
            <span>Completed Handover Lots</span>
            <div className="p-2 rounded-xl bg-blue-50 text-blue-700">
              <Package size={18} />
            </div>
          </div>
          <p className="text-3xl font-display font-extrabold text-slate-900">
            {transactions.filter(t => t.status === 'Completed').length + 26}
          </p>
          <p className="text-[11px] text-blue-700 font-semibold flex items-center gap-1">
            <ShieldCheck size={12} />
            <span>All certified under CPCB rules</span>
          </p>
        </div>
      </div>

      {/* Monthly Earnings Chart Visualizer */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-civic space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-display font-bold text-base text-slate-900">
              Monthly Earnings Growth Trend
            </h3>
            <p className="text-xs text-slate-500">
              Steady 3.2x increase after formalization through Kabadiwala Connect
            </p>
          </div>
          <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
            FY 2026-27
          </span>
        </div>

        <div className="pt-4 grid grid-cols-6 gap-2 sm:gap-4 items-end h-44">
          {monthlyBreakdown.map((item, idx) => (
            <div key={idx} className="flex flex-col items-center gap-2 h-full justify-end group">
              <span className="text-[10px] sm:text-xs font-bold text-slate-700 group-hover:text-emerald-700 transition-colors">
                ₹{item.amount}
              </span>
              <div className="w-full bg-slate-100 rounded-xl h-28 flex items-end p-1 overflow-hidden">
                <div
                  className={`w-full rounded-lg transition-all duration-500 ${
                    idx === monthlyBreakdown.length - 1
                      ? 'bg-gradient-to-t from-emerald-700 to-emerald-500 shadow-sm'
                      : 'bg-emerald-600/70 group-hover:bg-emerald-600'
                  }`}
                  style={{ height: `${item.percent}%` }}
                />
              </div>
              <span className="text-xs font-semibold text-slate-600">{item.month}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Complete Transactions Ledger Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-civic overflow-hidden space-y-3 p-5">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <h3 className="font-display font-bold text-base text-slate-900">
              Complete Earnings Ledger
            </h3>
            <p className="text-xs text-slate-500">
              Click "Receipt" on any transaction to generate official Form-2 certificate
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-56">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search item, recycler, ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-600"
              />
            </div>

            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="text-xs px-2.5 py-1.5 rounded-xl border border-slate-200 bg-white text-slate-700 focus:outline-none focus:border-emerald-600 font-medium"
            >
              <option value="ALL">All Categories</option>
              <option value="IT">IT Equipment</option>
              <option value="Electronics">Electronics</option>
              <option value="Display">Display</option>
              <option value="Boards">Circuit Boards</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-semibold uppercase text-[10px] tracking-wider border-b border-slate-200">
              <tr>
                <th className="px-4 py-3">Transaction ID</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Item Name</th>
                <th className="px-4 py-3">Recycler Entity</th>
                <th className="px-4 py-3 text-right">Net Weight</th>
                <th className="px-4 py-3 text-right">Amount (₹)</th>
                <th className="px-4 py-3 text-center">Status</th>
                <th className="px-4 py-3 text-center">Digital Receipt</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filteredTransactions.map((tx) => (
                <tr key={tx.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="px-4 py-3.5 font-mono font-bold text-slate-800">
                    {tx.id}
                  </td>
                  <td className="px-4 py-3.5 text-slate-500 whitespace-nowrap">
                    {tx.date}
                  </td>
                  <td className="px-4 py-3.5 font-bold text-slate-900">
                    {tx.item}
                    <span className="block text-[10px] text-slate-400 font-normal">{tx.category}</span>
                  </td>
                  <td className="px-4 py-3.5 text-slate-700">
                    <p className="font-semibold text-xs">{tx.recycler}</p>
                    <p className="text-[10px] text-slate-400">{tx.recyclerLocality}</p>
                  </td>
                  <td className="px-4 py-3.5 text-right font-medium">
                    {tx.weight} kg
                  </td>
                  <td className="px-4 py-3.5 text-right font-extrabold text-emerald-700 text-sm">
                    ₹{tx.finalAmount}
                  </td>
                  <td className="px-4 py-3.5 text-center">
                    <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                      tx.status === 'Completed'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}>
                      {tx.status}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-center">
                    <button
                      onClick={() => setReceiptModalTx(tx)}
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold text-[11px] border border-emerald-200 transition-colors shadow-sm"
                    >
                      <QrCode size={12} />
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
