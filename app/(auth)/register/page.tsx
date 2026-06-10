import Link from "next/link";
import { AuthShell } from "@/components/auth/auth-shell";
import { RegisterForm } from "@/components/auth/auth-form";
import { registerAction } from "@/app/(auth)/actions";

export default function RegisterPage() {
  return (
    <AuthShell
      title="Create your Buzora account"
      description="Start building with Fallix’s next-generation startup platform."
      footer={
        <>
          Already have an account? <Link href="/login" className="text-primary">Sign in</Link>
        </>
      }
    >
      <RegisterForm action={registerAction} />
    </AuthShell>
  );
}
