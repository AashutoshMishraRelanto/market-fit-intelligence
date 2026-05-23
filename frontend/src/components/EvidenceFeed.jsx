import React from 'react';

export default function EvidenceFeed({ evidence }) {
  return (
    <div className="glass-panel p-6 border border-amber-900/30 flex flex-col h-full max-h-[400px]">
      <h3 className="text-lg font-bold text-white mb-5 flex items-center gap-3">
        <span className="w-3 h-3 rounded-full bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.8)] animate-pulse"></span>
        Live Evidence Feed
      </h3>
      <div className="space-y-4 overflow-y-auto pr-2 custom-scrollbar flex-1">
        {evidence.map((item, i) => (
          <div key={i} className="bg-slate-800/60 p-4 rounded-xl border border-slate-700/50 relative overflow-hidden group">
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-amber-500/50 group-hover:bg-amber-400 transition-colors"></div>
            <div className="flex justify-between items-start mb-2">
              <div className="text-xs text-amber-400 font-bold uppercase tracking-wider flex items-center gap-1">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"></path></svg>
                {item.source}
              </div>
            </div>
            {item.title && (
              <a href={item.url} target="_blank" rel="noopener noreferrer" className="block text-sm font-semibold text-indigo-300 hover:text-indigo-200 mb-1 transition-colors underline decoration-indigo-500/30 hover:decoration-indigo-400">
                {item.title}
              </a>
            )}
            <p className="text-sm text-slate-300 italic line-clamp-3">"{item.snippet}"</p>
          </div>
        ))}
      </div>
    </div>
  );
}
