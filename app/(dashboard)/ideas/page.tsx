import { ModuleOverview } from "@/components/dashboard/module-overview";

export default function IdeasPage() {
  return (
    <ModuleOverview
      title="Startup Ideas Hub"
      description="Validate startup concepts with AI scoring, public discovery, and private vault workflows."
      stats={[
        { label: "AI validations", value: "48k+" },
        { label: "Average score uplift", value: "+18%" },
        { label: "Saved ideas", value: "3" },
      ]}
      bullets={[
        "Idea submission form with strict validation.",
        "AI score, SWOT, suggestions, market-size estimate, and competitors.",
        "Support for public gallery and private idea vault patterns.",
      ]}
    />
  );
}
