import { Goal } from 'lucide-react';
import Link from 'next/link';

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="Five Finger Fields Homepage">
      <Goal className="h-7 w-7 text-primary" />
      <span className="text-xl font-bold font-headline tracking-tight text-foreground">
        Five Finger Fields
      </span>
    </Link>
  );
}
