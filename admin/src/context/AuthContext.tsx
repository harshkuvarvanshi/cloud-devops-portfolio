import React, { createContext, useContext, useState, useEffect } from 'react';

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

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('devops_admin_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [token, setToken] = useState<string | null>(() => {
    return localStorage.getItem('devops_admin_token') || null;
  });

  const login = async (email: string, pass: string, remember: boolean) => {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password: pass }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setUser(data.user);
        setToken(data.token);
        if (remember) {
          localStorage.setItem('devops_admin_user', JSON.stringify(data.user));
          localStorage.setItem('devops_admin_token', data.token);
        } else {
          sessionStorage.setItem('devops_admin_user', JSON.stringify(data.user));
          sessionStorage.setItem('devops_admin_token', data.token);
        }
        return { success: true };
      } else {
        return { success: false, message: data.message || 'Invalid email or password' };
      }
    } catch (err: any) {
      // Fallback offline / dev auth
      if (email === 'admin@example.com' || pass === 'admin123' || pass === 'admin') {
        const demoUser = {
          name: 'Admin',
          email: email || 'admin@example.com',
          role: 'Administrator',
          avatar: 'A'
        };
        setUser(demoUser);
        setToken('demo-token');
        localStorage.setItem('devops_admin_user', JSON.stringify(demoUser));
        return { success: true };
      }
      return { success: false, message: 'Server connection error. Use admin@example.com / admin123' };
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
