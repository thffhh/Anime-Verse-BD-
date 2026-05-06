import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Loader2 } from 'lucide-react';

export const LoadingScreen = () => (
  <div className="min-h-screen bg-gray-950 flex flex-col items-center justify-center space-y-4">
    <Loader2 className="w-12 h-12 text-indigo-500 animate-spin" />
    <p className="text-gray-500 font-mono text-sm animate-pulse">INITIALIZING SYSTEM CORE...</p>
  </div>
);
