import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  LayoutDashboard, Users, Tv, MessageSquare, ShoppingBag,
  Megaphone, Folder, Brain, Code, Settings, AlertCircle,
  LogOut, ChevronLeft, ChevronRight, Menu, X, Shield
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export const AdminLayout = ({ children }) => {
  const { logout, user } = useAuth();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const menuItems = [
    { name: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/admin' },
    { name: 'Users Control', icon: <Users size={20} />, path: '/admin/users' },
    { name: 'Studios Control', icon: <Tv size={20} />, path: '/admin/studios' },
    { name: 'Live Rooms', icon: <AlertCircle size={20} />, path: '/admin/live' },
    { name: 'Posts Control', icon: <MessageSquare size={20} />, path: '/admin/posts' },
    { name: 'Marketplace', icon: <ShoppingBag size={20} />, path: '/admin/marketplace' },
    { name: 'Ads System', icon: <Megaphone size={20} />, path: '/admin/ads' },
    { name: 'File Manager', icon: <Folder size={20} />, path: '/admin/files' },
    { name: 'AI Brain', icon: <Brain size={20} />, path: '/admin/ai' },
    { name: 'Code Registry', icon: <Code size={20} />, path: '/admin/code' },
    { name: 'Reports', icon: <AlertCircle size={20} />, path: '/admin/reports' },
    { name: 'Settings', icon: <Settings size={20} />, path: '/admin/settings' },
  ];

  return (
    <div className="flex h-screen bg-gray-950 text-gray-200 overflow-hidden">
      {/* Sidebar - Desktop */}
      <aside
        className={`${collapsed ? 'w-20' : 'w-64'} hidden md:flex flex-col bg-gray-900 border-r border-gray-800 transition-all duration-300 ease-in-out`}
      >
        <div className="p-6 flex items-center justify-between">
          {!collapsed && <span className="text-xl font-black text-indigo-500 tracking-tighter">CREATORVERSE OS</span>}
          <button onClick={() => setCollapsed(!collapsed)} className="p-1 hover:bg-gray-800 rounded">
            {collapsed ? <ChevronRight size={20}/> : <ChevronLeft size={20}/>}
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-4 space-y-1 py-4 custom-scrollbar">
          {menuItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center space-x-3 p-3 rounded-lg transition-colors ${
                location.pathname === item.path
                  ? 'bg-indigo-600 text-white'
                  : 'hover:bg-gray-800 text-gray-400'
              }`}
            >
              {item.icon}
              {!collapsed && <span className="font-medium">{item.name}</span>}
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-800">
          <button
            onClick={logout}
            className="flex items-center space-x-3 p-3 w-full text-red-400 hover:bg-red-500/10 rounded-lg transition"
          >
            <LogOut size={20} />
            {!collapsed && <span className="font-medium">Exit OS</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="h-16 flex items-center justify-between px-8 bg-gray-900 border-b border-gray-800 z-10">
          <div className="flex items-center md:hidden">
            <button onClick={() => setMobileOpen(true)} className="p-2 text-gray-400">
              <Menu />
            </button>
          </div>
          <div className="flex items-center space-x-4 ml-auto">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold">{user?.email}</p>
              <p className="text-xs text-indigo-500">System Administrator</p>
            </div>
            <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold">
              A
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-8 bg-gray-950">
          {children}
        </main>
      </div>

      {/* Mobile Overlay Sidebar would go here */}
    </div>
  );
};
