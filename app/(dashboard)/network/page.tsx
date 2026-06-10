import { ModuleOverview } from "@/components/dashboard/module-overview";

export default function NetworkPage() {
  return <ModuleOverview title="Founder Network" description="Search founders, follow progress, and build social proof through endorsements and activity." stats={[{ label: "Recommended founders", value: "24" }, { label: "Mutual connections", value: "8" }, { label: "Endorsements", value: "12" }]} bullets={["Directory-ready profile architecture.", "Follow and endorsement data model support.", "Foundation for feed and mutual-connection ranking."]} />;
}
