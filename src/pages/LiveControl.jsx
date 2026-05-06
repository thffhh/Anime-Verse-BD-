import React, { useEffect, useState } from 'react';
import { Radio, Users, MicOff, VideoOff, ShieldAlert, Power } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const LiveControl = () => {
  const { isAdmin } = useAuth();
  const [sessions, setSessions] = useState([
    { id: 'RM-402', host: 'user_99', viewers: 12, status: 'live' },
    { id: 'RM-105', host: 'creator_x', viewers: 85, status: 'live' },
  ]);

  const handleControl = (action, sessionId) => {
    alert(`Admin Action: ${action} on Session ${sessionId}`);
    // In a real system, this would send a socket event or call a WebRTC control API
    if (action === 'Kill') {
      setSessions(sessions.filter(s => s.id !== sessionId));
    }
  };

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-black uppercase tracking-tight">Live System Control</h1>
          <p className="text-gray-500">Real-time WebRTC session management and monitoring.</p>
        </div>
        <div className="flex items-center space-x-2 bg-red-500/10 border border-red-500/20 px-4 py-2 rounded-xl">
           <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
           <span className="text-red-500 text-xs font-bold uppercase tracking-widest">Live Monitoring Active</span>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-xl font-bold flex items-center space-x-2">
            <Radio size={20} className="text-indigo-500" />
            <span>Active Sessions</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {sessions.map(session => (
              <div key={session.id} className="bg-gray-900 border border-gray-800 rounded-2xl p-5 hover:border-indigo-500/30 transition-all group">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Session ID</span>
                    <h3 className="text-lg font-bold">{session.id}</h3>
                  </div>
                  <div className="flex items-center space-x-2 bg-indigo-500/10 px-2 py-1 rounded text-indigo-400">
                    <Users size={14} />
                    <span className="text-xs font-bold">{session.viewers}</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Host</span>
                    <span className="font-mono text-indigo-400">{session.host}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Stability</span>
                    <span className="text-green-500 font-bold">99.2%</span>
                  </div>
                </div>

                {isAdmin && (
                  <div className="mt-6 pt-4 border-t border-gray-800 flex space-x-2">
                    <button
                      onClick={() => handleControl('Mute', session.id)}
                      title="Mute Host" className="flex-1 bg-gray-800 hover:bg-red-500/20 hover:text-red-500 p-2 rounded-lg transition-all flex justify-center"
                    >
                      <MicOff size={16} />
                    </button>
                    <button
                      onClick={() => handleControl('Stop Video', session.id)}
                      title="Stop Video" className="flex-1 bg-gray-800 hover:bg-red-500/20 hover:text-red-500 p-2 rounded-lg transition-all flex justify-center"
                    >
                      <VideoOff size={16} />
                    </button>
                    <button
                      onClick={() => handleControl('Kill', session.id)}
                      title="Kill Session" className="flex-1 bg-red-600 hover:bg-red-700 text-white p-2 rounded-lg transition-all flex justify-center"
                    >
                      <Power size={16} />
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="text-xl font-bold flex items-center space-x-2">
            <ShieldAlert size={20} className="text-indigo-500" />
            <span>Global Controls</span>
          </h2>

          <div className="bg-gray-900 border border-gray-800 rounded-3xl p-6 space-y-6">
            <div className="space-y-4">
              <label className="block">
                <span className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 block">System Wide Broadcast</span>
                <textarea
                  className="w-full bg-black border border-gray-800 rounded-xl p-3 text-sm text-indigo-400 focus:border-indigo-500 outline-none h-24 resize-none"
                  placeholder="Send a message to all active sessions..."
                ></textarea>
              </label>
              <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl transition shadow-lg shadow-indigo-500/20 uppercase tracking-widest text-xs">
                Broadcast Alert
              </button>
            </div>

            <div className="pt-6 border-t border-gray-800 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-300">Allow New Sessions</span>
                <div className="w-10 h-5 bg-indigo-600 rounded-full relative cursor-pointer">
                  <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full"></div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-300">Public Access</span>
                <div className="w-10 h-5 bg-gray-700 rounded-full relative cursor-pointer">
                  <div className="absolute left-1 top-1 w-3 h-3 bg-white rounded-full"></div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-indigo-600/10 border border-indigo-500/20 rounded-2xl p-4">
            <h4 className="text-xs font-black text-indigo-400 uppercase mb-2">WebRTC Server Status</h4>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-xs font-mono text-gray-400">connected: webrtc-server-rp27.onrender.com</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
