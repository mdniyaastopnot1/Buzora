import { ModuleOverview } from "@/components/dashboard/module-overview";

export default function MessagesPage() {
  return <ModuleOverview title="Real-Time Messaging" description="Direct conversations, unread tracking, presence, and attachment-ready messaging flows." stats={[{ label: "Active conversations", value: "9" }, { label: "Unread messages", value: "3" }, { label: "Online now", value: "14" }]} bullets={["Conversation and message models are normalized for direct messaging.", "Socket.io helpers support presence, notifications, and live delivery.", "API route foundation included for sending secure messages."]} />;
}
