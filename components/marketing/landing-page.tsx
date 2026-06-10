import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { FeatureTools } from "@/components/marketing/feature-tools";
import { NewsSlider } from "@/components/marketing/news-slider";
import { TeamSection } from "@/components/marketing/team-section";
import { VisionSection } from "@/components/marketing/vision-section";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { modules, plans, testimonials } from "@/lib/constants";

export async function LandingPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <section className="bg-hero-gradient">
          <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 py-24 lg:flex-row lg:items-center">
            <div className="max-w-3xl space-y-6">
              <Badge>Built by Fallix for founders, investors, and operators</Badge>
              <h1 className="text-5xl font-semibold tracking-tight text-white md:text-7xl">
                Build Your Startup. Find Your Team. Change the World.
              </h1>
              <p className="max-w-2xl text-lg text-muted-foreground">
                Buzora is the startup operating system for validating ideas, assembling talent,
                raising capital, learning faster, and running execution from one command center.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/register">
                  <Button size="lg">
                    Start building
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/dashboard">
                  <Button variant="secondary" size="lg">
                    View platform tour
                  </Button>
                </Link>
              </div>
              <div className="grid max-w-2xl gap-3 pt-4 sm:grid-cols-2">
                {["AI startup tools", "Founder and talent graph", "Mentor, jobs, investor workflows", "Startup OS with goals and metrics"].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <Card className="flex-1 space-y-6 border-primary/20 bg-white/10">
              <div className="grid gap-4 md:grid-cols-2">
                <Card>
                  <p className="text-sm text-muted-foreground">Monthly active founders</p>
                  <p className="mt-2 text-3xl font-semibold text-white">12.4k</p>
                </Card>
                <Card>
                  <p className="text-sm text-muted-foreground">Ideas validated with AI</p>
                  <p className="mt-2 text-3xl font-semibold text-white">48k+</p>
                </Card>
                <Card>
                  <p className="text-sm text-muted-foreground">Mentor hours booked</p>
                  <p className="mt-2 text-3xl font-semibold text-white">7,820</p>
                </Card>
                <Card>
                  <p className="text-sm text-muted-foreground">Investor intros created</p>
                  <p className="mt-2 text-3xl font-semibold text-white">1,340</p>
                </Card>
              </div>
            </Card>
          </div>
        </section>

        <VisionSection />
        <FeatureTools />
        <NewsSlider />

        <section id="modules" className="mx-auto max-w-7xl px-6 py-20">
          <div className="mb-10 max-w-2xl">
            <h2 className="text-3xl font-semibold text-white">Startup infrastructure across the full journey</h2>
            <p className="mt-3 text-muted-foreground">
              Each module is connected through role-aware workflows, notifications, messaging, and shared startup data.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {modules.map((module) => (
              <Card key={module.slug}>
                <module.icon className="mb-4 h-6 w-6 text-primary" />
                <h3 className="text-lg font-semibold text-white">{module.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{module.description}</p>
              </Card>
            ))}
          </div>
        </section>

        <section id="pricing" className="mx-auto max-w-7xl px-6 py-20">
          <div className="mb-10 max-w-2xl">
            <h2 className="text-3xl font-semibold text-white">Pricing built around startup roles</h2>
            <p className="mt-3 text-muted-foreground">
              Upgrade as you move from idea validation to operating a growing company.
            </p>
          </div>
          <div className="grid gap-5 lg:grid-cols-3">
            {plans.map((plan) => (
              <Card key={plan.name} className={plan.name === "Startup Premium" ? "border-primary/40" : ""}>
                <p className="text-sm text-muted-foreground">{plan.name}</p>
                <p className="mt-2 text-3xl font-semibold text-white">{plan.price}</p>
                <p className="mt-3 text-sm text-muted-foreground">{plan.description}</p>
              </Card>
            ))}
          </div>
        </section>

        <section id="testimonials" className="mx-auto max-w-7xl px-6 py-20">
          <div className="grid gap-5 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.author}>
                <p className="text-lg text-white">“{testimonial.quote}”</p>
                <p className="mt-5 font-medium">{testimonial.author}</p>
                <p className="text-sm text-muted-foreground">{testimonial.role}</p>
              </Card>
            ))}
          </div>
        </section>

        <TeamSection />
      </main>
      <Footer />
    </div>
  );
}
