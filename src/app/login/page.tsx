'use client';

import { AuthForm } from "@/components/auth/AuthForm";
import { Logo } from "@/components/shared/Logo";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
            <div className="flex justify-center mb-4">
                <Logo />
            </div>
            <h1 className="text-2xl font-bold tracking-tight font-headline">Welcome Back</h1>
            <p className="text-muted-foreground">Enter your credentials to access the admin panel.</p>
        </div>
        
        <AuthForm />

      </div>
    </div>
  );
}
