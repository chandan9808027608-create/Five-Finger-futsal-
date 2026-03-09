"use client";

import { createContext, useContext, useEffect, useState, ReactNode, useCallback } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';

// This is a simplified user object for the local auth system.
interface User {
  username: string;
  email: string; // Kept for compatibility with other components like AdminLayout.
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType>({ 
  user: null, 
  loading: true, 
  login: async () => false, 
  logout: () => {} 
});

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    // On initial load, check if a user session exists in localStorage.
    try {
        const storedUser = localStorage.getItem('admin-user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    } catch (e) {
        console.warn('Could not access localStorage for auth state. User will be logged out on refresh.');
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    // This effect handles routing logic based on authentication state.
    if (loading) return;

    const isAdminRoute = pathname.startsWith('/admin');
    const isLoginPage = pathname === '/admin/login' || pathname === '/admin/forgot-password';

    if (isAdminRoute && !user && !isLoginPage) {
      // If on an admin route without being logged in (and not on a public admin page), redirect to login.
      router.push('/admin/login');
    } else if (isLoginPage && user) {
      // If on the login page while already logged in, redirect to the dashboard.
      router.push('/admin');
    }
  }, [user, loading, pathname, router]);

  const login = useCallback(async (username: string, password: string): Promise<boolean> => {
    // Hardcoded credentials check.
    if (username === '505' && password === 'idontknow') {
        const userPayload: User = { username: '505', email: '505' }; // email property is for display in the UI.
        setUser(userPayload);
        try {
            localStorage.setItem('admin-user', JSON.stringify(userPayload));
        } catch (e) {
             console.warn('Could not access localStorage to save auth state.');
        }
        return true;
    }
    return false;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
     try {
        localStorage.removeItem('admin-user');
    } catch (e) {
        console.warn('Could not access localStorage to clear auth state.');
    }
    router.push('/admin/login');
  }, [router]);

  // Shows a loading spinner on protected admin pages while auth state is being determined.
  if (loading && pathname.startsWith('/admin') && pathname !== '/admin/login' && pathname !== '/admin/forgot-password') {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
