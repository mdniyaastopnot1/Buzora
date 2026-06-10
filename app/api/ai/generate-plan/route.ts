import { NextResponse } from "next/server";
import { requireAIRouteAccess, jsonCompletion } from "@/app/api/ai/_helpers";
import { aiPromptSchema } from "@/lib/validations";

export async function POST(request: Request) {
  const access = await requireAIRouteAccess(request);
  if ("error" in access) return access.error;

  const json = await request.json();
  const parsed = aiPromptSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const data = await jsonCompletion(`Create a startup business plan in JSON with keys executiveSummary, market, product, goToMarket, operations, financialModel, risks for: ${parsed.data.prompt}`);
  return NextResponse.json({ data });
}
