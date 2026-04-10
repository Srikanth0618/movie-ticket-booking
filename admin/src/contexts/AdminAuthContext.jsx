/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useState, useContext, useEffect } from 'react';

// Create Auth Context
const AdminAuthContext = createContext();

// Auth Provider Component
export const AdminAuthProvider = ({ children }) => {
  const [adminToken, setAdminToken] = useState(null);
  const [adminLoading, setAdminLoading] = useState(true);

  // Load token from localStorage on mount
  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (token) {
      setAdminToken(token);
    }
    setAdminLoading(false);
  }, []);

  // Login function (basic - just stores token)
  const adminLogin = (token) => {
    localStorage.setItem('adminToken', token);
    setAdminToken(token);
  };

  // Logout function
  const adminLogout = () => {
    localStorage.removeItem('adminToken');
    setAdminToken(null);
  };

  // Check if user is admin
  const isAdminAuthenticated = !!adminToken;

  return (
    <AdminAuthContext.Provider
      value={{
        adminToken,
        adminLoading,
        adminLogin,
        adminLogout,
        isAdminAuthenticated,
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
};

// Hook to use Auth Context
export const useAdminAuth = () => {
  const context = useContext(AdminAuthContext);
  if (!context) {
    throw new Error('useAdminAuth must be used within AdminAuthProvider');
  }
  return context;
};
