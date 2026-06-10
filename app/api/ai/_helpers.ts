import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { getOpenAIClient, openaiModel } from "@/lib/openai";
import { rateLimit } from "@/lib/rate-limit";

export async function requireAIRouteAccess(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return { error: NextResponse.json({ error: "Unauthorized" }, { status: 401 }) };
  }

  const ip = request.headers.get("x-forwarded-for") ?? session.user.id;
  const result = rateLimit(`ai:${ip}`, 15, 60_000);
  if (!result.success) {
    return { error: NextResponse.json({ error: "Rate limit exceeded" }, { status: 429 }) };
  }

  return { session };
}

export async function jsonCompletion(prompt: string) {
  const response = await getOpenAIClient().chat.completions.create({
    model: openaiModel,
    response_format: { type: "json_object" },
    messages: [
      {
        role: "system",
        content: "You are Buzora AI, a rigorous startup analysis assistant. Return valid JSON only.",
      },
      { role: "user", content: prompt },
    ],
  });

  return JSON.parse(response.choices[0]?.message?.content ?? "{}");
}
