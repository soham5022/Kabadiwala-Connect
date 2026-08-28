import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Wifi, 
  WifiOff, 
  RefreshCw, 
  Database, 
  CheckCircle2, 
  Clock, 
  HardDrive, 
  ShieldCheck,
  Smartphone
} from 'lucide-react';

export const OfflineSyncCard = () => {
  const { 
    isOffline, 
    setIsOffline, 
    offlineQueue, 
    syncOfflineQueue, 
    showToast 
  } = useApp();

  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-civic space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-3">
          <div className={`p-2.5 rounded-xl ${
            isOffline ? 'bg-amber-100 text-amber-900' : 'bg-emerald-100 text-emerald-900'
          }`}>
            {isOffline ? <WifiOff size={22} /> : <Wifi size={22} />}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-display font-extrabold text-base text-slate-900">
                Low-Connectivity & Ground Offline Sync
              </h3>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                isOffline ? 'bg-amber-100 text-amber-900 border border-amber-300' : 'bg-emerald-100 text-emerald-800'
              }`}>
                {isOffline ? 'Simulating 2G / No Signal' : 'Connected to Central Hub'}
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Designed for kabadiwalas operating in low-network scrapyards and basement sorting clusters
            </p>
          </div>
        </div>

        <button
          onClick={() => {
            setIsOffline(!isOffline);
            showToast(isOffline ? 'Connected back online' : '📶 Offline Ground Mode Activated', 'info');
          }}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
            isOffline
              ? 'bg-slate-900 text-white border-slate-950'
              : 'bg-amber-500 hover:bg-amber-600 text-slate-950 border-amber-600 shadow-sm'
          }`}
        >
          {isOffline ? 'Switch to Online Mode' : 'Simulate Offline Mode'}
        </button>
      </div>

      {/* Status & Local Cache Information */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
        <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-1">
          <div className="flex items-center gap-1.5 text-slate-500 font-semibold text-[10px] uppercase">
            <HardDrive size={13} className="text-emerald-700" />
            <span>Local Offline Cache</span>
          </div>
          <p className="font-bold text-slate-900 text-sm">Active (IndexedDB)</p>
          <p className="text-[10px] text-emerald-700 font-medium">4 Verified Recyclers cached</p>
        </div>

        <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-1">
          <div className="flex items-center gap-1.5 text-slate-500 font-semibold text-[10px] uppercase">
            <Clock size={13} className="text-amber-700" />
            <span>Queue Status</span>
          </div>
          <p className="font-bold text-slate-900 text-sm">
            {offlineQueue.length} Transactions Pending
          </p>
          <p className="text-[10px] text-amber-700 font-medium">
            Stored securely on device
          </p>
        </div>

        <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-1">
          <div className="flex items-center gap-1.5 text-slate-500 font-semibold text-[10px] uppercase">
            <ShieldCheck size={13} className="text-blue-700" />
            <span>Sync Security</span>
          </div>
          <p className="font-bold text-slate-900 text-sm">Cryptographic Hash</p>
          <p className="text-[10px] text-blue-700 font-medium">Tamper-proof time stamp</p>
        </div>
      </div>

      {/* Offline Queue Items List */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="font-bold text-xs text-slate-800 flex items-center gap-1.5">
            <Database size={14} className="text-slate-500" />
            <span>Transactions Waiting in Local Queue ({offlineQueue.length}):</span>
          </h4>

          {offlineQueue.length > 0 && (
            <button
              onClick={syncOfflineQueue}
              className="flex items-center gap-1 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs px-3 py-1.5 rounded-lg shadow-sm transition-colors"
            >
              <RefreshCw size={12} className={isOffline ? '' : 'animate-spin'} />
              <span>Sync All to Server Now</span>
            </button>
          )}
        </div>

        {offlineQueue.length === 0 ? (
          <div className="p-4 rounded-xl bg-emerald-50 text-emerald-800 text-xs text-center border border-emerald-200 font-medium">
            ✓ All local transactions are synced. No items waiting in queue.
          </div>
        ) : (
          <div className="space-y-2">
            {offlineQueue.map((item, idx) => (
              <div 
                key={idx}
                className="bg-slate-50 p-3 rounded-xl border border-slate-200 flex items-center justify-between text-xs"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900">{item.item}</span>
                    <span className="bg-amber-100 text-amber-900 text-[9px] font-bold px-1.5 py-0.2 rounded">
                      Local Queue
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500">
                    Weight: {item.weight} kg • Est: ₹{item.estValue || item.finalAmount} • Saved {item.timestamp || 'Just now'}
                  </p>
                </div>

                <div className="text-right">
                  <span className="text-[10px] text-slate-400 font-mono block">Pending Auto-Sync</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
