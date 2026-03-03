// ============================================================
// FSM Pro — Client Auth Context
// ============================================================

import React, { createContext, useContext, useState, useEffect } from 'react';
import AuthService from '@shared/api/authService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const session = AuthService.getCurrentUser();
    if (session && (session.role === 'client' || !session.role)) {
      setUser(session);
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    const session = await AuthService.loginClient(email, password);
    setUser(session);
    return session;
  };

  const register = async (data) => {
    const session = await AuthService.registerClient(data);
    setUser(session);
    return session;
  };

  const logout = () => {
    AuthService.logout();
    setUser(null);
  };

  const updateProfile = async (data) => {
    const session = await AuthService.updateProfile(user.id, data);
    setUser(session);
    return session;
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
