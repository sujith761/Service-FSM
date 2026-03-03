import React, { createContext, useContext, useState, useEffect } from 'react';
import AuthService from '@shared/api/authService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const session = AuthService.getCurrentUser();
    if (session?.role === 'technician') setUser(session);
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    const session = await AuthService.loginTechnician(email, password);
    setUser(session);
    return session;
  };

  const logout = () => {
    AuthService.logout();
    setUser(null);
  };

  return <AuthContext.Provider value={{ user, loading, login, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
