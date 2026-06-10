import { notFound } from "next/navigation";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

async function resetPassword(formData: FormData) {
  "use server";

  const token = String(formData.get("token"));
  const password = String(formData.get("password"));
  const record = await prisma.passwordResetToken.findUnique({ where: { token } });

  if (!record || record.expiresAt < new Date()) {
    throw new Error("Reset token is invalid or expired.");
  }

  await prisma.user.update({
    where: { email: record.email },
    data: { password: await bcrypt.hash(password, 12) },
  });

  await prisma.passwordResetToken.delete({ where: { token } });
}

export default async function ResetPasswordPage({ params }: { params: { token: string } }) {
  const record = await prisma.passwordResetToken.findUnique({ where: { token: params.token } });
  if (!record) {
    notFound();
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-6">
      <Card className="w-full max-w-md">
        <h1 className="text-2xl font-semibold text-white">Choose a new password</h1>
        <form action={resetPassword} className="mt-6 space-y-4">
          <input type="hidden" name="token" value={params.token} />
          <Input name="password" type="password" placeholder="New password" required />
          <Button className="w-full" type="submit">
            Update password
          </Button>
        </form>
      </Card>
    </div>
  );
}
