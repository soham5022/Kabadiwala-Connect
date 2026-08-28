import React from 'react';
import { useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { DemoBanner } from './components/DemoBanner';
import { ReceiptModal } from './components/common/ReceiptModal';
import { LandingPage } from './components/landing/LandingPage';
import { CollectorDashboard } from './components/collector/CollectorDashboard';
import { AiIdentifyStudio } from './components/collector/AiIdentifyStudio';
import { ValueEstimation } from './components/collector/ValueEstimation';
import { RecyclerMatching } from './components/collector/RecyclerMatching';
import { HandoverStatus } from './components/collector/HandoverStatus';
import { EarningsHistory } from './components/collector/EarningsHistory';
import { OfflineSyncCard } from './components/collector/OfflineSyncCard';
import { RecyclerDashboard } from './components/recycler/RecyclerDashboard';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { 
  LayoutDashboard, 
  Camera, 
  Building2, 
  QrCode, 
  TrendingUp, 
  WifiOff, 
  CheckCircle2, 
  AlertCircle, 
  Info,
  Scale
} from 'lucide-react';

export function App() {
  const { 
    currentRole, 
    setCurrentRole, 
    activeTab, 
    setActiveTab, 
    isOffline, 
    offlineQueue, 
    toast, 
    lang 
  } = useApp();

  const collectorNavItems = [
    { id: 'dashboard', label: lang === 'hi' ? 'डैशबोर्ड' : 'Dashboard', icon: LayoutDashboard },
    { id: 'identify', label: lang === 'hi' ? 'ई-कचरा पहचानें' : 'Identify E-Waste', icon: Camera, highlight: true },
    { id: 'estimate', label: lang === 'hi' ? 'मूल्य अनुमान' : 'Scrap Valuation', icon: Scale },
    { id: 'offers', label: lang === 'hi' ? 'रिसाइकिलर बोलियां' : 'Recycler Offers', icon: Building2 },
    { id: 'handover', label: lang === 'hi' ? 'हैंडओवर स्थिति' : 'Handover & QR', icon: QrCode },
    { id: 'earnings', label: lang === 'hi' ? 'कमाई पासबुक' : 'Earnings Ledger', icon: TrendingUp },
    { id: 'offline', label: lang === 'hi' ? 'ऑफ़लाइन सिंक' : 'Offline Queue', icon: WifiOff, badge: offlineQueue.length > 0 ? offlineQueue.length : null },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800 selection:bg-emerald-100 selection:text-emerald-900">
      {/* SIH Presentation Quick Walkthrough Banner */}
      <DemoBanner />

      {/* Top Main Navigation */}
      <Navbar />

      {/* Main App Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* If in Landing Mode */}
        {currentRole === 'landing' && <LandingPage />}

        {/* If in Collector Role */}
        {currentRole === 'collector' && (
          <div className="space-y-6">
            {/* Collector Secondary Nav Pills */}
            <div className="bg-white p-1.5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              {collectorNavItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;

                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`shrink-0 flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                      isActive
                        ? 'bg-emerald-700 text-white shadow-sm shadow-emerald-700/20'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    <Icon size={14} className={isActive ? 'text-emerald-200' : 'text-slate-400'} />
                    <span>{item.label}</span>
                    {item.badge && (
                      <span className="bg-amber-400 text-slate-950 text-[10px] font-extrabold px-1.5 py-0.2 rounded-full">
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Collector Tab Content */}
            {activeTab === 'dashboard' && <CollectorDashboard />}
            {activeTab === 'identify' && <AiIdentifyStudio />}
            {activeTab === 'estimate' && <ValueEstimation />}
            {activeTab === 'offers' && <RecyclerMatching />}
            {activeTab === 'handover' && <HandoverStatus />}
            {activeTab === 'earnings' && <EarningsHistory />}
            {activeTab === 'offline' && <OfflineSyncCard />}
          </div>
        )}

        {/* If in Recycler Role */}
        {currentRole === 'recycler' && <RecyclerDashboard />}

        {/* If in Admin Role */}
        {currentRole === 'admin' && <AdminDashboard />}
      </main>

      {/* Global Printable / Scannable Digital Handover Modal */}
      <ReceiptModal />

      {/* Toast Notification Container */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 animate-in fade-in slide-in-from-bottom-5 duration-200">
          <div className={`px-4 py-2.5 rounded-2xl shadow-xl border text-xs font-bold flex items-center gap-2 ${
            toast.type === 'success'
              ? 'bg-emerald-900 text-white border-emerald-700'
              : toast.type === 'warning'
              ? 'bg-amber-900 text-white border-amber-700'
              : 'bg-slate-900 text-white border-slate-700'
          }`}>
            {toast.type === 'success' && <CheckCircle2 size={16} className="text-emerald-400" />}
            {toast.type === 'warning' && <AlertCircle size={16} className="text-amber-400" />}
            {toast.type === 'info' && <Info size={16} className="text-blue-400" />}
            <span>{toast.message}</span>
          </div>
        </div>
      )}

      {/* Civic-Tech Footer */}
      <Footer />
    </div>
  );
}

export default App;
