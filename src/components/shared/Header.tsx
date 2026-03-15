'use client';

import Link from 'next/link';
import { Logo } from './Logo';
import { Button } from '@/components/ui/button';
import { useAuthContext } from '@/context/AuthContext';
import { Skeleton } from '../ui/skeleton';

export function Header() {
  const { user, loading } = useAuthContext();
  
  const handleScrollTo = (id: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <Logo />
        <nav className="ml-auto flex items-center gap-4 sm:gap-6">
           <Link href="#booking-section" onClick={handleScrollTo('booking-section')} className="hidden sm:inline-block text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
            Booking
          </Link>
          <Link href="#pricing" onClick={handleScrollTo('pricing')} className="hidden sm:inline-block text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
            Pricing
          </Link>
          <Link href="#location" onClick={handleScrollTo('location')} className="hidden sm:inline-block text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
            Location
          </Link>
          {loading ? 
            <Skeleton className="h-10 w-28" /> :
            (
             <Button asChild variant="outline">
              <Link href={user ? "/admin" : "/login"}>
                {user ? "Admin Panel" : "Admin Login"}
              </Link>
            </Button>
           )
          }
        </nav>
      </div>
    </header>
  );
}
