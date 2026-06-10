"use client";

import { useFormStatus } from "react-dom";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

function SubmitButton({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <Button className="w-full" type="submit" disabled={pending}>
      {pending ? "Please wait..." : label}
    </Button>
  );
}

type FormAction = (formData: FormData) => unknown;

export function RegisterForm({ action }: { action: FormAction }) {
  return (
    <form action={action as never} className="space-y-4">
      <Input name="name" placeholder="Your name" required />
      <Input name="email" type="email" placeholder="name@company.com" required />
      <Input name="password" type="password" placeholder="Strong password" required />
      <SubmitButton label="Create account" />
    </form>
  );
}

export function LoginForm({ action }: { action: FormAction }) {
  return (
    <form action={action as never} className="space-y-4">
      <Input name="email" type="email" placeholder="name@company.com" required />
      <Input name="password" type="password" placeholder="Password" required />
      <SubmitButton label="Sign in" />
    </form>
  );
}

export function ForgotPasswordForm({ action }: { action: FormAction }) {
  return (
    <form action={action as never} className="space-y-4">
      <Input name="email" type="email" placeholder="name@company.com" required />
      <SubmitButton label="Send reset link" />
    </form>
  );
}
