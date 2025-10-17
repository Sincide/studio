import { AuthForm } from '@/components/auth/auth-form';

export default function SignupPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <AuthForm mode="signup" />
    </main>
  );
}
