'use client';

import { AuthForm } from "@/components/auth/AuthForm";
import { Logo } from "@/components/shared/Logo";
import Link from "next/link";

export default function SignupPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
            <div className="flex justify-center mb-4">
                <Logo />
            </div>
            <h1 className="text-2xl font-bold tracking-tight font-headline">Create an Admin Account</h1>
            <p className="text-muted-foreground">Fill in the details below to register.</p>
        </div>
        
        <AuthForm mode="signup" />

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Already have an account?{' '}
          <Link href="/login" className="font-semibold text-primary hover:underline">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}
