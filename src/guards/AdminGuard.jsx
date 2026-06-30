import { Navigate, Outlet } from 'react-router-dom';
import useAuth from '../hooks/useAuth.js';

export default function AdminGuard() {
  const auth = useAuth();
  if (!auth.isAuthenticated) return <Navigate to="/login" replace />;
  if (auth.role !== 'admin') return <Navigate to="/unauthorized" replace />;
  return <Outlet />;
}
