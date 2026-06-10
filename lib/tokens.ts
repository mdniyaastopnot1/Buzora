import crypto from "crypto";
import { addHours } from "date-fns";
import { prisma } from "@/lib/prisma";

export async function createPasswordResetToken(email: string) {
  const token = crypto.randomBytes(32).toString("hex");

  await prisma.passwordResetToken.create({
    data: {
      email,
      token,
      expiresAt: addHours(new Date(), 2),
    },
  });

  return token;
}
