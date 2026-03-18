import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const DashboardRedirect = () => {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Redirect to the appropriate dashboard based on the user's role
  switch (user.role) {
    case 'admin':
      return <Navigate to="/admin" replace />;
    case 'client':
      return <Navigate to="/client" replace />;
    case 'operator':
      return <Navigate to="/operator" replace />;
    default:
      return <Navigate to="/login" replace />;
  }
};

export default DashboardRedirect;
