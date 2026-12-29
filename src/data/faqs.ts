export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const faqs: FaqItem[] = [
  {
    id: "who-can-join",
    question: "Who can join the training programs?",
    answer:
      "The programs are designed for aspiring IT professionals looking to build practical skills in application support, Linux, SQL and enterprise IT operations. For specific eligibility guidance based on your academic or professional background, please contact SureSupport Technology directly.",
  },
  {
    id: "application-support-topics",
    question: "What topics are covered in Application Support Training?",
    answer:
      "Our structured 15-module curriculum covers application support fundamentals, SDLC and environments, application architecture, banking and payment flows, support roles and responsibilities, monitoring tools, ITIL and service management, ticketing tools, log analysis tools, troubleshooting and exception handling, SQL and PL/SQL, Linux and shell scripting, REST API concepts, metrics and reporting, and professional communication skills.",
  },
  {
    id: "prior-knowledge",
    question: "Is prior technical knowledge required?",
    answer:
      "Different programs and modules build from foundational concepts into enterprise workflows. Because suitability depends on the specific program you choose, please reach out to SureSupport Technology so our team can guide you based on your current background.",
  },
  {
    id: "monitoring-ticketing-tools",
    question: "What monitoring and ticketing tools are covered?",
    answer:
      "The curriculum covers monitoring tools including Dynatrace, AppDynamics and Grafana; log analysis tools including Datadog and Sumo Logic; and ticketing tools including Jira and Salesforce. Mention of these tools indicates curriculum coverage only and does not imply official partnerships or certifications.",
  },
  {
    id: "linux-and-sql",
    question: "Does the training include Linux and SQL?",
    answer:
      "Yes. Both Linux & Shell Scripting and Database & SQL (including PL/SQL, stored procedures, indexes and views) are core parts of the structured curriculum and are also offered as focused training programs.",
  },
  {
    id: "placement-assistance",
    question: "Do you provide placement assistance?",
    answer:
      "Yes, SureSupport Technology provides placement assistance aimed at helping students prepare for enterprise IT opportunities through technical training, role readiness, troubleshooting skills, communication development and career guidance. We do not make placement guarantees or claim specific hiring outcomes.",
  },
  {
    id: "fees-timings-duration",
    question: "How can I enquire about fees, batch timings and course duration?",
    answer:
      "Course fees, upcoming batch timings and exact program durations are not published online. Please submit an enquiry through our Contact page or visit our Sanpada, Navi Mumbai office to receive current details directly from our team.",
  },
  {
    id: "location",
    question: "Where is SureSupport Technology located?",
    answer:
      "SureSupport Technology is located at C Wing, ShivTriveni Galleria, 504, Near Navbharat Press, Sector 8, Sanpada, Navi Mumbai, Maharashtra – 400705.",
  },
];
