import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().min(2).max(80),
  email: z.string().email(),
  password: z.string().min(8).regex(/[A-Z]/).regex(/[0-9]/),
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

export const onboardingSchema = z.object({
  role: z.enum(["FOUNDER", "COFOUNDER", "INVESTOR", "MENTOR", "ADMIN", "STUDENT", "FREELANCER"]),
  bio: z.string().min(20).max(240),
  location: z.string().min(2).max(80),
  skills: z.array(z.string()).min(1),
  interests: z.array(z.string()).min(1),
});

export const startupIdeaSchema = z.object({
  title: z.string().min(4).max(120),
  description: z.string().min(20),
  problem: z.string().min(20),
  solution: z.string().min(20),
  targetMarket: z.string().min(4),
  industry: z.string().min(2),
  stage: z.enum(["IDEA", "MVP", "EARLY_TRACTION", "GROWTH", "SCALE"]),
  isPublic: z.boolean().default(false),
});

export const aiPromptSchema = z.object({
  prompt: z.string().min(10),
});

export const messageSchema = z.object({
  conversationId: z.string().cuid(),
  receiverId: z.string().cuid(),
  content: z.string().min(1).max(5000),
});
