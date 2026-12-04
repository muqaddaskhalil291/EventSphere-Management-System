import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { AuthLoadingScreen } from './ProtectedRoute';

export const ROLE_DASHBOARD_MAP = {
  admin: '/admin',
  exhibitor: '/exhibitor',
  attendee: '/attendee',
};

export function getRoleDashboard(role) {
  return ROLE_DASHBOARD_MAP[role] || '/';
}

export function RoleProtectedRoute({ allowedRoles = [], children }) {
  const { user, isAuthenticated, loading, role } = useAuth();

  if (loading) {
    return <AuthLoadingScreen />;
  }

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles.length > 0 && !allowedRoles.includes(role)) {
    return <Navigate to={getRoleDashboard(role)} replace />;
  }

  return children ? children : <Outlet />;
}
