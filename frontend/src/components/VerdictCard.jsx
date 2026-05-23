import React from 'react';

export default function VerdictCard({ verdict, score }) {
  return (
    <div className="glass-panel p-8 bg-gradient-to-br from-indigo-900/30 via-slate-900/50 to-slate-900/80 border-l-4 border-l-indigo-500 relative overflow-hidden">
      <div className="absolute -right-10 -top-10 w-32 h-32 bg-indigo-500/20 rounded-full blur-2xl"></div>
      <div className="flex justify-between items-center relative z-10">
        <div>
          <h2 className="text-sm font-semibold text-slate-400 mb-2 uppercase tracking-wider">AI Verdict</h2>
          <p className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-500">
            {verdict}
          </p>
        </div>
        <div className="text-center">
          <div className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-b from-indigo-300 to-indigo-600 drop-shadow-lg">
            {score}
          </div>
          <div className="text-xs text-indigo-400/80 uppercase tracking-widest mt-2 font-bold">Opportunity Score</div>
        </div>
      </div>
    </div>
  );
}
