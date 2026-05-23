import React from 'react';

export default function PricingPanel({ pricing }) {
  return (
    <div className="glass-panel p-6 bg-gradient-to-r from-slate-900/80 to-slate-800/80 border border-emerald-900/30">
      <h3 className="text-lg font-bold text-white mb-5 flex items-center gap-3">
        <span className="w-3 h-3 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.8)]"></span>
        Pricing Intelligence
      </h3>
      <div className="grid grid-cols-2 gap-6">
        <div className="bg-slate-800/60 p-5 rounded-2xl border border-slate-700/50 text-center shadow-inner">
          <p className="text-xs text-slate-400 uppercase font-semibold mb-2">Avg Market Price</p>
          <p className="text-3xl font-extrabold text-white tracking-tight">{pricing.average_market_price}</p>
        </div>
        <div className="bg-gradient-to-br from-emerald-900/40 to-emerald-900/10 p-5 rounded-2xl border border-emerald-500/30 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-16 h-16 bg-emerald-500/10 rounded-full blur-xl"></div>
          <p className="text-xs text-emerald-400 uppercase font-semibold mb-2">Recommended</p>
          <p className="text-2xl font-bold text-emerald-300 tracking-tight">{pricing.recommended_strategy}</p>
        </div>
      </div>
    </div>
  );
}
