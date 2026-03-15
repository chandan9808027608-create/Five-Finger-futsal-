'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Loader2 } from 'lucide-react';
import { useAuthContext } from '@/context/AuthContext';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, loading } = useAuthContext();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }
  
  return (
        <AdminLayout>
            {children}
        </AdminLayout>
  );
}
