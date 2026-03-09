"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { usePathname, useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface AuthContextType {
  user: User | null;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType>({ user: null, loading: true });

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (!auth) {
      setLoading(false);
      setUser(null);
      return;
    }
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (loading) return;

    const isAdminRoute = pathname.startsWith('/admin');
    const isLoginPage = pathname === '/admin/login' || pathname === '/admin/forgot-password';

    if (isAdminRoute && !user && !isLoginPage) {
      router.push('/admin/login');
    } else if (isLoginPage && user) {
      router.push('/admin');
    }
  }, [user, loading, pathname, router]);

  if (!auth && pathname.startsWith('/admin')) {
      return (
        <div className="flex h-screen w-full items-center justify-center bg-background p-4">
            <Card className="max-w-md text-center">
                <CardHeader>
                    <CardTitle className="text-destructive">Firebase Not Configured</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">
                        Your Firebase environment variables are not set. Please add them to your
                        `.env.local` file to enable admin functionality. Refer to the project's documentation
                        for the required variables.
                    </p>
                </CardContent>
            </Card>
        </div>
      )
  }

  if (loading && pathname.startsWith('/admin') && pathname !== '/admin/login' && pathname !== '/admin/forgot-password') {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <AuthContext.Provider value={{ user, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
