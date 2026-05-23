import React from 'react';

export default function PainPointClusters({ painPoints }) {
  return (
    <div className="glass-panel p-6 border border-rose-900/30">
      <h3 className="text-lg font-bold text-white mb-5 flex items-center gap-3">
        <span className="w-3 h-3 rounded-full bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.8)]"></span>
        Pain Point Clusters
      </h3>
      <ul className="space-y-4">
        {painPoints.map((point, i) => (
          <li key={i} className="bg-slate-800/40 border border-slate-700/50 p-4 rounded-xl text-sm text-slate-300 flex items-start gap-4 hover:bg-slate-800/60 transition-all hover:-translate-y-1">
            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-rose-900/50 text-rose-400 flex items-center justify-center font-bold text-xs">
              {i + 1}
            </span>
            <span className="leading-relaxed">{point}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
