import React, { useState } from 'react';

export default function IdeaInput({ onAnalyze, loading }) {
  const [idea, setIdea] = useState('AI tool for students to summarize lectures');

  return (
    <div className="glass-panel p-8 animate-fade-in-down border border-slate-700/50 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500"></div>
      <label className="block text-sm font-semibold text-slate-300 mb-3 uppercase tracking-wider">
        Enter your startup/product idea
      </label>
      <div className="flex flex-col sm:flex-row gap-4">
        <input 
          type="text" 
          className="flex-1 bg-slate-900/80 border border-slate-700 rounded-xl px-5 py-4 text-white text-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all placeholder:text-slate-500 shadow-inner"
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
          placeholder="e.g. AI tool for students..."
        />
        <button 
          onClick={() => onAnalyze(idea)}
          disabled={loading}
          className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold py-4 px-8 rounded-xl shadow-[0_0_20px_rgba(79,70,229,0.4)] transition-all disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 active:scale-95"
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Analyzing...
            </span>
          ) : 'Generate Report'}
        </button>
      </div>
    </div>
  );
}
