import React from 'react';

export default function CompetitorMatrix({ competitors }) {
  return (
    <div className="glass-panel p-6 border border-slate-700/50">
      <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-3">
        <span className="w-3 h-3 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.8)]"></span>
        Competitor Matrix
      </h3>
      <div className="overflow-x-auto rounded-xl border border-slate-700/30">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="text-xs text-slate-400 uppercase bg-slate-800/80 border-b border-slate-700/50">
            <tr>
              <th className="px-6 py-4 font-semibold">Competitor</th>
              <th className="px-6 py-4 font-semibold">Key Strength</th>
              <th className="px-6 py-4 font-semibold">Vulnerability</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-700/30">
            {competitors.map((comp, i) => (
              <tr key={i} className="hover:bg-slate-800/40 transition-colors bg-slate-900/20">
                <td className="px-6 py-4 font-bold text-white">{comp.name}</td>
                <td className="px-6 py-4">
                  <div className="text-emerald-400 flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                    {comp.strength}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-rose-400 flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
                    {comp.weakness}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
