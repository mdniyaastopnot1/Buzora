import { ModuleOverview } from "@/components/dashboard/module-overview";

export default function AIAssistantPage() {
  return <ModuleOverview title="AI Startup Assistant" description="Generate plans, GTM strategies, research, forecasts, and persistent founder chat history." stats={[{ label: "Prompt templates", value: "8" }, { label: "Saved chats", value: "14" }, { label: "Streaming enabled", value: "Yes" }]} bullets={["Dedicated AI route group supports validation, planning, research, and chat.", "Streaming chat endpoint uses GPT-4o with rate limiting.", "Saved AI conversations are modeled per user."]} />;
}
