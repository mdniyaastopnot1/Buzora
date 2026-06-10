import Link from "next/link";
import { auth } from "@/auth";
import { appName } from "@/lib/constants";
import { marketingNavLinks } from "@/lib/content/legacy";
import { Button } from "@/components/ui/button";

export async function Navbar() {
  const session = await auth();

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex flex-col">
          <span className="text-lg font-black tracking-[0.35em] text-white">{appName.toUpperCase()}</span>
          <span className="text-xs text-muted-foreground">by Fallix</span>
        </Link>
        <nav className="hidden gap-4 text-sm text-muted-foreground lg:flex">
          <Link href="/#modules">Modules</Link>
          <Link href="/#pricing">Pricing</Link>
          {marketingNavLinks.slice(0, 4).map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          {session?.user ? (
            <Link href="/dashboard">
              <Button size="sm">Go to dashboard</Button>
            </Link>
          ) : (
            <>
              <Link href="/login" className="text-sm text-muted-foreground">
                Sign in
              </Link>
              <Link href="/register">
                <Button size="sm">Get started</Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
