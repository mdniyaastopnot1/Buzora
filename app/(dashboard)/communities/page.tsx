import { ModuleOverview } from "@/components/dashboard/module-overview";

export default function CommunitiesPage() {
  return <ModuleOverview title="Startup Communities" description="Run public or private founder spaces with structured posts, members, and moderation hooks." stats={[{ label: "Communities", value: "12" }, { label: "Posts this week", value: "94" }, { label: "Member growth", value: "+21%" }]} bullets={["Community, member, post, like, and comment models included.", "Supports category browsing and membership roles.", "Socket-ready event channel for live post updates."]} />;
}
