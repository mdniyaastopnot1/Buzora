import Link from "next/link";
import { AuthShell } from "@/components/auth/auth-shell";
import { LoginForm } from "@/components/auth/auth-form";
import { loginAction } from "@/app/(auth)/actions";

export default function LoginPage() {
  return (
    <AuthShell
      title="Welcome back"
      description="Sign in to manage your startup ecosystem from one place."
      footer={
        <>
          No account? <Link href="/register" className="text-primary">Create one</Link>
        </>
      }
    >
      <LoginForm action={loginAction} />
      <div className="mt-4">
        <Link href="/forgot-password" className="text-sm text-primary">
          Forgot password?
        </Link>
      </div>
    </AuthShell>
  );
}
