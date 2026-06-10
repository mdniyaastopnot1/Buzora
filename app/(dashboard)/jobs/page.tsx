import { ModuleOverview } from "@/components/dashboard/module-overview";

export default function JobsPage() {
  return <ModuleOverview title="Startup Jobs Platform" description="Post roles, collect applications, and manage high-context startup hiring." stats={[{ label: "Open roles", value: "63" }, { label: "Applications", value: "218" }, { label: "Shortlisted", value: "16" }]} bullets={["Job and application schemas support startup and candidate workflows.", "Cloudinary upload integration is prepared for resumes and supporting files.", "Ready for filters across role type, skills, salary, and remote preference."]} />;
}
