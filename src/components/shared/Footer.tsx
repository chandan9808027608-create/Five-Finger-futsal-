import { Logo } from './Logo';
import { Facebook } from 'lucide-react';
import Link from 'next/link';
import { Button } from '../ui/button';

export function Footer() {
  return (
    <footer className="border-t border-border/40 py-8">
      <div className="container flex flex-col sm:flex-row items-center justify-between gap-6">
        <Logo />
        <p className="text-sm text-muted-foreground order-last sm:order-none">
          &copy; {new Date().getFullYear()} Five Finger Fields. All rights reserved.
        </p>
        <div className="flex gap-2">
            <Button variant="ghost" size="icon" asChild>
                <Link href="#" aria-label="Facebook"><Facebook className="h-5 w-5" /></Link>
            </Button>
        </div>
      </div>
    </footer>
  );
}
