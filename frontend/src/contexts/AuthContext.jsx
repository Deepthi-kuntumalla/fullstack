// src/contexts/AuthContext.jsx
import React, { createContext, useEffect, useState } from 'react';
import API from '../api/axios';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loadingUser, setLoadingUser] = useState(true);

  const fetchMe = async () => {
    try {
      const { data } = await API.get('/auth/me');
      setUser(data);
    } catch (err) {
      setUser(null);
    } finally {
      setLoadingUser(false);
    }
  };

  useEffect(() => {
    fetchMe();
  }, []);

  const login = async (email, password) => {
    await API.post('/auth/login', { email, password });
    await fetchMe();
  };

  const register = async (name, email, password) => {
    await API.post('/auth/register', { name, email, password });
    await fetchMe();
  };

  const logout = async () => {
    await API.post('/auth/logout');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loadingUser }}>
      {children}
    </AuthContext.Provider>
  );
};
