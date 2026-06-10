import OpenAI from "openai";

export const openaiModel = process.env.OPENAI_MODEL ?? "gpt-4o";

export function getOpenAIClient() {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error("OPENAI_API_KEY is not configured.");
  }

  return new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });
}
