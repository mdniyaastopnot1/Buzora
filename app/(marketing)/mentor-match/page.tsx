import type { Metadata } from "next";
import { MentorMatchWizard } from "@/components/marketing/mentor-match-wizard";

export const metadata: Metadata = {
  title: "Mentor Match",
  description: "Connect with experienced mentors who can guide your startup journey.",
};

export default function MentorMatchPage() {
  return <MentorMatchWizard />;
}
