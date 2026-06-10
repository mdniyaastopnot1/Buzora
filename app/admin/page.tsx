import { ModuleOverview } from "@/components/dashboard/module-overview";

export default function AdminPage() {
  return <ModuleOverview title="Admin Dashboard" description="Oversee users, moderation, subscriptions, and platform-wide operating metrics." stats={[{ label: "Total users", value: "12.4k" }, { label: "Flagged content", value: "9" }, { label: "MRR", value: "$74k" }]} bullets={["Admin-only route is enforced in NextAuth authorization callback.", "Schema supports moderation-relevant entities across users, ideas, posts, and subscriptions.", "Ready for analytics and curation workflows."]} />;
}
