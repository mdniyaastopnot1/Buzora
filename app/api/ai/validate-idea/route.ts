import { NextResponse } from "next/server";
import { requireAIRouteAccess, jsonCompletion } from "@/app/api/ai/_helpers";
import { startupIdeaSchema } from "@/lib/validations";

export async function POST(request: Request) {
  const access = await requireAIRouteAccess(request);
  if ("error" in access) return access.error;

  const json = await request.json();
  const parsed = startupIdeaSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const result = await jsonCompletion(`
    Analyze this startup idea and return JSON with keys:
    score(number 0-100), swot(object with strengths, weaknesses, opportunities, threats arrays),
    marketSize(string), competitors(array of strings), suggestions(array of strings).
    Idea: ${JSON.stringify(parsed.data)}
  `);

  return NextResponse.json({ data: result });
}
