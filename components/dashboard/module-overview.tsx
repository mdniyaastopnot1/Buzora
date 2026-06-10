import { Card } from "@/components/ui/card";
import { PageShell } from "@/components/layout/page-shell";

export function ModuleOverview({
  title,
  description,
  bullets,
  stats,
}: {
  title: string;
  description: string;
  bullets: string[];
  stats: Array<{ label: string; value: string }>;
}) {
  return (
    <PageShell title={title} description={description} badges={["Production scaffold", "Role-aware", "Responsive"]}>
      <div className="grid gap-6 lg:grid-cols-3">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <p className="text-sm text-muted-foreground">{stat.label}</p>
            <p className="mt-3 text-3xl font-semibold text-white">{stat.value}</p>
          </Card>
        ))}
      </div>
      <Card>
        <h2 className="text-xl font-semibold text-white">Included in this module</h2>
        <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
          {bullets.map((bullet) => (
            <li key={bullet}>• {bullet}</li>
          ))}
        </ul>
      </Card>
    </PageShell>
  );
}
