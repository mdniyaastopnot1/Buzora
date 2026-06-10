import Link from "next/link";
import { resourceCategories } from "@/lib/content/legacy";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function ResourcesHub() {
  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <header className="text-center">
        <h1 className="text-3xl font-semibold text-white">Resource Hub</h1>
      </header>

      <div className="grid gap-4 sm:grid-cols-2">
        {resourceCategories.map((resource) => (
          <Card key={resource.title} className="flex items-center justify-between">
            <h3 className="font-medium text-white">{resource.title}</h3>
            <Link href={resource.href}>
              <Button size="sm">Visit</Button>
            </Link>
          </Card>
        ))}
      </div>

      <div className="text-center">
        <Link href="/Resources/userresource/userresource.html">
          <Button>Post Resource</Button>
        </Link>
      </div>
    </div>
  );
}
