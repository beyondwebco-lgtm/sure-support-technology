export interface TrainingProgram {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  slug: string;
  iconName: "coffee" | "layers" | "terminal" | "database";
  description: string;
  focusAreas: string[];
  idealFor: string;
  curriculumHref: string;
  relatedModuleNumbers: string[];
}

export const trainingPrograms: TrainingProgram[] = [
  {
    id: "java-application-support",
    number: "01",
    title: "Java Application Support Training",
    shortTitle: "Java Application Support",
    slug: "java-application-support",
    iconName: "coffee",
    description:
      "Develop skills required to understand, monitor and troubleshoot Java-based enterprise applications, analyze application logs and understand production support environments.",
    focusAreas: [
      "Java enterprise application architecture & request lifecycle",
      "Application log inspection and exception handling fundamentals",
      "Production environment monitoring with observability tools",
      "Incident triage, root-cause thinking and escalation workflows",
      "REST API concepts, SQL verification and Linux server checks",
    ],
    idealFor:
      "Learners looking to build practical production support capabilities for Java-based enterprise platforms.",
    curriculumHref: "/curriculum?module=03#module-03",
    relatedModuleNumbers: ["01", "02", "03", "04", "06", "09", "10", "13"],
  },
  {
    id: "application-support",
    number: "02",
    title: "Application Support Training",
    shortTitle: "Application Support",
    slug: "application-support",
    iconName: "layers",
    description:
      "Learn application monitoring, incident management, troubleshooting, ticketing systems, service management and enterprise application support responsibilities.",
    focusAreas: [
      "Application support roles, responsibilities & banking/payment flows",
      "SDLC, deployment environments and release coordination",
      "ITIL & service management principles in enterprise operations",
      "Ticketing workflows using Jira and Salesforce",
      "Monitoring, metrics, reporting and professional communication",
    ],
    idealFor:
      "Aspiring IT operations and application support professionals preparing for enterprise support roles.",
    curriculumHref: "/curriculum?module=01#module-01",
    relatedModuleNumbers: ["01", "02", "04", "05", "06", "07", "08", "14", "15"],
  },
  {
    id: "complete-linux",
    number: "03",
    title: "Complete Linux Training",
    shortTitle: "Complete Linux",
    slug: "complete-linux",
    iconName: "terminal",
    description:
      "Gain practical knowledge of Linux commands, file management, permissions, shell scripting, system monitoring and resource management.",
    focusAreas: [
      "Navigating directories, creating, removing and renaming files",
      "Reading, editing and searching files across server environments",
      "Log file inspection using head and tail commands",
      "File permissions, ownership and access control fundamentals",
      "System information, resource monitoring and shell scripting basics",
    ],
    idealFor:
      "Students and working professionals aiming to gain confident command-line fluency for server and application support.",
    curriculumHref: "/curriculum?module=12#module-12",
    relatedModuleNumbers: ["09", "10", "12"],
  },
  {
    id: "sql-training",
    number: "04",
    title: "SQL Training",
    shortTitle: "SQL Training",
    slug: "sql-training",
    iconName: "database",
    description:
      "Develop foundational and advanced database skills, including SQL queries, PL/SQL, stored procedures, indexes and views.",
    focusAreas: [
      "Core SQL querying, filtering, joins and aggregations",
      "Data validation and backend troubleshooting workflows",
      "PL/SQL programming fundamentals for enterprise databases",
      "Designing and working with stored procedures",
      "Performance-focused use of indexes and database views",
    ],
    idealFor:
      "Beginners and aspiring support analysts who need strong relational database and Oracle/PL/SQL skills.",
    curriculumHref: "/curriculum?module=11#module-11",
    relatedModuleNumbers: ["10", "11", "14"],
  },
];

export const enquiryProgramOptions = [
  "Java Application Support Training",
  "Application Support Training",
  "Complete Linux Training",
  "SQL Training",
  "Other Enquiry",
] as const;
