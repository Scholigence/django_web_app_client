import React, { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  // Mock authentication state. 
  // In a real app, this would check localStorage/session or an API endpoint.
  const [user, setUser] = useState(() => {
    const savedRole = localStorage.getItem('mockRole');
    return savedRole ? { role: savedRole, name: `Demo ${savedRole.charAt(0).toUpperCase() + savedRole.slice(1)}` } : null;
  });

  const login = (role) => {
    const userData = { role, name: `Demo ${role.charAt(0).toUpperCase() + role.slice(1)}` };
    setUser(userData);
    localStorage.setItem('mockRole', role);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('mockRole');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
