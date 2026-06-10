import type { ReactNode } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function PageShell({
  title,
  description,
  badges,
  children,
}: {
  title: string;
  description: string;
  badges?: string[];
  children: ReactNode;
}) {
  return (
    <div className="space-y-6">
      <Card className="bg-gradient-to-br from-primary/20 via-secondary/10 to-transparent">
        <div className="space-y-3">
          <div className="flex flex-wrap gap-2">
            {badges?.map((badge) => <Badge key={badge}>{badge}</Badge>)}
          </div>
          <h1 className="text-3xl font-semibold text-white">{title}</h1>
          <p className="max-w-3xl text-sm text-muted-foreground">{description}</p>
        </div>
      </Card>
      {children}
    </div>
  );
}
