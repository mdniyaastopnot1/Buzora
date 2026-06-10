import Link from "next/link";
import { keyFeatureTools } from "@/lib/content/legacy";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function FeatureTools() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <div className="mb-10 max-w-2xl">
        <h2 className="text-3xl font-semibold text-white">Our Key Features</h2>
      </div>
      <div className="grid gap-5 md:grid-cols-3">
        {keyFeatureTools.map((feature) => (
          <Card key={feature.title} className="flex flex-col">
            <h3 className="text-lg font-semibold text-white">{feature.title}</h3>
            <p className="mt-2 flex-1 text-sm text-muted-foreground">{feature.description}</p>
            <Link href={feature.href} className="mt-6">
              <Button>{feature.cta}</Button>
            </Link>
          </Card>
        ))}
      </div>
    </section>
  );
}
