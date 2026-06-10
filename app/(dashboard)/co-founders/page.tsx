import { ModuleOverview } from "@/components/dashboard/module-overview";

export default function CoFoundersPage() {
  return <ModuleOverview title="Co-Founder Matchmaking" description="Card-based discovery, AI compatibility scoring, and structured connection requests." stats={[{ label: "Potential matches", value: "17" }, { label: "High-fit matches", value: "5" }, { label: "Pending requests", value: "2" }]} bullets={["Compatibility scoring endpoint scaffolded under `/api/ai/cofounder-match`.", "Co-founder request workflow modeled with accept or reject statuses.", "UI prepared for technical, business, growth, and design filtering."]} />;
}
