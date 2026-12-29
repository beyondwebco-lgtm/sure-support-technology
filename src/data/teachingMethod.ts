export interface DailyStep {
  step: string;
  label: string;
  description: string;
}

export interface MethodPillar {
  title: string;
  description: string;
}

export const teachingMethodData = {
  eyebrow: "Teaching & Interviews",
  heading: "How we teach and prepare you for interviews",
  subheading: "Don't just listen. Learn to explain.",
  intro:
    "This course is built for practical, confidence-based learning. It is a real interview preparation journey.",
  dailyStructure: [
    {
      step: "Step 1",
      label: "Today",
      description: "the trainer teaches a topic.",
    },
    {
      step: "Step 2",
      label: "Next session",
      description: "you explain that topic back to the trainer on a video call.",
    },
    {
      step: "Step 3",
      label: "Repeat",
      description: "each topic builds your confidence a little more.",
    },
  ] satisfies DailyStep[],
  pillars: [
    {
      title: "Confidence",
      description:
        "You get used to speaking about technical topics and improve your tone.",
    },
    {
      title: "Presentation",
      description:
        "Your eye contact, explanation skills and presentation style improve.",
    },
    {
      title: "Interview attitude",
      description: "You develop the attitude an interview needs.",
    },
  ] satisfies MethodPillar[],
  focusHeading: "What we focus on",
  focusItems: [
    "Understanding a concept and also explaining it",
    "Preparing from an interview point of view throughout the course",
    "What interviewers ask, from a trainer who has conducted 70–80 interviews",
    "Resume writing, LinkedIn headline and presentation style, covered in live sessions",
  ],
  bankingHeading: "Why the banking domain?",
  bankingDescription:
    "Banking applications need continuous support, so requirements for support staff keep coming up.",
  logCaption: "Explain how you found an error in a log",
  interviewPrepHeading: "Interview preparation and placement assistance",
  interviewPrepItems: [
    "Technical interview questions",
    "HR interview preparation",
    "Resume preparation",
    "LinkedIn profile improvement",
    "Mock interview sessions",
    "Communication and presentation skills",
    "Real-time scenario-based questions",
    "Interview feedback",
  ],
  placementCalloutHeading: "Placement support after your mock interview",
  placementCalloutBody:
    "Students who successfully complete the mock interview are eligible for placement support. Separate commercial placement charges apply. Ask us for the charges and written terms before you pay.",
  placementCalloutNote:
    "Selection depends on the employer and your performance.",
  incidentCaption: "Practise real-time incident questions",
} as const;
