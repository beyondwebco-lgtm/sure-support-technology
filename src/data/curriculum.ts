export interface CurriculumModule {
  number: string;
  title: string;
  category:
    | "Foundations"
    | "Monitoring & Operations"
    | "Troubleshooting & Technical"
    | "Career & Communication";
  summary: string;
  topics: string[];
}

export const curriculumModules: CurriculumModule[] = [
  {
    number: "01",
    title: "Application Support Fundamentals",
    category: "Foundations",
    summary:
      "Core concepts of keeping enterprise software reliable, available and aligned with business operations.",
    topics: [],
  },
  {
    number: "02",
    title: "SDLC & Environments",
    category: "Foundations",
    summary:
      "Understanding the Software Development Life Cycle and how development, testing, staging and production environments operate.",
    topics: [],
  },
  {
    number: "03",
    title: "Application Architecture",
    category: "Foundations",
    summary:
      "How frontend, backend, API layers, middleware and databases interact inside modern enterprise applications.",
    topics: [],
  },
  {
    number: "04",
    title: "Banking & Payment Flow",
    category: "Foundations",
    summary:
      "Overview of transaction lifecycles and operational workflows common across banking and payment systems.",
    topics: [],
  },
  {
    number: "05",
    title: "Application Support Roles & Responsibilities",
    category: "Foundations",
    summary:
      "Day-to-day duties, shift handovers, SLA awareness and escalation structures across L1, L2 and L3 support teams.",
    topics: [],
  },
  {
    number: "06",
    title: "Monitoring Tools",
    category: "Monitoring & Operations",
    summary:
      "Real-time visibility into application health, performance bottlenecks and infrastructure dashboards.",
    topics: ["Dynatrace", "AppDynamics", "Grafana"],
  },
  {
    number: "07",
    title: "ITIL & Service Management",
    category: "Monitoring & Operations",
    summary:
      "Structured IT service management frameworks covering incident, problem, change and knowledge processes.",
    topics: [
      "Incident Management",
      "Problem Management",
      "Change Management",
      "Knowledge Management",
    ],
  },
  {
    number: "08",
    title: "Ticketing Tools",
    category: "Monitoring & Operations",
    summary:
      "Managing issue queues, tracking ticket lifecycles, documentation quality and stakeholder updates.",
    topics: ["Jira", "Salesforce"],
  },
  {
    number: "09",
    title: "Log Analysis Tools",
    category: "Monitoring & Operations",
    summary:
      "Searching, correlating and interpreting centralized application and infrastructure logs during live issues.",
    topics: ["Datadog", "Sumo Logic"],
  },
  {
    number: "10",
    title: "Troubleshooting & Exception Handling",
    category: "Troubleshooting & Technical",
    summary:
      "Methodical diagnosis of application errors, runtime exceptions and recurring operational incidents.",
    topics: [],
  },
  {
    number: "11",
    title: "Database & SQL: Basic to Advanced",
    category: "Troubleshooting & Technical",
    summary:
      "Comprehensive relational database skills from foundational querying to procedural logic and optimization concepts.",
    topics: ["SQL", "PL/SQL", "Stored Procedures", "Indexes", "Views"],
  },
  {
    number: "12",
    title: "Linux & Shell Scripting",
    category: "Troubleshooting & Technical",
    summary:
      "Essential command-line operations for navigating servers, inspecting logs, managing permissions and monitoring resources.",
    topics: [
      "Listing files and directories",
      "Creating and removing files",
      "Reading and editing files",
      "Renaming files",
      "Searching for files",
      "Viewing log files using Head and Tail",
      "File permissions and ownership",
      "System information and resource usage",
      "Shell Scripting",
      "Cron Jobs Scheduling",
    ],
  },
  {
    number: "13",
    title: "REST API Concepts",
    category: "Troubleshooting & Technical",
    summary:
      "Understanding HTTP methods, status codes, JSON payloads and API troubleshooting in integrated systems.",
    topics: [],
  },
  {
    number: "14",
    title: "Metrics & Reporting",
    category: "Career & Communication",
    summary:
      "Tracking operational indicators, preparing clear incident summaries and communicating status effectively.",
    topics: [],
  },
  {
    number: "15",
    title: "Professional Communication Skills",
    category: "Career & Communication",
    summary:
      "Building clear written and verbal communication suited for cross-functional IT teams, stakeholders and interviews.",
    topics: [],
  },
];
