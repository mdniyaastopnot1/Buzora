import { auth } from "@/auth";
import { getOpenAIClient, openaiModel } from "@/lib/openai";
import { prisma } from "@/lib/prisma";
import { rateLimit } from "@/lib/rate-limit";

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return new Response("Unauthorized", { status: 401 });
  }

  const key = request.headers.get("x-forwarded-for") ?? session.user.id;
  const limited = rateLimit(`chat:${key}`, 20, 60_000);
  if (!limited.success) {
    return new Response("Rate limit exceeded", { status: 429 });
  }

  const { messages } = await request.json();
  const stream = await getOpenAIClient().chat.completions.create({
    model: openaiModel,
    stream: true,
    messages: [
      {
        role: "system",
        content:
          "You are Buzora AI, a disciplined startup advisor. Give practical, structured, concise guidance.",
      },
      ...messages,
    ],
  });

  await prisma.aIConversation.create({
    data: {
      userId: session.user.id,
      title: "AI Startup Assistant Chat",
      messages,
    },
  });

  const encoder = new TextEncoder();

  const readableStream = new ReadableStream({
    async start(controller) {
      for await (const chunk of stream) {
        const content = chunk.choices[0]?.delta?.content;
        if (content) {
          controller.enqueue(encoder.encode(content));
        }
      }
      controller.close();
    },
  });

  return new Response(readableStream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-cache",
    },
  });
}
