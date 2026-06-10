"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { dashboardNav } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function DashboardSidebar() {
  const pathname = usePathname();
  return (
    <aside className="hidden w-72 shrink-0 border-r border-white/10 px-4 py-6 lg:block">
      <div className="mb-6 px-3 text-xs uppercase tracking-[0.3em] text-muted-foreground">Workspace</div>
      <div className="space-y-1">
        {dashboardNav.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "block rounded-xl px-3 py-2 text-sm transition",
                active ? "bg-primary text-white" : "text-muted-foreground hover:bg-white/5 hover:text-foreground",
              )}
            >
              {item.label}
            </Link>
          );
        })}
      </div>
    </aside>
  );
}
