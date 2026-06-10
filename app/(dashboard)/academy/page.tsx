import { ModuleOverview } from "@/components/dashboard/module-overview";

export default function AcademyPage() {
  return <ModuleOverview title="Learning Academy" description="Deliver founder education through structured courses, modules, and enrollment tracking." stats={[{ label: "Courses", value: "18" }, { label: "Templates", value: "42" }, { label: "Certificates issued", value: "310" }]} bullets={["Course modules are stored as structured JSON for mixed media lessons.", "Enrollment progress tracking is modeled.", "Foundation supports certifications and template downloads."]} />;
}
