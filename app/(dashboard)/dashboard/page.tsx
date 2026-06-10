import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { Card } from "@/components/ui/card";
import { PageShell } from "@/components/layout/page-shell";

export default async function DashboardPage() {
  const session = await auth();
  const userId = session?.user?.id ?? "";

  const [ideas, notifications, communities, events] = await Promise.all([
    prisma.startupIdea.count({ where: { userId } }),
    prisma.notification.count({ where: { userId, isRead: false } }),
    prisma.communityMember.count({ where: { userId } }),
    prisma.event.findMany({ take: 3, orderBy: { date: "asc" } }),
  ]);

  return (
    <PageShell
      title="Buzora Command Center"
      description="Track your startup motion, high-signal opportunities, and recommended actions from one place."
      badges={["Role-based", "AI-assisted", "Fallix platform"]}
    >
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Ideas", value: ideas.toString() },
          { label: "Unread alerts", value: notifications.toString() },
          { label: "Communities", value: communities.toString() },
          { label: "Upcoming events", value: events.length.toString() },
        ].map((item) => (
          <Card key={item.label}>
            <p className="text-sm text-muted-foreground">{item.label}</p>
            <p className="mt-3 text-3xl font-semibold text-white">{item.value}</p>
          </Card>
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="text-xl font-semibold text-white">AI Tips</h2>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li>• Validate one idea publicly to attract early collaborators.</li>
            <li>• Book one mentor session to pressure-test pricing strategy.</li>
            <li>• Add traction metrics in Startup OS before investor outreach.</li>
          </ul>
        </Card>
        <Card>
          <h2 className="text-xl font-semibold text-white">Upcoming events</h2>
          <div className="mt-4 space-y-3">
            {events.map((event) => (
              <div key={event.id} className="rounded-xl border border-white/10 p-4">
                <p className="font-medium text-white">{event.title}</p>
                <p className="text-sm text-muted-foreground">{event.location}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </PageShell>
  );
}
