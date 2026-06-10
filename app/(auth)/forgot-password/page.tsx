import { AuthShell } from "@/components/auth/auth-shell";
import { ForgotPasswordForm } from "@/components/auth/auth-form";
import { forgotPasswordAction } from "@/app/(auth)/actions";

export default function ForgotPasswordPage() {
  return (
    <AuthShell
      title="Reset your password"
      description="We will send a secure reset link to your email."
      footer={<>If your email exists, the reset link will be delivered shortly.</>}
    >
      <ForgotPasswordForm action={forgotPasswordAction} />
    </AuthShell>
  );
}
