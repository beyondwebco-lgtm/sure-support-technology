export interface HighlightCard {
  id: string;
  title: string;
  description: string;
  iconName:
    | "award"
    | "briefcase"
    | "wrench"
    | "activity"
    | "trendingUp"
    | "compass"
    | "checkCircle"
    | "cpu"
    | "messageSquare"
    | "shieldCheck";
}

export const heroHighlights = [
  "10+ Years of Experience",
  "Industry-Oriented Curriculum",
  "Placement Assistance",
  "Practical Technical Training",
] as const;

export const whyChooseUsCards: HighlightCard[] = [
  {
    id: "experience",
    title: "10+ Years of Experience",
    description:
      "Structured IT training backed by over a decade of experience preparing learners for application support environments.",
    iconName: "award",
  },
  {
    id: "industry-oriented",
    title: "Industry-Oriented Training",
    description:
      "Every module aligns with the real responsibilities, workflows and expectations of enterprise IT operations teams.",
    iconName: "briefcase",
  },
  {
    id: "practical-learning",
    title: "Practical Technical Learning",
    description:
      "Hands-on focus on troubleshooting, log reading, Linux commands, SQL queries and REST APIs rather than abstract theory alone.",
    iconName: "wrench",
  },
  {
    id: "enterprise-tools",
    title: "Enterprise Tools Exposure",
    description:
      "Structured familiarity with monitoring, ticketing and log analysis platforms widely used in production support.",
    iconName: "activity",
  },
  {
    id: "professional-skills",
    title: "Professional Skill Development",
    description:
      "Emphasis on incident reporting, metrics awareness and clear workplace communication across technical teams.",
    iconName: "trendingUp",
  },
  {
    id: "placement-assistance",
    title: "Placement Assistance",
    description:
      "Dedicated guidance to help learners translate technical training into structured career readiness and job applications.",
    iconName: "compass",
  },
];

export const placementHighlights: { title: string; description: string }[] = [
  {
    title: "Technical knowledge development",
    description:
      "Strengthening core understanding across application architecture, Linux servers, databases and REST APIs.",
  },
  {
    title: "Application support role preparation",
    description:
      "Familiarity with SDLC environments, ITIL workflows, ticketing queues and daily L1/L2 support routines.",
  },
  {
    title: "Troubleshooting skills",
    description:
      "Building methodical approaches to reading logs, isolating exceptions and investigating production issues.",
  },
  {
    title: "Professional communication",
    description:
      "Practicing clear incident updates, structured reporting and confident technical discussions.",
  },
  {
    title: "Career guidance",
    description:
      "Helping learners understand IT support career paths and focus their preparation effectively.",
  },
  {
    title: "Placement assistance",
    description:
      "Support focused on career readiness and connecting trained learners with relevant interview preparation.",
  },
];
