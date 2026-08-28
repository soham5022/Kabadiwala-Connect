import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  Recycle, 
  Wifi, 
  WifiOff, 
  UserCheck, 
  Building2, 
  ShieldCheck, 
  Globe, 
  RefreshCw,
  Home,
  FileText
} from 'lucide-react';

export const Navbar = () => {
  const { 
    currentRole, 
    setCurrentRole, 
    activeTab, 
    setActiveTab, 
    lang, 
    setLang, 
    isOffline, 
    setIsOffline, 
    offlineQueue, 
    syncOfflineQueue,
    userProfile 
  } = useApp();

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
      {/* Top Civic Notice Bar */}
      <div className="bg-emerald-800 text-white text-xs px-4 py-1.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="bg-emerald-700 text-emerald-100 px-1.5 py-0.5 rounded text-[10px] font-semibold tracking-wider uppercase">
            Govt. of India • SIH 26229
          </span>
          <span className="hidden sm:inline text-emerald-200">
            CPCB / SPCB EPR Compliant E-Waste Informal Collector Bridge
          </span>
        </div>

        <div className="flex items-center gap-4 text-[11px]">
          {/* Low Connectivity Toggle */}
          <button
            onClick={() => setIsOffline(!isOffline)}
            className={`flex items-center gap-1.5 px-2 py-0.5 rounded-full transition-all font-medium ${
              isOffline 
                ? 'bg-amber-500 text-slate-950 ring-2 ring-amber-300 animate-pulse' 
                : 'bg-emerald-900/80 text-emerald-100 hover:bg-emerald-700'
            }`}
            title="Toggle Low Connectivity Mode (Simulates Ground Work in Low Signal Areas)"
          >
            {isOffline ? <WifiOff size={13} /> : <Wifi size={13} />}
            <span>{isOffline ? 'Offline Mode Active' : 'Online (4G/5G)'}</span>
            {offlineQueue.length > 0 && (
              <span className="bg-amber-950 text-amber-200 text-[10px] px-1.5 py-0.2 rounded-full font-bold">
                {offlineQueue.length} queued
              </span>
            )}
          </button>

          {/* Offline Sync Button */}
          {offlineQueue.length > 0 && (
            <button
              onClick={syncOfflineQueue}
              className="flex items-center gap-1 bg-amber-400 hover:bg-amber-300 text-slate-900 px-2 py-0.5 rounded font-bold transition-colors"
              title="Sync offline records to server"
            >
              <RefreshCw size={11} className={isOffline ? '' : 'animate-spin'} />
              <span>Sync Now ({offlineQueue.length})</span>
            </button>
          )}

          {/* Language Toggle */}
          <button
            onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
            className="flex items-center gap-1 hover:text-emerald-200 text-emerald-100 font-medium px-1.5 py-0.5 rounded bg-emerald-900/50"
          >
            <Globe size={12} />
            <span>{lang === 'en' ? 'हिंदी' : 'English'}</span>
          </button>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Brand */}
          <div className="flex items-center gap-3">
            <button 
              onClick={() => {
                setCurrentRole('landing');
                setActiveTab('landing');
              }}
              className="flex items-center gap-2.5 text-left group"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-600 to-emerald-800 flex items-center justify-center text-white shadow-md shadow-emerald-700/20 group-hover:scale-105 transition-transform">
                <Recycle size={22} className="animate-spin-slow" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-display font-extrabold text-lg text-emerald-900 tracking-tight">
                    Kabadiwala<span className="text-emerald-600">Connect</span>
                  </span>
                  <span className="text-[10px] bg-emerald-100 text-emerald-800 font-semibold px-1.5 py-0.2 rounded">
                    SIH 2026
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 font-medium hidden sm:block">
                  {lang === 'hi' ? 'ई-कचरा पहचान व अधिकृत पुनर्चक्रण मंच' : 'Responsible E-Waste Identification & Recycler Match'}
                </p>
              </div>
            </button>
          </div>

          {/* Role Switcher Pill Bar (Crucial for SIH Demo Presentation) */}
          <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200 shadow-inner">
            <button
              onClick={() => {
                setCurrentRole('collector');
                if (currentRole !== 'collector') setActiveTab('dashboard');
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                currentRole === 'collector'
                  ? 'bg-white text-emerald-800 shadow-sm border border-emerald-200'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <UserCheck size={14} className={currentRole === 'collector' ? 'text-emerald-600' : 'text-slate-400'} />
              <span>{lang === 'hi' ? 'कबाड़ी मित्र' : 'Collector'}</span>
              <span className="hidden md:inline text-[10px] text-emerald-600 bg-emerald-50 px-1 rounded">Ramesh</span>
            </button>

            <button
              onClick={() => {
                setCurrentRole('recycler');
                if (currentRole !== 'recycler') setActiveTab('dashboard');
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                currentRole === 'recycler'
                  ? 'bg-white text-emerald-800 shadow-sm border border-emerald-200'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Building2 size={14} className={currentRole === 'recycler' ? 'text-emerald-600' : 'text-slate-400'} />
              <span>{lang === 'hi' ? 'अधिकृत रिसाइकिलर' : 'Recycler Portal'}</span>
              <span className="hidden md:inline text-[10px] text-trust-600 bg-trust-50 px-1 rounded">GreenCycle</span>
            </button>

            <button
              onClick={() => {
                setCurrentRole('admin');
                if (currentRole !== 'admin') setActiveTab('dashboard');
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                currentRole === 'admin'
                  ? 'bg-white text-emerald-800 shadow-sm border border-emerald-200'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <ShieldCheck size={14} className={currentRole === 'admin' ? 'text-emerald-600' : 'text-slate-400'} />
              <span>{lang === 'hi' ? 'सरकारी डैशबोर्ड' : 'Govt / CPCB'}</span>
              <span className="hidden md:inline text-[10px] text-purple-600 bg-purple-50 px-1 rounded">Audit</span>
            </button>
          </div>

          {/* Quick Landing / User Badge */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setCurrentRole('landing');
                setActiveTab('landing');
              }}
              className="text-slate-500 hover:text-slate-800 p-2 rounded-lg hover:bg-slate-100 text-xs font-medium flex items-center gap-1"
              title="Return to Public Landing Page"
            >
              <Home size={16} />
              <span className="hidden lg:inline">Home</span>
            </button>
            
            <div className="hidden sm:flex items-center gap-2 pl-2 border-l border-slate-200">
              <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-xs border border-emerald-200">
                RK
              </div>
              <div className="text-left leading-tight hidden lg:block">
                <p className="text-xs font-bold text-slate-800">{userProfile.name}</p>
                <p className="text-[10px] text-slate-500">{userProfile.locality}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
