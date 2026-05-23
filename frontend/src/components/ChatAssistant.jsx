import React, { useState, useEffect } from 'react';

export default function ChatAssistant({ report }) {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: "I've analyzed the market fit for this idea. Ask me anything about competitors, user sentiment, or go-to-market strategy!" }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (report) {
      setMessages([
        { role: 'assistant', content: "I've generated a new market fit report. What would you like to know about it?" }
      ]);
    }
  }, [report]);

  const handleSend = async () => {
    if (!input.trim() || !report) return;

    const userMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('http://127.0.0.1:8000/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: input, report })
      });
      const data = await res.json();
      
      setMessages(prev => [...prev, { role: 'assistant', content: data.answer }]);
    } catch (error) {
      console.error('Chat error:', error);
      setMessages(prev => [...prev, { role: 'assistant', content: 'Sorry, I encountered an error answering your question.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass-panel p-6 border border-cyan-900/30 flex flex-col h-full">
      <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-3">
        <span className="w-3 h-3 rounded-full bg-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.8)]"></span>
        AI Market Advisor
      </h3>
      
      <div className="flex-1 flex flex-col gap-4 overflow-y-auto mb-4 custom-scrollbar pr-2">
        {messages.map((msg, i) => (
          <div key={i} className={`flex animate-slide-in ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`p-4 rounded-2xl max-w-[85%] text-sm leading-relaxed shadow-lg ${
              msg.role === 'user' 
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-br-sm' 
                : 'bg-cyan-900/40 border border-cyan-800/30 text-cyan-50 rounded-bl-sm relative mt-2'
            }`}>
              {msg.role === 'assistant' && (
                <div className="absolute -left-3 -top-3 w-7 h-7 bg-cyan-600 rounded-full flex items-center justify-center border-[3px] border-slate-900 text-[10px] shadow-md z-10">🤖</div>
              )}
              <span className="whitespace-pre-line">{msg.content}</span>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start mt-2">
             <div className="bg-cyan-900/40 p-4 rounded-2xl border border-cyan-800/30 text-cyan-50 flex gap-2 items-center rounded-bl-sm">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce"></span>
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce delay-75"></span>
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce delay-150"></span>
             </div>
          </div>
        )}
      </div>

      <div className="flex gap-2 mt-auto">
        <input 
          type="text" 
          placeholder={report ? "Type your question..." : "Generate report first..."} 
          className="flex-1 bg-slate-900/80 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all placeholder:text-slate-500 disabled:opacity-50"
          disabled={!report || loading}
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSend()}
        />
        <button 
          onClick={handleSend}
          disabled={!report || loading || !input.trim()} 
          className="bg-cyan-600 text-white p-3 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed hover:bg-cyan-500 transition-colors shadow-[0_0_15px_rgba(6,182,212,0.3)] disabled:shadow-none"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.707l-3-3a1 1 0 00-1.414 1.414L10.586 9H7a1 1 0 100 2h3.586l-1.293 1.293a1 1 0 101.414 1.414l3-3a1 1 0 000-1.414z" clipRule="evenodd" />
          </svg>
        </button>
      </div>
    </div>
  );
}
