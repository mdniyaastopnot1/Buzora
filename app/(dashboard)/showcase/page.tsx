import { ModuleOverview } from "@/components/dashboard/module-overview";

export default function ShowcasePage() {
  return <ModuleOverview title="Startup Showcase" description="Launch products, collect validation, and surface category winners through community votes." stats={[{ label: "Launches", value: "22" }, { label: "Votes", value: "5.4k" }, { label: "Featured this week", value: "7" }]} bullets={["Startup discovery flows build on startup and post entities.", "Ranking-friendly data foundation for launch streaks and featured lists.", "Fits daily, weekly, and monthly product leaderboard patterns."]} />;
}
