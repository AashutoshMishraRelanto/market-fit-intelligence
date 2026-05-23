import React from 'react';

export default function FeatureGapTable({ featureGaps }) {
  return (
    <div className="glass-panel p-6 border border-purple-900/30">
      <h3 className="text-lg font-bold text-white mb-5 flex items-center gap-3">
        <span className="w-3 h-3 rounded-full bg-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.8)]"></span>
        Feature Gaps Discovered
      </h3>
      <div className="flex flex-wrap gap-3">
        {featureGaps.map((gap, i) => (
          <span key={i} className="px-4 py-2 bg-gradient-to-r from-purple-900/40 to-fuchsia-900/40 text-purple-200 border border-purple-700/50 rounded-lg text-sm font-semibold shadow-inner flex items-center gap-2">
            <svg className="w-4 h-4 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
            {gap}
          </span>
        ))}
      </div>
    </div>
  );
}
