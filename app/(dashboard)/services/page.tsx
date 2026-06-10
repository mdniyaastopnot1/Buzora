import { ModuleOverview } from "@/components/dashboard/module-overview";

export default function ServicesPage() {
  return <ModuleOverview title="Services Marketplace" description="Connect startups with trusted operators and service packages across business-critical categories." stats={[{ label: "Providers", value: "27" }, { label: "Average rating", value: "4.8" }, { label: "Quote requests", value: "39" }]} bullets={["Service provider profiles support portfolio and package metadata.", "Designed for Stripe-backed payments and quote workflows.", "Extensible for reviews and portfolio presentation."]} />;
}
