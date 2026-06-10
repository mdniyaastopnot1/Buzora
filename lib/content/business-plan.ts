export const businessPlanSections = [
  { id: "executive", label: "Executive Summary" },
  { id: "problem", label: "Problem Statement" },
  { id: "solution", label: "Solution" },
  { id: "market", label: "Market Analysis" },
  { id: "business-model", label: "Business Model" },
  { id: "marketing", label: "Marketing Strategy" },
  { id: "financial", label: "Financial Projections" },
  { id: "team", label: "Team" },
] as const;

export type BusinessPlanSectionId = (typeof businessPlanSections)[number]["id"];

export const aiSuggestions: Record<BusinessPlanSectionId, string> = {
  executive:
    "Consider making your mission statement action-oriented and specific. Instead of \"help people,\" try \"empower 1 million students to launch successful startups by 2028.\" Your vision should paint a vivid picture of the future you're creating.",
  problem:
    "Quantify the problem with specific data. How many hours/money do people lose? What's the emotional impact? Use the \"Before/After\" framework to show the transformation your solution provides.",
  solution:
    "Focus on benefits, not features. Instead of \"AI-powered matching,\" say \"Find your perfect mentor in 60 seconds.\" Make sure your UVP answers: \"Why now? Why you? Why should I care?\"",
  market:
    "Use the TAM-SAM-SOM framework. Be realistic about your SOM (what you can actually capture in 3-5 years). Research shows most startups overestimate by 5-10x. Back your numbers with credible sources.",
  "business-model":
    "Your LTV should be at least 3x your CAC. If not, your unit economics won't work. Consider multiple revenue streams but start with one that's easy to execute and scales.",
  marketing:
    "Focus on 2-3 channels max to start. The riches are in the niches. Example: If targeting college students, Instagram + college ambassador program might work better than spreading thin across 8 channels.",
  financial:
    "Be conservative with revenue projections and generous with cost estimates. Investors expect startups to miss their first projections by 30-50%. Show multiple scenarios: best case, realistic, worst case.",
  team:
    "Highlight what makes your team uniquely qualified to solve THIS problem. Domain expertise > fancy degrees. Show complementary skills (tech + business + domain expert = dream team).",
};

export const revenueModelOptions = [
  { value: "subscription", label: "Subscription" },
  { value: "transaction", label: "Transaction Fee" },
  { value: "marketplace", label: "Marketplace Commission" },
  { value: "saas", label: "SaaS (Per seat/Per feature)" },
  { value: "advertising", label: "Advertising" },
  { value: "freemium", label: "Freemium" },
  { value: "ecommerce", label: "E-commerce" },
  { value: "other", label: "Other" },
];

export const marketingChannelOptions = [
  { value: "social", label: "Social Media" },
  { value: "content", label: "Content Marketing" },
  { value: "seo", label: "SEO" },
  { value: "paid", label: "Paid Ads" },
  { value: "email", label: "Email Marketing" },
  { value: "influencer", label: "Influencer Marketing" },
  { value: "partnership", label: "Partnerships" },
  { value: "events", label: "Events & Webinars" },
];

export const fundingSourceOptions = [
  { value: "bootstrapped", label: "Bootstrapped" },
  { value: "friends", label: "Friends & Family" },
  { value: "angel", label: "Angel Investors" },
  { value: "vc", label: "Venture Capital" },
  { value: "loan", label: "Bank Loan" },
  { value: "grants", label: "Government Grants" },
];

export const STORAGE_KEY = "buzora-business-plan";
