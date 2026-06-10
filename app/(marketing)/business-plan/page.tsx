import type { Metadata } from "next";
import { BusinessPlanBuilder } from "@/components/marketing/business-plan-builder";

export const metadata: Metadata = {
  title: "Business Plan Builder",
  description: "Create a comprehensive business plan with our interactive builder tool.",
};

export default function BusinessPlanPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold text-white">Business Plan Builder</h1>
        <p className="mt-2 text-muted-foreground">Structure your ideas and strategy professionally.</p>
      </div>
      <BusinessPlanBuilder />
    </div>
  );
}
