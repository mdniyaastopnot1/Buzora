import { ModuleOverview } from "@/components/dashboard/module-overview";

export default function WorkspacePage() {
  return <ModuleOverview title="Team Workspace" description="Operate internal channels, tasks, and execution workflows at the startup level." stats={[{ label: "Channels", value: "4" }, { label: "Open tasks", value: "11" }, { label: "Team health", value: "82" }]} bullets={["Workspace, channel, and task models included.", "Extensible base for files, wiki, and calendar integration.", "Designed for startup-level workspaces and collaboration status."]} />;
}
