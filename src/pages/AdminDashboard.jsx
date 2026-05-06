import React, { useEffect, useState } from 'react';
import { auth } from '../services/firebase';

export const AdminDashboard = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLogs();
  }, []);

  const fetchLogs = async () => {
    try {
      const token = await auth.currentUser?.getIdToken();
      const response = await fetch(`${import.meta.env.VITE_API_URL}/logs`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      setLogs(data);
    } catch (error) {
      console.error('Error fetching logs:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-black">SYSTEM OVERVIEW</h1>
        <p className="text-gray-500">Real-time status of the CreatorVerse ecosystem.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatusCard label="Total Users" value="1,284" change="+12%" />
        <StatusCard label="Active Rooms" value="42" change="Live Now" color="text-green-500" />
        <StatusCard label="Ad Revenue" value="$12,450" change="+5.4%" />
        <StatusCard label="System Load" value="14%" change="Stable" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
          <h3 className="font-bold mb-6 text-lg">System Logs</h3>
          <div className="space-y-4 max-h-[300px] overflow-y-auto custom-scrollbar">
            {logs.length === 0 ? (
              <p className="text-gray-600 text-sm italic">No recent system logs.</p>
            ) : (
              logs.map((log) => (
                <div key={log._id} className="flex items-center justify-between text-sm border-b border-gray-800 pb-3">
                  <div className="flex items-center space-x-3">
                    <div className={`w-2 h-2 rounded-full ${
                      log.actionType === 'USER_CREATED' ? 'bg-green-500' :
                      log.actionType === 'AI_ACTION' ? 'bg-indigo-500' : 'bg-gray-500'
                    }`}></div>
                    <span className="text-gray-300">
                      {log.actionType}: {log.data?.email || log.data?.message || 'System action'}
                    </span>
                  </div>
                  <span className="text-gray-500 text-xs">{new Date(log.timestamp).toLocaleTimeString()}</span>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
          <h3 className="font-bold mb-6 text-lg">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-4">
            <button className="bg-indigo-600/10 hover:bg-indigo-600/20 text-indigo-400 p-4 rounded-xl border border-indigo-500/30 transition text-left">
              <span className="block font-bold">Maintenance Mode</span>
              <span className="text-xs opacity-70">Disable platform access</span>
            </button>
            <button className="bg-red-600/10 hover:bg-red-600/20 text-red-400 p-4 rounded-xl border border-red-500/30 transition text-left">
              <span className="block font-bold">Purge Cache</span>
              <span className="text-xs opacity-70">Clear all system cache</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const StatusCard = ({ label, value, change, color = "text-indigo-500" }) => (
  <div className="bg-gray-900 border border-gray-800 p-6 rounded-2xl">
    <p className="text-gray-500 text-sm font-medium mb-1">{label}</p>
    <div className="flex items-baseline space-x-2">
      <h2 className="text-3xl font-black">{value}</h2>
      <span className={`text-xs font-bold ${color}`}>{change}</span>
    </div>
  </div>
);
