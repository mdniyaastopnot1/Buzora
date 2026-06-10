import { NextResponse } from "next/server";
import { requireAIRouteAccess, jsonCompletion } from "@/app/api/ai/_helpers";

export async function POST(request: Request) {
  const access = await requireAIRouteAccess(request);
  if ("error" in access) return access.error;
  const payload = await request.json();
  const data = await jsonCompletion(`Score compatibility from 0-100 and return JSON with score, strengths, risks, and recommendations for these founder profiles: ${JSON.stringify(payload)}`);
  return NextResponse.json({ data });
}
