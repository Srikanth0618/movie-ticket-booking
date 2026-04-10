import React from 'react';
import { useAdminAuth } from '../contexts/AdminAuthContext';
import { Navigate } from 'react-router-dom';

export const PrivateAdminRoute = ({ children }) => {
  const { isAdminAuthenticated, adminLoading } = useAdminAuth();

  if (adminLoading) {
    return (
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        backgroundColor: '#0a0a0a',
        color: '#fff'
      }}>
        <div>Loading...</div>
      </div>
    );
  }

  if (!isAdminAuthenticated) {
    // For now, allow access in development
    // In production, uncomment the line below:
    // return <Navigate to="/login" replace />;
  }

  return children;
};

export default PrivateAdminRoute;
