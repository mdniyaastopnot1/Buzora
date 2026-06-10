import type { Metadata } from "next";
import { LegacyTestimonialsPage } from "@/components/marketing/legacy-testimonials-page";

export const metadata: Metadata = {
  title: "Testimonials",
  description: "See how Buzora has impacted founders and entrepreneurs.",
};

export default function TestimonialsPage() {
  return <LegacyTestimonialsPage />;
}
