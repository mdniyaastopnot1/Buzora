import { PrismaClient, Plan, Role, StartupStage, EventType, JobType, SubscriptionStatus } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  await prisma.notification.deleteMany();
  await prisma.jobApplication.deleteMany();
  await prisma.job.deleteMany();
  await prisma.pitchDeck.deleteMany();
  await prisma.event.deleteMany();
  await prisma.mentorSession.deleteMany();
  await prisma.mentorProfile.deleteMany();
  await prisma.investorProfile.deleteMany();
  await prisma.communityMember.deleteMany();
  await prisma.postComment.deleteMany();
  await prisma.postLike.deleteMany();
  await prisma.post.deleteMany();
  await prisma.community.deleteMany();
  await prisma.ideaLike.deleteMany();
  await prisma.ideaBookmark.deleteMany();
  await prisma.startupIdea.deleteMany();
  await prisma.workspaceTask.deleteMany();
  await prisma.workspaceChannel.deleteMany();
  await prisma.workspace.deleteMany();
  await prisma.startupMetric.deleteMany();
  await prisma.goal.deleteMany();
  await prisma.startup.deleteMany();
  await prisma.subscription.deleteMany();
  await prisma.account.deleteMany();
  await prisma.session.deleteMany();
  await prisma.user.deleteMany();

  const password = await bcrypt.hash("Password123!", 12);

  const founder = await prisma.user.create({
    data: {
      name: "Fallix Founder",
      email: "founder@buzora.com",
      password,
      role: Role.FOUNDER,
      plan: Plan.STARTUP_PREMIUM,
      bio: "Building category-defining products with ambitious teams.",
      location: "Bangalore, India",
      skills: ["Product", "Growth", "Fundraising"],
      interests: ["AI", "SaaS", "Community"],
      onboardingCompleted: true,
    },
  });

  const mentor = await prisma.user.create({
    data: {
      name: "Mentor Nova",
      email: "mentor@buzora.com",
      password,
      role: Role.MENTOR,
      plan: Plan.MENTOR_PLAN,
      bio: "Go-to-market mentor for early-stage founders.",
      location: "Singapore",
      skills: ["Go-to-market", "Pricing", "B2B Sales"],
      interests: ["SaaS"],
      onboardingCompleted: true,
      mentorProfile: {
        create: {
          expertise: ["GTM", "Growth", "Sales"],
          bio: "12 years helping SaaS teams find product-market fit.",
          hourlyRate: 120,
          availability: { timezone: "Asia/Singapore", slots: ["Tue 14:00", "Thu 10:00"] },
        },
      },
    },
  });

  const investor = await prisma.user.create({
    data: {
      name: "Apex Ventures",
      email: "investor@buzora.com",
      password,
      role: Role.INVESTOR,
      plan: Plan.INVESTOR_PLAN,
      bio: "Backing founder-market fit in frontier software.",
      location: "Dubai, UAE",
      skills: ["Venture", "Portfolio Support"],
      interests: ["AI", "Fintech"],
      onboardingCompleted: true,
      investorProfile: {
        create: {
          fundName: "Apex Seed I",
          investmentRange: "$100k - $1M",
          sectors: ["AI", "Fintech", "Developer Tools"],
          portfolio: { companies: ["Fluxy", "OrbitOS"] },
        },
      },
    },
  });

  const startup = await prisma.startup.create({
    data: {
      name: "Buzora Labs",
      tagline: "The operating system for startup builders.",
      description: "A collaborative ecosystem for founders, talent, mentors, and investors.",
      industry: "SaaS",
      stage: StartupStage.MVP,
      website: "https://buzora.com",
      userId: founder.id,
      teamMembers: [{ name: founder.name, role: "CEO" }],
      funding: 250000,
      workspaces: {
        create: {
          name: "Core Workspace",
          description: "Collaboration hub for the founding team.",
          channels: {
            create: [{ name: "general" }, { name: "product" }, { name: "growth" }],
          },
          tasks: {
            create: [
              { title: "Launch landing page", status: "Done" },
              { title: "Ship AI validator", status: "In Progress" },
            ],
          },
        },
      },
      metrics: {
        create: [
          { metricName: "MRR", metricValue: 4200 },
          { metricName: "Users", metricValue: 1860 },
        ],
      },
      goals: {
        create: [
          { title: "Acquire 500 founders", status: "On Track", progress: 64 },
          { title: "Close 5 mentors", status: "On Track", progress: 80 },
        ],
      },
    },
  });

  await prisma.startupIdea.create({
    data: {
      title: "AI Co-founder Discovery",
      description: "A recommendation engine for founding-team fit.",
      problem: "Founders struggle to identify aligned co-founders.",
      solution: "Use profile graph signals and AI compatibility scoring.",
      targetMarket: "Pre-seed and seed founders globally",
      industry: "AI SaaS",
      stage: StartupStage.IDEA,
      isPublic: true,
      userId: founder.id,
      aiScore: 86,
      swot: {
        strengths: ["Clear pain point", "Strong viral loop"],
        weaknesses: ["Trust barrier"],
        opportunities: ["Global demand"],
        threats: ["Horizontal social networks"],
      },
      marketSize: "$4.2B",
      competitors: ["YC Co-Founder Matching", "CoffeeSpace"],
      suggestions: ["Add trust signals", "Prioritize warm intros"],
    },
  });

  const community = await prisma.community.create({
    data: {
      name: "AI Founders Circle",
      description: "Private network for builders shipping AI products.",
      category: "AI",
      creatorId: founder.id,
      members: {
        create: [{ userId: founder.id }, { userId: mentor.id }, { userId: investor.id }],
      },
    },
  });

  await prisma.post.create({
    data: {
      content: "What is your most effective early-stage distribution channel right now?",
      communityId: community.id,
      authorId: founder.id,
    },
  });

  await prisma.job.create({
    data: {
      startupId: startup.id,
      title: "Founding Full-Stack Engineer",
      description: "Own product architecture across web and AI workflows.",
      type: JobType.FULL_TIME,
      skills: ["Next.js", "TypeScript", "Prisma", "OpenAI"],
      salary: "$60k - $90k + equity",
      remote: true,
    },
  });

  await prisma.event.create({
    data: {
      title: "Buzora Demo Day",
      description: "Monthly showcase of high-potential startups.",
      type: EventType.DEMO_DAY,
      date: new Date(Date.now() + 1000 * 60 * 60 * 24 * 14),
      location: "Online",
      isOnline: true,
      meetingUrl: "https://meet.google.com/demo-buzora",
      organizerId: founder.id,
    },
  });

  await prisma.subscription.create({
    data: {
      userId: founder.id,
      plan: Plan.STARTUP_PREMIUM,
      status: SubscriptionStatus.ACTIVE,
    },
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
