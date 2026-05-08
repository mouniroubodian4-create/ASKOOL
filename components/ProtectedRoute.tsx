
import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { UserRole } from '../types';

interface ProtectedRouteProps {
  children: React.ReactNode;
  roles: UserRole[];
  requireProfileComplete?: boolean;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, roles, requireProfileComplete = false }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <div className="flex justify-center items-center h-screen"><div className="animate-spin rounded-full h-32 w-32 border-b-2 border-askool-blue"></div></div>;
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  
  if (!roles.includes(user.role)) {
    // Redirect to their own dashboard if they try to access a wrong role page
    return <Navigate to={`/dashboard/${user.role}`} replace />;
  }

  if (requireProfileComplete && !user.profileCompleted) {
    return <Navigate to={`/onboarding/${user.role}`} state={{ from: location }} replace />;
  }
  
  // If user is already onboarded and tries to access onboarding page, redirect to dashboard
  if (user.profileCompleted && location.pathname.includes('/onboarding')) {
     return <Navigate to={`/dashboard/${user.role}`} replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
