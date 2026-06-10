"use client";

import { useEffect, useMemo, useState } from "react";
import { Sparkles } from "lucide-react";
import {
  aiSuggestions,
  businessPlanSections,
  fundingSourceOptions,
  marketingChannelOptions,
  revenueModelOptions,
  STORAGE_KEY,
  type BusinessPlanSectionId,
} from "@/lib/content/business-plan";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

type TeamMember = { name: string; role: string; bio: string };

type PlanData = {
  [key: string]: string | string[] | TeamMember[] | undefined;
};

const defaultData: PlanData = {};

export function BusinessPlanBuilder() {
  const { value: saved, setValue: save, hydrated } = useLocalStorage<{ data: PlanData; completed: string[] }>(
    STORAGE_KEY,
    { data: defaultData, completed: [] },
  );

  const [currentSection, setCurrentSection] = useState<BusinessPlanSectionId>("executive");
  const [data, setData] = useState<PlanData>(defaultData);
  const [completed, setCompleted] = useState<string[]>([]);
  const [features, setFeatures] = useState<string[]>([""]);
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([{ name: "", role: "", bio: "" }]);
  const [aiOutput, setAiOutput] = useState<string | null>(null);
  useEffect(() => {
    if (!hydrated) return;
    setData(saved.data);
    setCompleted(saved.completed);
    setFeatures((saved.data.features as string[] | undefined) ?? [""]);
    setTeamMembers(
      (saved.data.teamMembers as TeamMember[] | undefined) ?? [{ name: "", role: "", bio: "" }],
    );
  }, [hydrated, saved]);

  const progress = useMemo(
    () => Math.round((completed.length / businessPlanSections.length) * 100),
    [completed],
  );

  const updateField = (key: string, value: string) =>
    setData((prev) => ({ ...prev, [key]: value }));

  const toggleArrayValue = (key: string, value: string) => {
    setData((prev) => {
      const current = (prev[key] as string[] | undefined) ?? [];
      return {
        ...prev,
        [key]: current.includes(value) ? current.filter((v) => v !== value) : [...current, value],
      };
    });
  };

  const goToSection = (sectionId: BusinessPlanSectionId, markComplete = false) => {
    if (markComplete && !completed.includes(currentSection)) {
      setCompleted((prev) => [...prev, currentSection]);
    }
    setCurrentSection(sectionId);
    setAiOutput(null);
  };

  const handleSave = () => {
    save({ data: { ...data, features, teamMembers } as PlanData, completed });
    alert("✅ Progress saved successfully!");
  };

  const handleComplete = () => {
    if (completed.length < 7) {
      alert("Please complete all sections before finishing your business plan.");
      return;
    }
    handleSave();
    alert(
      "🎉 Congratulations! Your business plan is complete. You can now export it as PDF or share it with mentors and investors.",
    );
  };

  const handleExport = () => {
    alert("PDF export feature coming soon! For now, you can copy your content or take screenshots of each section.");
  };

  const handleAiSuggestion = (section: BusinessPlanSectionId) => {
    setAiOutput(aiSuggestions[section]);
  };

  const sectionIndex = businessPlanSections.findIndex((s) => s.id === currentSection);
  const prevSection = businessPlanSections[sectionIndex - 1]?.id;
  const nextSection = businessPlanSections[sectionIndex + 1]?.id;

  return (
    <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
      <Card className="h-fit space-y-4 lg:sticky lg:top-24">
        <h2 className="text-lg font-semibold text-white">Your Business Plan</h2>
        <div>
          <div className="h-2 overflow-hidden rounded-full bg-white/10">
            <div className="h-full bg-primary transition-all" style={{ width: `${progress}%` }} />
          </div>
          <p className="mt-2 text-sm text-muted-foreground">{progress}% Complete</p>
        </div>
        <ul className="space-y-1">
          {businessPlanSections.map((section) => (
            <li key={section.id}>
              <button
                type="button"
                onClick={() => setCurrentSection(section.id)}
                className={cn(
                  "w-full rounded-lg px-3 py-2 text-left text-sm transition",
                  currentSection === section.id ? "bg-primary/20 text-white" : "text-muted-foreground hover:bg-white/5",
                  completed.includes(section.id) && "text-primary",
                )}
              >
                {completed.includes(section.id) ? "✓ " : ""}
                {section.label}
              </button>
            </li>
          ))}
        </ul>
        <div className="space-y-2">
          <Button variant="secondary" className="w-full" onClick={handleExport}>
            📄 Export as PDF
          </Button>
          <Button className="w-full" onClick={handleSave}>
            💾 Save Progress
          </Button>
        </div>
      </Card>

      <Card className="space-y-6">
        {currentSection === "executive" && (
          <>
            <SectionHeader title="Executive Summary" hint="Provide a brief overview of your business. This should be compelling and concise." />
            <Field label="Company Name" id="companyName" value={data.companyName as string} onChange={updateField} placeholder="e.g., TechStart Solutions" />
            <Field label="Tagline" id="tagline" value={data.tagline as string} onChange={updateField} placeholder="e.g., Revolutionizing education with AI" />
            <TextField label="Mission Statement" id="mission" value={data.mission as string} onChange={updateField} placeholder="What is your company's purpose?" />
            <TextField label="Vision Statement" id="vision" value={data.vision as string} onChange={updateField} placeholder="Where do you see your company in 5-10 years?" />
          </>
        )}

        {currentSection === "problem" && (
          <>
            <SectionHeader title="Problem Statement" hint="What problem are you solving? Who faces this problem?" />
            <TextField label="What is the problem?" id="problemDescription" value={data.problemDescription as string} onChange={updateField} placeholder="Describe the pain point your target customers face..." />
            <Field label="Who has this problem?" id="targetAudience" value={data.targetAudience as string} onChange={updateField} placeholder="e.g., College students in Tier 2 cities" />
            <Field label="How big is this problem? (Market size)" id="marketSize" value={data.marketSize as string} onChange={updateField} placeholder="e.g., 50 million people in India" />
            <TextField label="Current solutions and their limitations" id="currentSolutions" value={data.currentSolutions as string} onChange={updateField} placeholder="What alternatives exist and why are they inadequate?" />
          </>
        )}

        {currentSection === "solution" && (
          <>
            <SectionHeader title="Your Solution" hint="How does your product/service solve the problem?" />
            <TextField label="Product/Service Description" id="productDescription" value={data.productDescription as string} onChange={updateField} placeholder="Describe what you're building..." />
            <div className="space-y-2">
              <label className="text-sm font-medium text-white">Key Features</label>
              {features.map((feature, index) => (
                <div key={index} className="flex gap-2">
                  <Input
                    value={feature}
                    placeholder={`Feature ${index + 1}`}
                    onChange={(e) => {
                      const next = [...features];
                      next[index] = e.target.value;
                      setFeatures(next);
                    }}
                  />
                  {features.length > 1 && (
                    <Button variant="ghost" onClick={() => setFeatures(features.filter((_, i) => i !== index))}>
                      ✕
                    </Button>
                  )}
                </div>
              ))}
              <Button variant="secondary" size="sm" onClick={() => setFeatures([...features, ""])}>
                + Add Feature
              </Button>
            </div>
            <TextField label="Unique Value Proposition (What makes you different?)" id="uvp" value={data.uvp as string} onChange={updateField} placeholder="Why should customers choose you over competitors?" />
            <Field label="Technology Stack (if applicable)" id="techStack" value={data.techStack as string} onChange={updateField} placeholder="e.g., React, Node.js, MongoDB, AWS" />
          </>
        )}

        {currentSection === "market" && (
          <>
            <SectionHeader title="Market Analysis" hint="Understanding your market is crucial for success." />
            <Field label="Total Addressable Market (TAM)" id="tam" value={data.tam as string} onChange={updateField} placeholder="e.g., $5 billion" />
            <Field label="Serviceable Addressable Market (SAM)" id="sam" value={data.sam as string} onChange={updateField} placeholder="e.g., $500 million" />
            <Field label="Serviceable Obtainable Market (SOM)" id="som" value={data.som as string} onChange={updateField} placeholder="e.g., $50 million in Year 3" />
            <TextField label="Target Customer Persona" id="customerPersona" value={data.customerPersona as string} onChange={updateField} placeholder="Age, income, location, pain points, buying behavior..." />
            <TextField label="Main Competitors" id="competitors" value={data.competitors as string} onChange={updateField} placeholder="List 3-5 main competitors and their strengths/weaknesses..." />
            <TextField label="Market Trends" id="trends" value={data.trends as string} onChange={updateField} placeholder="What trends support your business idea?" />
          </>
        )}

        {currentSection === "business-model" && (
          <>
            <SectionHeader title="Business Model" hint="How will you make money?" />
            <div className="space-y-2">
              <label className="text-sm font-medium text-white">Revenue Model</label>
              <select
                id="revenueModel"
                value={(data.revenueModel as string) ?? ""}
                onChange={(e) => updateField("revenueModel", e.target.value)}
                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm"
              >
                <option value="">Select Revenue Model</option>
                {revenueModelOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
            <TextField label="Pricing Strategy" id="pricing" value={data.pricing as string} onChange={updateField} placeholder="Describe your pricing tiers, packages, or fee structure..." />
            <Field label="Customer Acquisition Cost (CAC)" id="cac" value={data.cac as string} onChange={updateField} placeholder="e.g., ₹500 per customer" />
            <Field label="Customer Lifetime Value (LTV)" id="ltv" value={data.ltv as string} onChange={updateField} placeholder="e.g., ₹5,000" />
            <TextField label="Unit Economics" id="unitEconomics" value={data.unitEconomics as string} onChange={updateField} placeholder="Break down the economics of a single transaction or customer..." />
          </>
        )}

        {currentSection === "marketing" && (
          <>
            <SectionHeader title="Marketing & Sales Strategy" hint="How will you acquire and retain customers?" />
            <CheckboxGroup
              label="Marketing Channels"
              options={marketingChannelOptions}
              selected={(data.marketingChannels as string[]) ?? []}
              onToggle={(value) => toggleArrayValue("marketingChannels", value)}
            />
            <TextField label="Go-to-Market Strategy" id="gtmStrategy" value={data.gtmStrategy as string} onChange={updateField} placeholder="Describe your launch plan and initial customer acquisition strategy..." />
            <TextField label="Sales Process" id="salesProcess" value={data.salesProcess as string} onChange={updateField} placeholder="How will customers buy from you? (Online, direct sales, partners, etc.)" />
            <TextField label="Customer Retention Strategy" id="retention" value={data.retention as string} onChange={updateField} placeholder="How will you keep customers engaged and reduce churn?" />
          </>
        )}

        {currentSection === "financial" && (
          <>
            <SectionHeader title="Financial Projections" hint="Project your revenue, costs, and funding needs." />
            <Field label="Initial Capital Required" id="initialCapital" value={data.initialCapital as string} onChange={updateField} placeholder="e.g., ₹20 lakhs" />
            <CheckboxGroup
              label="Funding Sources"
              options={fundingSourceOptions}
              selected={(data.fundingSources as string[]) ?? []}
              onToggle={(value) => toggleArrayValue("fundingSources", value)}
            />
            <h3 className="font-medium text-white">3-Year Revenue Projection</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-muted-foreground">
                    <th className="p-2">Year</th>
                    <th className="p-2">Revenue</th>
                    <th className="p-2">Costs</th>
                    <th className="p-2">Profit/Loss</th>
                  </tr>
                </thead>
                <tbody>
                  {[1, 2, 3].map((year) => (
                    <tr key={year}>
                      <td className="p-2 text-white">Year {year}</td>
                      <td className="p-2">
                        <Input value={(data[`revenue${year}`] as string) ?? ""} placeholder="₹" onChange={(e) => updateField(`revenue${year}`, e.target.value)} />
                      </td>
                      <td className="p-2">
                        <Input value={(data[`costs${year}`] as string) ?? ""} placeholder="₹" onChange={(e) => updateField(`costs${year}`, e.target.value)} />
                      </td>
                      <td className="p-2">
                        <Input value={(data[`profit${year}`] as string) ?? ""} placeholder="₹" disabled />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <TextField label="Key Assumptions" id="assumptions" value={data.assumptions as string} onChange={updateField} placeholder="List key assumptions behind your projections..." />
          </>
        )}

        {currentSection === "team" && (
          <>
            <SectionHeader title="Team" hint="Who is building this company?" />
            {teamMembers.map((member, index) => (
              <div key={index} className="space-y-2 rounded-xl border border-border p-4">
                <h3 className="font-medium text-white">{index === 0 ? "Founder/Co-Founder 1" : `Team Member ${index + 1}`}</h3>
                <Input
                  placeholder="Name"
                  value={member.name}
                  onChange={(e) => {
                    const next = [...teamMembers];
                    const current = next[index] ?? { name: "", role: "", bio: "" };
                    next[index] = { ...current, name: e.target.value };
                    setTeamMembers(next);
                  }}
                />
                <Input
                  placeholder="Role/Title"
                  value={member.role}
                  onChange={(e) => {
                    const next = [...teamMembers];
                    const current = next[index] ?? { name: "", role: "", bio: "" };
                    next[index] = { ...current, role: e.target.value };
                    setTeamMembers(next);
                  }}
                />
                <Textarea
                  placeholder="Background & Expertise"
                  rows={2}
                  value={member.bio}
                  onChange={(e) => {
                    const next = [...teamMembers];
                    const current = next[index] ?? { name: "", role: "", bio: "" };
                    next[index] = { ...current, bio: e.target.value };
                    setTeamMembers(next);
                  }}
                />
                {index > 0 && (
                  <Button variant="ghost" size="sm" onClick={() => setTeamMembers(teamMembers.filter((_, i) => i !== index))}>
                    Remove
                  </Button>
                )}
              </div>
            ))}
            <Button variant="secondary" size="sm" onClick={() => setTeamMembers([...teamMembers, { name: "", role: "", bio: "" }])}>
              + Add Team Member
            </Button>
            <TextField label="Hiring Plan" id="hiringPlan" value={data.hiringPlan as string} onChange={updateField} placeholder="What roles do you need to hire in the next 12-24 months?" />
            <TextField label="Advisors/Mentors" id="advisors" value={data.advisors as string} onChange={updateField} placeholder="List any advisors or mentors supporting your venture..." />
          </>
        )}

        <div className="rounded-xl border border-primary/20 bg-primary/5 p-4">
          <Button variant="secondary" size="sm" onClick={() => handleAiSuggestion(currentSection)}>
            <Sparkles className="mr-2 h-4 w-4" /> Get AI Suggestions
          </Button>
          {aiOutput && (
            <p className="mt-3 text-sm text-muted-foreground">
              <strong className="text-white">AI Suggestions:</strong>
              <br />
              {aiOutput}
            </p>
          )}
        </div>

        <div className="flex flex-wrap gap-3">
          {prevSection && (
            <Button variant="outline" onClick={() => goToSection(prevSection)}>
              ← Previous
            </Button>
          )}
          {nextSection ? (
            <Button onClick={() => goToSection(nextSection, true)}>
              Next: {businessPlanSections.find((s) => s.id === nextSection)?.label} →
            </Button>
          ) : (
            <Button onClick={handleComplete}>✓ Complete Business Plan</Button>
          )}
        </div>
      </Card>
    </div>
  );
}

function SectionHeader({ title, hint }: { title: string; hint: string }) {
  return (
    <div>
      <h1 className="text-2xl font-semibold text-white">{title}</h1>
      <p className="mt-1 text-sm text-muted-foreground">{hint}</p>
    </div>
  );
}

function Field({
  label,
  id,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  id: string;
  value?: string;
  onChange: (key: string, value: string) => void;
  placeholder?: string;
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="text-sm font-medium text-white">
        {label}
      </label>
      <Input id={id} value={value ?? ""} placeholder={placeholder} onChange={(e) => onChange(id, e.target.value)} />
    </div>
  );
}

function TextField({
  label,
  id,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  id: string;
  value?: string;
  onChange: (key: string, value: string) => void;
  placeholder?: string;
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="text-sm font-medium text-white">
        {label}
      </label>
      <Textarea id={id} rows={3} value={value ?? ""} placeholder={placeholder} onChange={(e) => onChange(id, e.target.value)} />
    </div>
  );
}

function CheckboxGroup({
  label,
  options,
  selected,
  onToggle,
}: {
  label: string;
  options: Array<{ value: string; label: string }>;
  selected: string[];
  onToggle: (value: string) => void;
}) {
  return (
    <div className="space-y-2">
      <p className="text-sm font-medium text-white">{label}</p>
      <div className="grid gap-2 sm:grid-cols-2">
        {options.map((opt) => (
          <label key={opt.value} className="flex items-center gap-2 text-sm text-muted-foreground">
            <input type="checkbox" checked={selected.includes(opt.value)} onChange={() => onToggle(opt.value)} />
            {opt.label}
          </label>
        ))}
      </div>
    </div>
  );
}
