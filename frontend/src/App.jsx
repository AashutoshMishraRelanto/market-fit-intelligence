import React, { useState } from 'react';
import Dashboard from './components/Dashboard';
import Auth from './components/Auth';

function App() {
  const [user, setUser] = useState(null);

  const handleLogin = (username, token) => {
    setUser({ username, token });
  };

  const handleLogout = () => {
    setUser(null);
  };

  if (!user) {
    return <Auth onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col font-sans">
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-md px-6 py-4 flex justify-between items-center z-50 shadow-md">
        <div className="text-white font-bold tracking-tight text-lg flex items-center gap-2">
          <div className="w-6 h-6 rounded bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center shadow-lg">
             <div className="w-2 h-2 rounded-full bg-white"></div>
          </div>
          Market Fit Intelligence
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-slate-400">Logged in as <span className="text-cyan-400 font-semibold">{user.username}</span></span>
          <button 
            onClick={handleLogout}
            className="text-xs font-semibold bg-slate-800/80 hover:bg-slate-700 text-slate-300 py-2 px-4 rounded-xl transition-all border border-slate-700 hover:border-slate-600 shadow-sm"
          >
            Log Out
          </button>
        </div>
      </header>
      
      <div className="flex-1 overflow-auto mt-6">
         <Dashboard />
      </div>
    </div>
  );
}

export default App;
