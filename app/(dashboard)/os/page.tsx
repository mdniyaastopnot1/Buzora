import { ModuleOverview } from "@/components/dashboard/module-overview";

export default function OSPage() {
  return <ModuleOverview title="Startup Operating System" description="Set goals, track metrics, and build disciplined operating cadence across teams." stats={[{ label: "Active goals", value: "6" }, { label: "Tracked KPIs", value: "14" }, { label: "Health score", value: "82" }]} bullets={["Goal and startup metric models are included.", "Built for OKRs, KPI dashboards, weekly check-ins, and milestone tracking.", "Data model supports company-level and startup-level reporting."]} />;
}
