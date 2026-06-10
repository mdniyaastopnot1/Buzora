"use server";

import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { signIn } from "@/auth";
import { sendMail } from "@/lib/mail";
import { prisma } from "@/lib/prisma";
import { createPasswordResetToken } from "@/lib/tokens";
import { absoluteUrl } from "@/lib/utils";
import { loginSchema, registerSchema } from "@/lib/validations";

export async function registerAction(formData: FormData) {
  const parsed = registerSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return { error: parsed.error.flatten().fieldErrors };
  }

  const existingUser = await prisma.user.findUnique({ where: { email: parsed.data.email } });
  if (existingUser) {
    return { error: { email: ["Email already exists."] } };
  }

  const hashedPassword = await bcrypt.hash(parsed.data.password, 12);
  await prisma.user.create({
    data: {
      name: parsed.data.name,
      email: parsed.data.email,
      password: hashedPassword,
    },
  });

  await sendMail({
    to: parsed.data.email,
    subject: "Welcome to Buzora",
    html: `<p>Your account has been created for Buzora by Fallix.</p><p>Sign in at <a href="${absoluteUrl("/login")}">${absoluteUrl("/login")}</a>.</p>`,
  });

  await signIn("credentials", {
    email: parsed.data.email,
    password: parsed.data.password,
    redirect: false,
  });

  redirect("/onboarding");
}

export async function loginAction(formData: FormData) {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return { error: { form: ["Invalid credentials."] } };
  }

  await signIn("credentials", {
    email: parsed.data.email,
    password: parsed.data.password,
    redirectTo: "/dashboard",
  });
}

export async function forgotPasswordAction(formData: FormData) {
  const email = String(formData.get("email") ?? "");
  const user = await prisma.user.findUnique({ where: { email } });

  if (user) {
    const token = await createPasswordResetToken(email);
    await sendMail({
      to: email,
      subject: "Reset your Buzora password",
      html: `<p>Reset your password using this link:</p><p><a href="${absoluteUrl(`/reset-password/${token}`)}">${absoluteUrl(`/reset-password/${token}`)}</a></p>`,
    });
  }

  return { success: true };
}
