import React from 'react';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, Users, MessageSquare, LogOut, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';

export const DashboardPage = () => {
  const { user, logout, isAdmin } = useAuth();

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <nav className="bg-gray-800 border-b border-gray-700 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <LayoutDashboard className="text-indigo-500" />
          <span className="text-xl font-bold">CreatorVerse</span>
        </div>
        <div className="flex items-center space-x-6">
          {isAdmin && (
            <Link to="/admin" className="flex items-center space-x-2 text-indigo-400 hover:text-indigo-300">
              <Shield size={18} />
              <span>Admin Panel</span>
            </Link>
          )}
          <button onClick={logout} className="flex items-center space-x-2 text-gray-400 hover:text-white">
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </nav>

      <main className="p-8 max-w-7xl mx-auto">
        <header className="mb-10">
          <h1 className="text-4xl font-bold mb-2">Welcome back!</h1>
          <p className="text-gray-400">Logged in as {user?.email}</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard title="My Studios" value="3" icon={<Users className="text-blue-500" />} />
          <StatCard title="Messages" value="12" icon={<MessageSquare className="text-green-500" />} />
          <StatCard title="Account Level" value="Creator" icon={<Shield className="text-purple-500" />} />
        </div>

        <section className="mt-12 bg-gray-800 rounded-2xl p-8 border border-gray-700">
          <h2 className="text-2xl font-bold mb-4">Activity Overview</h2>
          <div className="h-48 flex items-center justify-center border-2 border-dashed border-gray-700 rounded-xl">
            <p className="text-gray-500">Your recent activity will appear here.</p>
          </div>
        </section>
      </main>
    </div>
  );
};

const StatCard = ({ title, value, icon }) => (
  <div className="bg-gray-800 p-6 rounded-2xl border border-gray-700 hover:border-indigo-500/50 transition">
    <div className="flex justify-between items-start mb-4">
      <div className="p-3 bg-gray-900 rounded-xl">{icon}</div>
      <span className="text-3xl font-bold">{value}</span>
    </div>
    <h3 className="text-gray-400 font-medium">{title}</h3>
  </div>
);
