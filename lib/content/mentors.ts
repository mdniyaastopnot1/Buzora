export type MentorProfile = {
  id: number;
  name: string;
  title: string;
  industry: string[];
  expertise: string[];
  stage: string[];
  bio: string;
  experience: string;
  companies: string[];
};

export const mentorDatabase: MentorProfile[] = [
  {
    id: 1,
    name: "Priya Sharma",
    title: "Ex-Flipkart VP | E-commerce Expert",
    industry: ["ecommerce", "tech"],
    expertise: ["fundraising", "product", "growth"],
    stage: ["mvp", "launched", "growth"],
    bio: "15 years scaling e-commerce businesses. Raised $50M+ in funding. Helped 30+ startups go from idea to Series A.",
    experience: "15 years",
    companies: ["Flipkart", "Amazon India"],
  },
  {
    id: 2,
    name: "Rahul Mehta",
    title: "FinTech Founder | Angel Investor",
    industry: ["fintech", "tech"],
    expertise: ["fundraising", "legal", "product"],
    stage: ["idea", "mvp", "launched"],
    bio: "Built and sold 2 FinTech startups. Active angel investor with 20+ portfolio companies. Expert in regulatory compliance.",
    experience: "12 years",
    companies: ["PayU", "Pine Labs"],
  },
  {
    id: 3,
    name: "Ananya Krishnan",
    title: "Growth Hacker | Marketing Strategist",
    industry: ["marketing", "tech", "ecommerce"],
    expertise: ["marketing", "sales", "growth"],
    stage: ["launched", "growth"],
    bio: "Grew 5 startups from 0 to 1M users. Expertise in viral marketing, SEO, and paid acquisition strategies.",
    experience: "10 years",
    companies: ["Razorpay", "CRED"],
  },
  {
    id: 4,
    name: "Vikram Patel",
    title: "Healthcare Innovation Leader",
    industry: ["healthcare", "tech"],
    expertise: ["product", "legal", "fundraising"],
    stage: ["idea", "mvp"],
    bio: "20 years in healthcare tech. Built India's first telemedicine platform. Deep knowledge of healthcare regulations.",
    experience: "20 years",
    companies: ["Practo", "1mg"],
  },
  {
    id: 5,
    name: "Sneha Reddy",
    title: "EdTech Pioneer | Curriculum Designer",
    industry: ["education", "tech"],
    expertise: ["product", "marketing", "hiring"],
    stage: ["idea", "mvp", "launched"],
    bio: "Founded 2 successful EdTech startups. Expert in creating engaging learning experiences and teacher training.",
    experience: "8 years",
    companies: ["BYJU'S", "Unacademy"],
  },
  {
    id: 6,
    name: "Arjun Singh",
    title: "Food Industry Veteran | Cloud Kitchen Expert",
    industry: ["food", "ecommerce"],
    expertise: ["sales", "product", "hiring"],
    stage: ["mvp", "launched", "growth"],
    bio: "Built India's largest cloud kitchen network. 100+ restaurants launched. Expert in food supply chain and operations.",
    experience: "14 years",
    companies: ["Swiggy", "Zomato"],
  },
  {
    id: 7,
    name: "Kavya Nair",
    title: "Legal & Compliance Expert",
    industry: ["tech", "fintech", "healthcare"],
    expertise: ["legal", "fundraising"],
    stage: ["idea", "mvp", "launched"],
    bio: "Corporate lawyer specializing in startup law. Helped 100+ startups with incorporation, funding rounds, and IP protection.",
    experience: "12 years",
    companies: ["Khaitan & Co", "AZB Partners"],
  },
  {
    id: 8,
    name: "Rohan Gupta",
    title: "Product Management Leader",
    industry: ["tech", "ecommerce", "fintech"],
    expertise: ["product", "hiring", "growth"],
    stage: ["mvp", "launched", "growth"],
    bio: "Led product teams at top Indian unicorns. Expert in building 0-to-1 products and hiring rockstar teams.",
    experience: "11 years",
    companies: ["Ola", "PhonePe"],
  },
];

export const industryOptions = [
  { value: "tech", label: "Technology" },
  { value: "fintech", label: "FinTech" },
  { value: "ecommerce", label: "E-Commerce" },
  { value: "healthcare", label: "Healthcare" },
  { value: "education", label: "EdTech" },
  { value: "food", label: "Food & Beverage" },
  { value: "marketing", label: "Digital Marketing" },
  { value: "other", label: "Other" },
];

export const stageOptions = [
  { value: "idea", label: "Just an Idea" },
  { value: "mvp", label: "Building MVP" },
  { value: "launched", label: "Launched" },
  { value: "growth", label: "Scaling/Growth" },
];

export const helpOptions = [
  { value: "fundraising", label: "Fundraising" },
  { value: "product", label: "Product Development" },
  { value: "marketing", label: "Marketing Strategy" },
  { value: "legal", label: "Legal & Compliance" },
  { value: "hiring", label: "Team Building" },
  { value: "sales", label: "Sales & Growth" },
];

export function calculateMentorMatches(
  industry: string,
  stage: string,
  helpNeeded: string[],
): Array<MentorProfile & { matchScore: number }> {
  return mentorDatabase
    .map((mentor) => {
      let score = 0;
      if (mentor.industry.includes(industry)) score += 40;
      if (mentor.stage.includes(stage)) score += 30;
      const expertiseMatches = helpNeeded.filter((need) => mentor.expertise.includes(need)).length;
      score += (expertiseMatches / helpNeeded.length) * 30;
      return { ...mentor, matchScore: Math.round(score) };
    })
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, 6);
}
