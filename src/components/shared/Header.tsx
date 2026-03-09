import Link from 'next/link';
import { Logo } from './Logo';
import { Button } from '@/components/ui/button';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center justify-between">
        <Logo />
        <nav className="flex items-center gap-4">
          <Button asChild variant="outline">
            <Link href="/admin">Admin Login</Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
