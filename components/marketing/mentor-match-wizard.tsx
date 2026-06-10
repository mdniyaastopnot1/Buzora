"use client";

import { useState } from "react";
import Link from "next/link";
import {
  calculateMentorMatches,
  helpOptions,
  industryOptions,
  stageOptions,
} from "@/lib/content/mentors";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function MentorMatchWizard() {
  const [step, setStep] = useState<1 | 2>(1);
  const [industry, setIndustry] = useState("");
  const [stage, setStage] = useState("");
  const [helpNeeded, setHelpNeeded] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [matches, setMatches] = useState<ReturnType<typeof calculateMentorMatches>>([]);

  const findMentors = () => {
    if (!industry || !stage || helpNeeded.length === 0) {
      alert("Please fill in all fields");
      return;
    }

    setStep(2);
    setLoading(true);

    setTimeout(() => {
      setMatches(calculateMentorMatches(industry, stage, helpNeeded));
      setLoading(false);
    }, 2000);
  };

  const connectWithMentor = () => {
    alert("Connection request sent! The mentor will be notified and will reach out to you soon.");
  };

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-semibold text-white">AI-Powered Mentor Matching</h1>
      </div>

      {step === 1 && (
        <Card className="space-y-6">
          <h2 className="text-xl font-semibold text-white">Tell us about your startup</h2>

          <div className="space-y-2">
            <label className="text-sm font-medium text-white">Industry/Sector</label>
            <select
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm"
            >
              <option value="">Select Industry</option>
              {industryOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-white">Current Stage</label>
            <select
              value={stage}
              onChange={(e) => setStage(e.target.value)}
              className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm"
            >
              <option value="">Select Stage</option>
              {stageOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <p className="text-sm font-medium text-white">What do you need help with?</p>
            <div className="grid gap-2 sm:grid-cols-2">
              {helpOptions.map((opt) => (
                <label key={opt.value} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <input
                    type="checkbox"
                    checked={helpNeeded.includes(opt.value)}
                    onChange={() =>
                      setHelpNeeded((prev) =>
                        prev.includes(opt.value) ? prev.filter((v) => v !== opt.value) : [...prev, opt.value],
                      )
                    }
                  />
                  {opt.label}
                </label>
              ))}
            </div>
          </div>

          <Button onClick={findMentors}>Find My Perfect Mentor</Button>
        </Card>
      )}

      {step === 2 && (
        <div className="space-y-6">
          <h2 className="text-xl font-semibold text-white">AI-Matched Mentors</h2>

          {loading && (
            <Card className="flex flex-col items-center py-12">
              <div className="h-10 w-10 animate-spin rounded-full border-2 border-primary border-t-transparent" />
              <p className="mt-4 text-muted-foreground">
                AI is analyzing your profile and matching you with the best mentors...
              </p>
            </Card>
          )}

          {!loading && (
            <div className="grid gap-4 md:grid-cols-2">
              {matches.map((mentor) => (
                <Card key={mentor.id} className="cursor-pointer space-y-3 transition hover:border-primary/40">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/20 text-lg font-semibold text-primary">
                      {mentor.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-semibold text-white">{mentor.name}</h3>
                      <p className="text-sm text-muted-foreground">{mentor.title}</p>
                    </div>
                  </div>
                  <p className="text-sm font-medium text-primary">{mentor.matchScore}% Match</p>
                  <div className="flex flex-wrap gap-1">
                    {mentor.expertise.map((exp) => (
                      <span key={exp} className="rounded-full bg-white/10 px-2 py-0.5 text-xs text-muted-foreground">
                        {exp}
                      </span>
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground">{mentor.bio}</p>
                  <Button size="sm" onClick={connectWithMentor}>
                    Connect Now
                  </Button>
                </Card>
              ))}
            </div>
          )}

          <Button variant="outline" onClick={() => setStep(1)}>
            ← Back to search
          </Button>
        </div>
      )}

      <p className="text-center text-sm text-muted-foreground">
        Need an account? <Link href="/login" className="text-primary">Sign in</Link> to save your mentor searches.
      </p>
    </div>
  );
}
