import type { Metadata } from "next";
import { ResourcesHub } from "@/components/marketing/resources-hub";

export const metadata: Metadata = {
  title: "Resources",
  description: "Resource hub for startup founders and entrepreneurs.",
};

export default function ResourcesPage() {
  return <ResourcesHub />;
}
