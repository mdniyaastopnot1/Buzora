import { ModuleOverview } from "@/components/dashboard/module-overview";

export default function MentorsPage() {
  return <ModuleOverview title="Mentor Marketplace" description="Discover mentors, book sessions, and manage paid advisory interactions." stats={[{ label: "Mentors", value: "31" }, { label: "Average rating", value: "4.9" }, { label: "Session revenue", value: "$14k" }]} bullets={["Mentor profile, session scheduling, and payment modeling included.", "Stripe integration points are wired for paid session workflows.", "Supports reviews, notes, and availability data."]} />;
}
