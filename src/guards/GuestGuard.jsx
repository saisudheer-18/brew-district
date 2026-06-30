import { Navigate, Outlet } from 'react-router-dom';
import useAuth from '../hooks/useAuth.js';

export default function GuestGuard() {
  const auth = useAuth();
  return auth.isAuthenticated ? <Navigate to="/" replace /> : <Outlet />;
}
