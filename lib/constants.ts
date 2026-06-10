import { Brain, Briefcase, Building2, Calendar, Compass, Globe, GraduationCap, LayoutDashboard, Lightbulb, MessageSquare, Rocket, ShieldCheck, Sparkles, Users, Wallet } from "lucide-react";

export const appName = "Buzora";
export const companyName = "Fallix";
export const mission = "To empower anyone with an idea to build, grow, and scale a successful startup.";

export const roles = [
  "Founder",
  "Co-Founder",
  "Investor",
  "Mentor",
  "Student",
  "Freelancer",
] as const;

export const plans = [
  { name: "Free", price: "$0/mo", description: "Basic profile, community access, 3 ideas" },
  { name: "Founder Pro", price: "$29/mo", description: "AI tools, advanced networking, all communities" },
  { name: "Startup Premium", price: "$79/mo", description: "Team workspace, OS, analytics" },
  { name: "Investor Plan", price: "$149/mo", description: "Startup discovery, deal flow tools" },
  { name: "Mentor Plan", price: "$49/mo", description: "Session management, marketplace listing" },
  { name: "Enterprise", price: "Custom", description: "Incubator management, cohort tools" },
];

export const modules = [
  { slug: "dashboard", title: "Dashboard", icon: LayoutDashboard, description: "Role-aware command center with activity, goals, and opportunities." },
  { slug: "ideas", title: "Ideas Hub", icon: Lightbulb, description: "Validate concepts with AI scoring, SWOT, and market research." },
  { slug: "network", title: "Founder Network", icon: Users, description: "Find builders, follow progress, and grow meaningful connections." },
  { slug: "co-founders", title: "Co-Founder Match", icon: Compass, description: "Discover aligned collaborators with compatibility scoring." },
  { slug: "communities", title: "Communities", icon: Globe, description: "Join niche spaces for feedback, resources, and accountability." },
  { slug: "messages", title: "Messaging", icon: MessageSquare, description: "Real-time direct messaging with presence and file sharing." },
  { slug: "workspace", title: "Workspace", icon: Building2, description: "Operate your startup with channels, tasks, docs, and calendars." },
  { slug: "investors", title: "Investor Portal", icon: Wallet, description: "Show traction, submit decks, and track investor interest." },
  { slug: "mentors", title: "Mentor Marketplace", icon: Sparkles, description: "Book high-signal operator sessions and capture follow-up." },
  { slug: "jobs", title: "Jobs", icon: Briefcase, description: "Hire startup talent or apply to mission-driven roles." },
  { slug: "showcase", title: "Showcase", icon: Rocket, description: "Launch products, collect reviews, and climb weekly rankings." },
  { slug: "ai-assistant", title: "AI Assistant", icon: Brain, description: "Generate business plans, GTM strategies, projections, and more." },
  { slug: "academy", title: "Academy", icon: GraduationCap, description: "Learn through courses, templates, and founder playbooks." },
  { slug: "events", title: "Events", icon: Calendar, description: "Run demo days, webinars, meetups, and founder gatherings." },
  { slug: "services", title: "Services", icon: ShieldCheck, description: "Access curated experts across legal, design, finance, and growth." },
];

export const dashboardNav = [
  { href: "/dashboard", label: "Overview" },
  ...modules.map((module) => ({ href: `/${module.slug}`, label: module.title })),
  { href: "/os", label: "Startup OS" },
  { href: "/settings", label: "Settings" },
];

export const testimonials = [
  {
    quote: "Buzora replaced five disconnected tools with one startup operating system.",
    author: "Aisha Malik",
    role: "Founder, Northstar AI",
  },
  {
    quote: "The mentor and investor workflows are structured enough for serious deal flow.",
    author: "Daniel Park",
    role: "Partner, Apex Ventures",
  },
  {
    quote: "The AI validator pushed our thinking further in twenty minutes than a week of guessing.",
    author: "Meera Shah",
    role: "Solo Founder",
  },
];
