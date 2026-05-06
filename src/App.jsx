import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ProtectedRoute, AdminRoute, PublicRoute } from './components/AuthGuard';
import { LoginPage } from './pages/LoginPage';
import { DashboardPage } from './pages/DashboardPage';
import { AdminLayout } from './layouts/AdminLayout';
import { AdminDashboard } from './pages/AdminDashboard';
import { UsersControl } from './pages/UsersControl';
import { AIBrain } from './pages/AIBrain';
import { AdsSystem } from './pages/AdsSystem';
import { FileManager } from './pages/FileManager';
import { Marketplace } from './pages/Marketplace';
import { LiveControl } from './pages/LiveControl';

const Placeholder = ({ title }) => (
  <div className="flex flex-col items-center justify-center h-full space-y-4">
    <h1 className="text-4xl font-black opacity-20 uppercase tracking-widest">{title}</h1>
    <p className="text-gray-500 text-sm">This module is part of the system core and is currently being initialized.</p>
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route element={<PublicRoute />}>
            <Route path="/login" element={<LoginPage />} />
          </Route>

          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<DashboardPage />} />
          </Route>

          <Route path="/admin" element={<AdminRoute />}>
            <Route element={<AdminLayout><AdminDashboard /></AdminLayout>} index />
            <Route path="users" element={<AdminLayout><UsersControl /></AdminLayout>} />
            <Route path="ai" element={<AdminLayout><AIBrain /></AdminLayout>} />
            <Route path="ads" element={<AdminLayout><AdsSystem /></AdminLayout>} />
            <Route path="files" element={<AdminLayout><FileManager /></AdminLayout>} />

            {/* Other routes with placeholders */}
            <Route path="studios" element={<AdminLayout><Placeholder title="Studio Control" /></AdminLayout>} />
            <Route path="live" element={<AdminLayout><LiveControl /></AdminLayout>} />
            <Route path="posts" element={<AdminLayout><Placeholder title="Content Registry" /></AdminLayout>} />
            <Route path="marketplace" element={<AdminLayout><Marketplace /></AdminLayout>} />
            <Route path="code" element={<AdminLayout><Placeholder title="Code Registry" /></AdminLayout>} />
            <Route path="reports" element={<AdminLayout><Placeholder title="System Reports" /></AdminLayout>} />
            <Route path="settings" element={<AdminLayout><Placeholder title="Global Settings" /></AdminLayout>} />
          </Route>

          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
