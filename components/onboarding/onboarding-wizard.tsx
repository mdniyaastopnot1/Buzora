"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { roles } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const defaultSkills = ["Product", "Design", "Engineering", "Growth", "Fundraising", "Operations"];
const defaultInterests = ["AI", "SaaS", "Fintech", "EdTech", "Climate", "Marketplace"];

export function OnboardingWizard({ userId }: { userId: string }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [role, setRole] = useState("FOUNDER");
  const [bio, setBio] = useState("");
  const [location, setLocation] = useState("");
  const [skills, setSkills] = useState<string[]>(["Product"]);
  const [interests, setInterests] = useState<string[]>(["AI"]);

  const toggle = (value: string, selected: string[], setSelected: (items: string[]) => void) => {
    setSelected(
      selected.includes(value) ? selected.filter((item) => item !== value) : [...selected, value],
    );
  };

  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      <Card className="space-y-8">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-muted-foreground">Onboarding</p>
          <h1 className="mt-3 text-4xl font-semibold text-white">Personalize your Buzora workspace</h1>
          <p className="mt-2 text-muted-foreground">
            Choose your role, define your profile, and unlock tailored recommendations.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-5">
            <div>
              <p className="mb-3 text-sm text-muted-foreground">Role</p>
              <div className="flex flex-wrap gap-2">
                {roles.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setRole(item.toUpperCase().replace("-", ""))}
                    className={`rounded-full border px-4 py-2 text-sm ${role === item.toUpperCase().replace("-", "") ? "border-primary bg-primary text-white" : "border-white/10 bg-white/5 text-muted-foreground"}`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
            <Input value={location} onChange={(event) => setLocation(event.target.value)} placeholder="Location" />
            <Textarea value={bio} onChange={(event) => setBio(event.target.value)} placeholder="Tell the ecosystem what you are building or looking for." />
          </div>

          <div className="space-y-5">
            <div>
              <p className="mb-3 text-sm text-muted-foreground">Skills</p>
              <div className="flex flex-wrap gap-2">
                {defaultSkills.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => toggle(item, skills, setSkills)}
                    className={`rounded-full border px-4 py-2 text-sm ${skills.includes(item) ? "border-primary bg-primary text-white" : "border-white/10 bg-white/5 text-muted-foreground"}`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="mb-3 text-sm text-muted-foreground">Interests</p>
              <div className="flex flex-wrap gap-2">
                {defaultInterests.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => toggle(item, interests, setInterests)}
                    className={`rounded-full border px-4 py-2 text-sm ${interests.includes(item) ? "border-primary bg-primary text-white" : "border-white/10 bg-white/5 text-muted-foreground"}`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <Button
          disabled={pending}
          onClick={() =>
            startTransition(async () => {
              await fetch("/api/onboarding", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ userId, role, bio, location, skills, interests }),
              });
              router.push("/dashboard");
            })
          }
        >
          {pending ? "Saving..." : "Complete onboarding"}
        </Button>
      </Card>
    </div>
  );
}
