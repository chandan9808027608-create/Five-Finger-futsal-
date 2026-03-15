'use client';

import { Logo } from "@/components/shared/Logo";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function SignupPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="w-full max-w-md text-center">
        <div className="mb-8">
            <div className="flex justify-center mb-4">
                <Logo />
            </div>
            <h1 className="text-2xl font-bold tracking-tight font-headline">Registration Closed</h1>
            <p className="text-muted-foreground mt-2">
                To ensure security, public registration is not available. 
                Please contact the administrator if you need an account.
            </p>
        </div>
        
        <Button asChild>
            <Link href="/login">
              Return to Login
            </Link>
        </Button>
      </div>
    </div>
  );
}
