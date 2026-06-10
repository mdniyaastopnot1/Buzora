export const pitchModes = [
  {
    id: "elevator" as const,
    title: "Elevator Pitch",
    icon: "⚡",
    duration: "30 seconds",
    description: "Perfect for quick introductions",
    maxSeconds: 30,
  },
  {
    id: "investor" as const,
    title: "Investor Pitch",
    icon: "💼",
    duration: "5 minutes",
    description: "Pitch to potential investors",
    maxSeconds: 300,
  },
  {
    id: "demo" as const,
    title: "Demo Day",
    icon: "🚀",
    duration: "3 minutes",
    description: "Showcase your product",
    maxSeconds: 180,
  },
];

export type PitchModeId = (typeof pitchModes)[number]["id"];

export const pitchTips = [
  "Start with a hook - grab attention in the first 5 seconds",
  "Clearly state the problem you're solving",
  "Show your solution and why it's unique",
  "Demonstrate traction (users, revenue, growth)",
  "Make a clear ask (investment, partnership, etc.)",
  "Maintain eye contact and speak clearly",
];

export const mockPitchFeedback = {
  clarity: 85,
  confidence: 78,
  structure: 82,
  engagement: 75,
  strengths: [
    "Strong opening hook that captures attention",
    "Clear problem statement with relatable examples",
    "Good pacing throughout the pitch",
  ],
  improvements: [
    "Add specific traction metrics (users, revenue, growth rate)",
    "Strengthen the competitive differentiation section",
    "End with a clearer call-to-action",
  ],
  overallScore: 80,
};
