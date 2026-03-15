'use client';

import { useRouter } from 'next/navigation';
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

// This is a dummy user object. In a real app, this would be more complex.
interface User {
  email: string;
  displayName: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, pass: string) => Promise<{ success: boolean; message: string }>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// --- Hardcoded Credentials ---
const ADMIN_EMAIL = "admin@chandan.com";
const ADMIN_PASSWORD = "password123";
// ---------------------------

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  // On component mount, check if the user is already logged in via session storage.
  useEffect(() => {
    try {
      const storedUser = sessionStorage.getItem('FFF-auth-user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (e) {
      // If parsing fails, remove the invalid item.
      sessionStorage.removeItem('FFF-auth-user');
    } finally {
      setLoading(false);
    }
  }, []);

  const login = async (email: string, pass: string): Promise<{ success: boolean; message: string }> => {
    if (email.toLowerCase() === ADMIN_EMAIL && pass === ADMIN_PASSWORD) {
      const userData: User = { email: ADMIN_EMAIL, displayName: 'Admin' };
      sessionStorage.setItem('FFF-auth-user', JSON.stringify(userData));
      setUser(userData);
      return { success: true, message: "Logged in successfully!" };
    }
    return { success: false, message: "Invalid email or password." };
  };

  const logout = () => {
    sessionStorage.removeItem('FFF-auth-user');
    setUser(null);
    router.push('/login');
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuthContext() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuthContext must be used within an AuthProvider');
  }
  return context;
}
