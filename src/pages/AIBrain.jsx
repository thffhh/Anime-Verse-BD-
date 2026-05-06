import React, { useState } from 'react';
import { Send, Sparkles, Terminal, Code, Cpu, Brain } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { auth } from '../services/firebase';

export const AIBrain = () => {
  const { user, isAdmin } = useAuth();
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [logs, setLogs] = useState([
    { type: 'system', content: 'AI Brain Initialized. Awaiting instructions...', timestamp: new Date().toLocaleTimeString() },
  ]);

  const handleExecute = async (e) => {
    e.preventDefault();
    if (!input || loading) return;

    const userMessage = input;
    setInput('');
    setLoading(true);

    setLogs(prev => [...prev, { type: 'user', content: userMessage, timestamp: new Date().toLocaleTimeString() }]);

    try {
      const token = await auth.currentUser?.getIdToken();
      const response = await fetch(`${import.meta.env.VITE_API_URL}/ai/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          message: userMessage
        })
      });
      const data = await response.json();
      setLogs(prev => [...prev, { type: 'ai', content: data.response || data.error, timestamp: new Date().toLocaleTimeString() }]);
    } catch (error) {
      setLogs(prev => [...prev, { type: 'ai', content: 'Error: Could not connect to AI Brain.', timestamp: new Date().toLocaleTimeString() }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-full flex flex-col space-y-6">
      <header>
        <div className="flex items-center space-x-2 text-indigo-500 mb-1">
          <Brain size={24} />
          <h1 className="text-3xl font-black uppercase tracking-tight">AI System Brain</h1>
        </div>
        <p className="text-gray-500 text-sm">Advanced autonomous system management and code generation.</p>
      </header>

      <div className="flex-1 bg-black border border-gray-800 rounded-2xl flex flex-col overflow-hidden font-mono shadow-2xl">
        <div className="bg-gray-900 border-b border-gray-800 p-3 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="flex space-x-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50"></div>
            </div>
            <span className="text-xs text-gray-500 ml-4 flex items-center space-x-1">
              <Terminal size={12} />
              <span>system_core_v4.0.2</span>
            </span>
          </div>
          <Sparkles size={16} className="text-indigo-500" />
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
          {logs.map((log, i) => (
            <div key={i} className={`flex space-x-3 ${log.type === 'user' ? 'opacity-80' : ''}`}>
              <span className="text-gray-600 shrink-0">[{log.timestamp}]</span>
              <span className={
                log.type === 'ai' ? 'text-indigo-400 font-bold' :
                log.type === 'system' ? 'text-green-500' : 'text-gray-300'
              }>
                {log.type === 'ai' && 'AI > '}
                {log.type === 'system' && 'SYS > '}
                {log.type === 'user' && 'USR > '}
                {log.content}
              </span>
            </div>
          ))}
        </div>

        <form onSubmit={handleExecute} className="p-4 bg-gray-900 border-t border-gray-800">
          <div className="relative">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Enter system instruction (e.g., 'Add auto moderation system')"
              className="w-full bg-black border border-gray-700 rounded-xl pl-4 pr-12 py-4 text-indigo-400 focus:ring-1 focus:ring-indigo-500 outline-none placeholder:text-gray-700"
            />
            <button
              type="submit"
              className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition"
            >
              <Send size={20} />
            </button>
          </div>
        </form>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <CapabilityCard icon={<Code size={18}/>} title="Generate Code" desc="UI components & APIs" />
        <CapabilityCard icon={<Cpu size={18}/>} title="System Fix" desc="Auto-repair bugs" />
        <CapabilityCard icon={<Sparkles size={18}/>} title="Optimization" desc="Performance tuning" />
      </div>
    </div>
  );
};

const CapabilityCard = ({ icon, title, desc }) => (
  <div className="bg-gray-900 border border-gray-800 p-4 rounded-xl flex items-center space-x-3">
    <div className="p-2 bg-indigo-500/10 text-indigo-500 rounded-lg">{icon}</div>
    <div>
      <h4 className="text-xs font-bold uppercase tracking-wider">{title}</h4>
      <p className="text-[10px] text-gray-500">{desc}</p>
    </div>
  </div>
);
