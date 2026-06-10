import type { Metadata } from "next";
import { FeedbackForm } from "@/components/marketing/feedback-form";

export const metadata: Metadata = {
  title: "Feedback",
  description: "Share your feedback to help us improve Buzora.",
};

export default function FeedbackPage() {
  return <FeedbackForm />;
}
