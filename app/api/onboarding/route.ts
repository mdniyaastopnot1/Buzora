import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { onboardingSchema } from "@/lib/validations";

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const json = await request.json();
  const parsed = onboardingSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  await prisma.user.update({
    where: { id: session.user.id },
    data: {
      role: parsed.data.role,
      bio: parsed.data.bio,
      location: parsed.data.location,
      skills: parsed.data.skills,
      interests: parsed.data.interests,
      onboardingCompleted: true,
    },
  });

  return NextResponse.json({ success: true });
}
