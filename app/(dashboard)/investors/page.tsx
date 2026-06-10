import { ModuleOverview } from "@/components/dashboard/module-overview";

export default function InvestorsPage() {
  return <ModuleOverview title="Investor Portal" description="Present traction, manage pitch decks, and create structured investor discovery flows." stats={[{ label: "Investor profiles", value: "48" }, { label: "Deck views", value: "126" }, { label: "Interested investors", value: "6" }]} bullets={["Investor profiles and pitch decks are fully modeled.", "Pitch status lifecycle supports submitted, viewed, interested, and declined.", "Ready for traction dashboards and info-request workflows."]} />;
}
