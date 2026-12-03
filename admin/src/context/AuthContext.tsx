import React, { createContext, useContext, useState } from 'react';
import { loginAdmin } from '../services/api';

interface User {
  name: string;
  email: string;
  role: string;
  avatar: string;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (email: string, pass: string, remember: boolean) => Promise<{ success: boolean; message?: string }>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function getStoredValue(key: string): string | null {
  return localStorage.getItem(key) || sessionStorage.getItem(key);
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = getStoredValue('devops_admin_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [token, setToken] = useState<string | null>(() => {
    return getStoredValue('devops_admin_token');
  });

  const login = async (email: string, pass: string, remember: boolean) => {
    try {
      const data = await loginAdmin(email, pass);
      setUser(data.user);
      setToken(data.token);
      const storage = remember ? localStorage : sessionStorage;
      storage.setItem('devops_admin_user', JSON.stringify(data.user));
      storage.setItem('devops_admin_token', data.token);
      return { success: true };
    } catch (err: any) {
      return {
        success: false,
        message: err?.message || 'Server connection error. Please ensure the API server is running.',
      };
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('devops_admin_user');
    localStorage.removeItem('devops_admin_token');
    sessionStorage.removeItem('devops_admin_user');
    sessionStorage.removeItem('devops_admin_token');
  };

  return (
    <AuthContext.Provider value={{ user, token, isAuthenticated: !!user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
