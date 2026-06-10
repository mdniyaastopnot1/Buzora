import { ModuleOverview } from "@/components/dashboard/module-overview";

export default function EventsPage() {
  return <ModuleOverview title="Events Platform" description="Manage startup events, RSVPs, reminders, and recordings across online and in-person formats." stats={[{ label: "Upcoming events", value: "8" }, { label: "Waitlist rate", value: "14%" }, { label: "Reminder automation", value: "Ready" }]} bullets={["Event model supports webinar, meetup, workshop, demo day, and hackathon types.", "Online and in-person event fields are included.", "Notification hooks support reminders and follow-up communications."]} />;
}
