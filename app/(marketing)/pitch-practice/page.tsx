import type { Metadata } from "next";
import { PitchPractice } from "@/components/marketing/pitch-practice";

export const metadata: Metadata = {
  title: "Pitch Practice",
  description: "Practice your startup pitch and get instant AI-powered feedback.",
};

export default function PitchPracticePage() {
  return <PitchPractice />;
}
