import React, { createContext, useState, useContext, useEffect } from 'react';
import { getSession, logout as logoutUser, getRemainingTime } from '../utils/auth';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sessionTime, setSessionTime] = useState(0);

  useEffect(() => {
    // Check for existing session
    const session = getSession();
    if (session) {
      setUser({
        id: session.userId,
        name: session.name,
        email: session.email
      });
      setSessionTime(getRemainingTime());
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    // Session timer
    if (user) {
      const timer = setInterval(() => {
        const remaining = getRemainingTime();
        setSessionTime(remaining);
        
        if (remaining <= 0) {
          logout();
        }
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [user]);

  const login = (userData) => {
    setUser(userData);
    setSessionTime(300); // 5 minutes in seconds
  };

  const logout = () => {
    logoutUser();
    setUser(null);
    setSessionTime(0);
  };

  const updateUser = (updatedData) => {
    setUser(prev => ({ ...prev, ...updatedData }));
  };

  const value = {
    user,
    loading,
    sessionTime,
    login,
    logout,
    updateUser,
    isAuthenticated: !!user
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
