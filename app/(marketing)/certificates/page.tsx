import type { Metadata } from "next";
import { CertificateHub } from "@/components/marketing/certificate-hub";

export const metadata: Metadata = {
  title: "Certificates & Documents",
  description: "Business and personal document guides for founders.",
};

export default function CertificatesPage() {
  return <CertificateHub />;
}
