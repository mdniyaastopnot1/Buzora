import { ModuleOverview } from "@/components/dashboard/module-overview";

export default function SettingsPage() {
  return <ModuleOverview title="Settings" description="Manage your profile, notifications, subscription, and platform preferences." stats={[{ label: "Notification types", value: "8" }, { label: "Current plan", value: "Premium" }, { label: "Profile completion", value: "88%" }]} bullets={["Profile, social links, plan, and notification preferences are modeled.", "Stripe billing and auth account connections are wired for extension.", "Ready for security, privacy, and preference sections."]} />;
}
