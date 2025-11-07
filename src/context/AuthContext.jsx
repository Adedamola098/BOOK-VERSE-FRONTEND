// src/context/AuthContext.jsx
import React, { createContext, useState, useContext, useEffect } from 'react';
import api from '../api/axios';

export const AuthContext = createContext(); // ✅ Export context

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const response = await api.get('/accounts/user/');
      setUser(response.data);
    } catch (error) {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const login = async (credentials) => {
    const response = await api.post('/accounts/login/', credentials);
    setUser(response.data.user);
    return response.data;
  };

  const logout = async () => {
    await api.post('/accounts/logout/');
    setUser(null);
  };

  const register = async (userData) => {
    const response = await api.post('/accounts/signup/', userData);
    return response.data;
  };

  const value = {
    user,
    login,
    logout,
    register,
    loading,
    checkAuth,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
