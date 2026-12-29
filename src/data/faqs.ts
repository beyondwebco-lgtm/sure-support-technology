export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  extraParagraphs?: string[];
  bullets?: { label: string; value: string }[];
  note?: string;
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
      "No, prior technical knowledge is not required. This course is designed to teach everything from scratch, starting with the basics. Students from any educational background, including BA, BCom, BSc, MSc, BCA, and other streams, are welcome to join. You will learn all the required technical concepts step by step throughout the course.",
  },
  {
    id: "career-gap",
    question: "Can I join if I have a career gap?",
    answer:
      "Yes. The course is for freshers, people with a gap, and those already in the field who want to upskill.",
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
      "Candidates who successfully complete the training and clear the mock interview are eligible for placement support.",
    extraParagraphs: [
      "If you already have the required technical knowledge and are looking for direct placement opportunities, you are also welcome to apply. Simply complete the enquiry form and attend one free mock interview with our trainer. If your performance meets our expectations, we can proceed with your profile for direct placement opportunities.",
    ],
    note: "Please note: Separate commercial placement charges apply. Kindly ask us for the applicable charges and review the written terms and conditions before making any payment.",
  },
  {
    id: "fees-timings-duration",
    question: "How can I enquire about fees, batch timings and course duration?",
    answer:
      "Course fees, upcoming batch timings and exact program durations are not published online. Please submit an enquiry through our Contact page or visit our Sanpada, Navi Mumbai office to receive current details directly from our team.",
  },
  {
    id: "salary-expectations",
    question:
      "What salary can a fresher, 2+ years, or 4+ years of experience candidate expect?",
    answer:
      "Salary depends on the candidate's skills, interview performance, experience, and the hiring company. Approximate salary ranges are:",
    bullets: [
      { label: "Fresher / 1 Year Experience", value: "₹1.8–3 LPA" },
      { label: "2+ Years Experience", value: "₹5–10 LPA" },
      { label: "4+ Years Experience", value: "₹10–15 LPA" },
    ],
    note: "These are indicative salary ranges, not guaranteed packages. Actual offers may vary depending on the company and candidate's skill set.",
  },
  {
    id: "location",
    question: "Where is SureSupport Technology located?",
    answer:
      "SureSupport Technology is located at C Wing, ShivTriveni Galleria, 504, Near Navbharat Press, Sector 8, Sanpada, Navi Mumbai, Maharashtra – 400705.",
  },
];
