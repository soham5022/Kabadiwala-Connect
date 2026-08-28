import React from 'react';
import { Recycle, ShieldCheck, Heart, Phone, HelpCircle, ExternalLink } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Footer = () => {
  const { lang } = useApp();

  return (
    <footer className="bg-slate-900 text-slate-400 text-xs border-t border-slate-800 mt-16 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Col 1: About */}
          <div className="space-y-3 md:col-span-1">
            <div className="flex items-center gap-2 text-white font-display font-bold text-base">
              <div className="w-7 h-7 rounded-lg bg-emerald-600 flex items-center justify-center text-white">
                <Recycle size={16} />
              </div>
              <span>Kabadiwala Connect</span>
            </div>
            <p className="text-slate-400 text-[11px] leading-relaxed">
              Bridging informal e-waste collectors (Kabadiwalas) with state-authorized recyclers through AI computer vision, transparent valuation, and digital handover compliance.
            </p>
            <div className="flex items-center gap-2 pt-1 text-[11px] text-emerald-400">
              <ShieldCheck size={14} />
              <span>Smart India Hackathon • PS 26229</span>
            </div>
          </div>

          {/* Col 2: Collector Helplines & Centers */}
          <div className="space-y-2.5">
            <h4 className="text-slate-200 font-bold text-xs uppercase tracking-wider">
              {lang === 'hi' ? 'कबाड़ी मित्र हेल्पलाइन' : 'Collector Support'}
            </h4>
            <ul className="space-y-2 text-[11px]">
              <li className="flex items-center gap-1.5 text-slate-300">
                <Phone size={12} className="text-emerald-400" />
                <span>Toll-Free Helpline: <strong>1800-11-2290</strong></span>
              </li>
              <li>WhatsApp Bot: <span className="text-slate-300 font-mono">+91 94002 88290</span></li>
              <li>Dharavi Material Drop Hub (Ward G/N)</li>
              <li>Kurla Industrial Yard (Gate 4)</li>
              <li>Thane Wagle Scrap Cluster</li>
            </ul>
          </div>

          {/* Col 3: Statutory & Standards */}
          <div className="space-y-2.5">
            <h4 className="text-slate-200 font-bold text-xs uppercase tracking-wider">
              Regulatory Standards
            </h4>
            <ul className="space-y-1.5 text-[11px]">
              <li className="hover:text-emerald-400 cursor-pointer">E-Waste (Management) Rules 2022</li>
              <li className="hover:text-emerald-400 cursor-pointer">Extended Producer Responsibility (EPR)</li>
              <li className="hover:text-emerald-400 cursor-pointer">Central Pollution Control Board (CPCB)</li>
              <li className="hover:text-emerald-400 cursor-pointer">State Pollution Control Board (SPCB)</li>
              <li className="hover:text-emerald-400 cursor-pointer">Hazardous Waste Handling Guidelines</li>
            </ul>
          </div>

          {/* Col 4: Prototype Disclaimer */}
          <div className="space-y-2.5 bg-slate-800/60 p-4 rounded-xl border border-slate-800">
            <h4 className="text-amber-400 font-bold text-xs flex items-center gap-1">
              <HelpCircle size={13} />
              <span>SIH Hackathon Prototype</span>
            </h4>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Designed as a realistic demonstration prototype for Smart India Hackathon. Indicative scrap rates represent current Mumbai / Maharashtra wholesale electronics recycling market.
            </p>
            <p className="text-[10px] text-slate-500 font-mono">
              Version 1.0.4 • Built with React & Vite
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-500">
          <p>© 2026 Kabadiwala Connect. Developed for Smart India Hackathon 2026.</p>
          <div className="flex items-center gap-4">
            <span className="hover:text-slate-400">Privacy Policy</span>
            <span>•</span>
            <span className="hover:text-slate-400">EPR Terms</span>
            <span>•</span>
            <span className="hover:text-slate-400">Fair Value Standards</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
