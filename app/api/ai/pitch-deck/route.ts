import { NextResponse } from "next/server";
import { requireAIRouteAccess, jsonCompletion } from "@/app/api/ai/_helpers";
import { aiPromptSchema } from "@/lib/validations";

export async function POST(request: Request) {
  const access = await requireAIRouteAccess(request);
  if ("error" in access) return access.error;
  const parsed = aiPromptSchema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  const data = await jsonCompletion(`Generate a startup pitch deck outline as JSON with slides array, narrative, and investorHooks for: ${parsed.data.prompt}`);
  return NextResponse.json({ data });
}
