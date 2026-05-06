import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const ProtectedRoute = () => {
  const { user, isAdmin } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  // Explicitly prevent users from accessing dashboard if they are admins (per step 11)
  // Actually, usually admins can see dashboard too, but prompt says:
  // IF admin -> /admin ELSE -> /dashboard
  if (isAdmin) return <Navigate to="/admin" replace />;
  return <Outlet />;
};

export const AdminRoute = () => {
  const { user, isAdmin } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (!isAdmin) return <Navigate to="/dashboard" replace />;
  return <Outlet />;
};

export const PublicRoute = () => {
  const { user, isAdmin } = useAuth();
  if (user) {
    return isAdmin ? <Navigate to="/admin" replace /> : <Navigate to="/dashboard" replace />;
  }
  return <Outlet />;
};
