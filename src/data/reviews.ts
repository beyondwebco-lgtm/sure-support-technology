export type ReviewSource = "Google";
export type ReviewType = "written" | "rating_only";
export type PublicationStatus = "published" | "hold_verification";

export interface GoogleReviewEntry {
  id: string;
  reviewerName: string;
  /** Individual star rating only where confirmed on Google; null avoids fabricating per-reviewer ratings. */
  rating: number | null;
  /** Paraphrased summary for written reviews; null for rating-only reviewers (never invent text). */
  summary: string | null;
  source: ReviewSource;
  reviewType: ReviewType;
  publicationStatus: PublicationStatus;
  /** Optional internal note explaining why a review is held pending client verification. */
  holdReason?: string;
  /** Marks summaries that mention personal employment outcomes so a subtle disclaimer is shown. */
  isIndividualOutcome?: boolean;
  /** Highlights curated entries in the homepage carousel. */
  featuredOnHome?: boolean;
}

export const googleReviewsMeta = {
  businessName: "SureSupport Technology",
  sourceUrl: "https://share.google/maqW92KkQ4GsxRZlE",
  placeId: "ChIJxb79FO3B5zsROm3VAuXuyuE",
  overallRating: 5.0,
  ratingOutOf: 5,
  totalReviews: 77,
  dataCheckedDate: "29 December 2026",
  writtenReviewCount: 58,
  ratingOnlyCount: 19,
} as const;

/**
 * Centralized Google Reviews Data (SureSupport Technology)
 * --------------------------------------------------------
 * - Written entries are paraphrased summaries of actual Google reviews, NOT verbatim quotations.
 * - Individual `rating` values remain `null` until individually confirmed on Google.
 * - Reviews mentioning a conflicting business name (Ovitech IT Solution Institute) are marked
 *   `publicationStatus: "hold_verification"` and excluded from public display pending client approval.
 * - Rating-only reviewers have `summary: null` — never generate testimonial text for them.
 */
export const googleReviews: GoogleReviewEntry[] = [
  // --- Written Review Summaries (1–58) ---
  {
    id: "g-01",
    reviewerName: "Rutu",
    rating: null,
    summary:
      "Appreciated the simple explanations and training in Linux, SQL, monitoring and log analysis.",
    source: "Google",
    reviewType: "written",
    publicationStatus: "published",
    featuredOnHome: true,
  },
  {
    id: "g-02",
    reviewerName: "Rahul Bobade",
    rating: null,
    summary:
      "Found the Application Support course informative, with practical scenarios covering SQL, Linux and incident handling.",
    source: "Google",
    reviewType: "written",
    publicationStatus: "published",
    featuredOnHome: true,
  },
  {
    id: "g-03",
    reviewerName: "Abhishek Arjun",
    rating: null,
    summary:
      "Praised the supportive mentor and progression from introductory to advanced technical concepts.",
    source: "Google",
    reviewType: "written",
    publicationStatus: "published",
    featuredOnHome: true,
  },
  {
    id: "g-04",
    reviewerName: "Tushar Nichit",
    rating: null,
    summary:
      "Reported a positive experience with Application Support training.",
    source: "Google",
    reviewType: "written",
    publicationStatus: "published",
  },
  {
    id: "g-05",
    reviewerName: "Hitesh Dudam",
    rating: null,
    summary:
      "Appreciated supportive instruction and doubt clarification.",
    source: "Google",
    reviewType: "written",
    publicationStatus: "hold_verification",
    holdReason:
      "Mentions Ovitech IT Solution Institute; kept unpublished pending client confirmation.",
  },
  {
    id: "g-06",
    reviewerName: "Rahul Thakare",
    rating: null,
    summary:
      "Developed a better understanding of real-world Application Support through Chetan Sir's instruction.",
    source: "Google",
    reviewType: "written",
    publicationStatus: "published",
  },
  {
    id: "g-07",
    reviewerName: "Parmeshwar Nandgave",
    rating: null,
    summary:
      "Praised knowledgeable trainers and beginner-friendly explanations.",
    source: "Google",
    reviewType: "written",
    publicationStatus: "hold_verification",
    holdReason:
      "Mentions Ovitech IT Solution Institute; held pending client verification.",
  },
  {
    id: "g-08",
    reviewerName: "Prayag Malu",
    rating: null,
    summary:
      "Appreciated structured sessions and patient mentoring.",
    source: "Google",
    reviewType: "written",
    publicationStatus: "hold_verification",
    holdReason:
      "Mentions Ovitech IT Solution Institute; held pending client verification.",
  },
  {
    id: "g-09",
    reviewerName: "Aniket Tamboli",
    rating: null,
    summary:
      "Found practical instruction and mock sessions helpful in building confidence.",
    source: "Google",
    reviewType: "written",
    publicationStatus: "published",
    featuredOnHome: true,
  },
  {
    id: "g-10",
    reviewerName: "Vivek Shengale",
    rating: null,
    summary:
      "Appreciated the structured Application Support course and practical industry examples.",
    source: "Google",
    reviewType: "written",
    publicationStatus: "published",
    featuredOnHome: true,
  },
  {
    id: "g-11",
    reviewerName: "Mahesh Mote",
    rating: null,
    summary:
      "Praised Chetan Sir's technical knowledge, supportive attitude and practical sessions.",
    source: "Google",
    reviewType: "written",
    publicationStatus: "published",
  },
  {
    id: "g-12",
    reviewerName: "Tilakchand Patil",
    rating: null,
    summary:
      "Gained a clearer understanding of technical topics through patient teaching.",
    source: "Google",
    reviewType: "written",
    publicationStatus: "published",
  },
  {
    id: "g-13",
    reviewerName: "Devesh Aher",
    rating: null,
    summary:
      "Developed knowledge of troubleshooting, monitoring and operational support processes.",
    source: "Google",
    reviewType: "written",
    publicationStatus: "published",
    featuredOnHome: true,
  },
  {
    id: "g-14",
    reviewerName: "Rupesh Deshmukh",
    rating: null,
    summary:
      "Reported a positive experience attending online Application Support sessions.",
    source: "Google",
    reviewType: "written",
    publicationStatus: "published",
  },
  {
    id: "g-15",
    reviewerName: "Bhushan Badgujar",
    rating: null,
    summary:
      "Found the practical course helpful for beginners and interview preparation.",
    source: "Google",
    reviewType: "written",
    publicationStatus: "published",
  },
  {
    id: "g-16",
    reviewerName: "Vishal Sagar",
    rating: null,
    summary:
      "Appreciated step-by-step instruction and confidence gained through practical examples.",
    source: "Google",
    reviewType: "written",
    publicationStatus: "published",
  },
  {
    id: "g-17",
    reviewerName: "Harish Kamble",
    rating: null,
    summary:
      "Praised the mentor's teaching style and explanations.",
    source: "Google",
    reviewType: "written",
    publicationStatus: "published",
  },
  {
    id: "g-18",
    reviewerName: "Guru B",
    rating: null,
    summary:
      "Appreciated beginner-friendly training and doubt resolution.",
    source: "Google",
    reviewType: "written",
    publicationStatus: "hold_verification",
    holdReason:
      "Mentions Ovitech IT Solution Institute; held pending client verification.",
  },
  {
    id: "g-19",
    reviewerName: "Tushar Funde",
    rating: null,
    summary:
      "Highlighted SQL, Linux, banking support, production support, ticketing and monitoring exposure.",
    source: "Google",
    reviewType: "written",
    publicationStatus: "published",
    featuredOnHome: true,
  },
  {
    id: "g-20",
    reviewerName: "Nitikesh Harde",
    rating: null,
    summary:
      "Reported that a relative found employment after completing training.",
    source: "Google",
    reviewType: "written",
    publicationStatus: "published",
    isIndividualOutcome: true,
  },
  {
    id: "g-21",
    reviewerName: "Rohit Bhambal",
    rating: null,
    summary:
      "Praised the trainers' expertise, practical examples and supportive approach.",
    source: "Google",
    reviewType: "written",
    publicationStatus: "published",
  },
  {
    id: "g-22",
    reviewerName: "Mahesh Putage",
    rating: null,
    summary:
      "Appreciated payment engine, Linux and SQL training.",
    source: "Google",
    reviewType: "written",
    publicationStatus: "published",
  },
  {
    id: "g-23",
    reviewerName: "Niket Jagdale",
    rating: null,
    summary:
      "Found the course approachable despite coming from another professional field.",
    source: "Google",
    reviewType: "written",
    publicationStatus: "published",
  },
  {
    id: "g-24",
    reviewerName: "Shamkant Chavhan",
    rating: null,
    summary:
      "Reported learning SQL, Linux, payment flows and ITIL, and described a personal employment outcome.",
    source: "Google",
    reviewType: "written",
    publicationStatus: "published",
    isIndividualOutcome: true,
  },
  {
    id: "g-25",
    reviewerName: "Ritesh Gund",
    rating: null,
    summary:
      "Appreciated practical banking-domain knowledge and exposure to application support responsibilities.",
    source: "Google",
    reviewType: "written",
    publicationStatus: "published",
    featuredOnHome: true,
  },
  {
    id: "g-26",
    reviewerName: "Aakansha Mohod",
    rating: null,
    summary:
      "Praised patient instruction, organized classes and supportive guidance.",
    source: "Google",
    reviewType: "written",
    publicationStatus: "published",
  },
  {
    id: "g-27",
    reviewerName: "Sushant Kadam",
    rating: null,
    summary:
      "Found practical examples useful for understanding real-world support activities.",
    source: "Google",
    reviewType: "written",
    publicationStatus: "published",
  },
  {
    id: "g-28",
    reviewerName: "Dhanashree Alhat",
    rating: null,
    summary:
      "Appreciated Chetan Sir's knowledge, structured instruction and availability to answer questions.",
    source: "Google",
    reviewType: "written",
    publicationStatus: "published",
  },
  {
    id: "g-29",
    reviewerName: "Vishal Jadhav",
    rating: null,
    summary:
      "Praised the trainer's preparation and practical approach to technical concepts.",
    source: "Google",
    reviewType: "written",
    publicationStatus: "published",
  },
  {
    id: "g-30",
    reviewerName: "Äbhïšhëk Šhïńđë",
    rating: null,
    summary:
      "Recommended practical career-oriented training for learners seeking professional direction.",
    source: "Google",
    reviewType: "written",
    publicationStatus: "published",
  },
  {
    id: "g-31",
    reviewerName: "Vaibhav Salve",
    rating: null,
    summary:
      "Appreciated patient trainers and structured technical learning.",
    source: "Google",
    reviewType: "written",
    publicationStatus: "published",
  },
  {
    id: "g-32",
    reviewerName: "Sandip Borude",
    rating: null,
    summary:
      "Found practical exercises and accessible explanations helpful in building confidence.",
    source: "Google",
    reviewType: "written",
    publicationStatus: "published",
  },
  {
    id: "g-33",
    reviewerName: "Rahul Khose",
    rating: null,
    summary:
      "Praised the trainer's ability to simplify complicated Application Support concepts.",
    source: "Google",
    reviewType: "written",
    publicationStatus: "published",
  },
  {
    id: "g-34",
    reviewerName: "Akash Sonwane",
    rating: null,
    summary:
      "Appreciated training in troubleshooting, incident management and team coordination.",
    source: "Google",
    reviewType: "written",
    publicationStatus: "published",
  },
  {
    id: "g-35",
    reviewerName: "Onkar Mhaske",
    rating: null,
    summary:
      "Reported developing technical and communication skills relevant to Application Support roles.",
    source: "Google",
    reviewType: "written",
    publicationStatus: "published",
  },
  {
    id: "g-36",
    reviewerName: "Shubham Shinde",
    rating: null,
    summary:
      "Found SDLC, environments, ticket lifecycle, Linux and SQL useful for developing IT support fundamentals.",
    source: "Google",
    reviewType: "written",
    publicationStatus: "published",
    featuredOnHome: true,
  },
  {
    id: "g-37",
    reviewerName: "Shubham Golait",
    rating: null,
    summary:
      "Appreciated interactive sessions and confidence gained through industry examples.",
    source: "Google",
    reviewType: "written",
    publicationStatus: "published",
  },
  {
    id: "g-38",
    reviewerName: "Shubham",
    rating: null,
    summary:
      "Praised knowledgeable, patient instruction and helpful doubt clarification.",
    source: "Google",
    reviewType: "written",
    publicationStatus: "published",
  },
  {
    id: "g-39",
    reviewerName: "Sanket Gund",
    rating: null,
    summary:
      "Highlighted SQL, Linux, API debugging, monitoring, ticket handling and professional communication.",
    source: "Google",
    reviewType: "written",
    publicationStatus: "published",
    featuredOnHome: true,
  },
  {
    id: "g-40",
    reviewerName: "Pallavi Pande",
    rating: null,
    summary:
      "Appreciated approachable instruction and support with technical questions.",
    source: "Google",
    reviewType: "written",
    publicationStatus: "published",
  },
  {
    id: "g-41",
    reviewerName: "Sahil Shinde",
    rating: null,
    summary:
      "Recommended the training for developing Application Support fundamentals.",
    source: "Google",
    reviewType: "written",
    publicationStatus: "published",
  },
  {
    id: "g-42",
    reviewerName: "Akanksha Wankhade",
    rating: null,
    summary:
      "Appreciated study resources, mock sessions and the trainer's encouragement.",
    source: "Google",
    reviewType: "written",
    publicationStatus: "published",
  },
  {
    id: "g-43",
    reviewerName: "Tejal Pawar",
    rating: null,
    summary:
      "Praised the training quality, resources and guidance.",
    source: "Google",
    reviewType: "written",
    publicationStatus: "published",
  },
  {
    id: "g-44",
    reviewerName: "Gopal D",
    rating: null,
    summary:
      "Recommended the trainer's supportive approach and industry knowledge.",
    source: "Google",
    reviewType: "written",
    publicationStatus: "published",
  },
  {
    id: "g-45",
    reviewerName: "Kapil Pande",
    rating: null,
    summary:
      "Found the teaching approach effective for understanding technical topics.",
    source: "Google",
    reviewType: "written",
    publicationStatus: "published",
  },
  {
    id: "g-46",
    reviewerName: "Vaibhav Pandit",
    rating: null,
    summary:
      "Appreciated practical training relevant to both beginners and experienced professionals.",
    source: "Google",
    reviewType: "written",
    publicationStatus: "published",
  },
  {
    id: "g-47",
    reviewerName: "Rohit Rk",
    rating: null,
    summary:
      "Reported securing employment after undertaking training following a career break.",
    source: "Google",
    reviewType: "written",
    publicationStatus: "published",
    isIndividualOutcome: true,
  },
  {
    id: "g-48",
    reviewerName: "Shubham Shikare",
    rating: null,
    summary:
      "Reported a positive experience with the IT training and consulting company.",
    source: "Google",
    reviewType: "written",
    publicationStatus: "published",
  },
  {
    id: "g-49",
    reviewerName: "Santosh Hadapad",
    rating: null,
    summary:
      "Praised the trainer's ability to explain complex Application Support concepts.",
    source: "Google",
    reviewType: "written",
    publicationStatus: "published",
  },
  {
    id: "g-50",
    reviewerName: "Prajakta Gandhale",
    rating: null,
    summary:
      "Appreciated step-by-step mentoring for aspiring Support Engineers.",
    source: "Google",
    reviewType: "written",
    publicationStatus: "published",
    featuredOnHome: true,
  },
  {
    id: "g-51",
    reviewerName: "Sandesh Kaningdhwaj",
    rating: null,
    summary:
      "Recommended the practical and informative IT career training.",
    source: "Google",
    reviewType: "written",
    publicationStatus: "published",
  },
  {
    id: "g-52",
    reviewerName: "Swapnil Gedam",
    rating: null,
    summary:
      "Recommended SureSupport Technology for developing Support Engineer skills.",
    source: "Google",
    reviewType: "written",
    publicationStatus: "published",
    featuredOnHome: true,
  },
  {
    id: "g-53",
    reviewerName: "Sayali Mane",
    rating: null,
    summary:
      "Reported improved skills and confidence after training.",
    source: "Google",
    reviewType: "written",
    publicationStatus: "published",
  },
  {
    id: "g-54",
    reviewerName: "Rushikesh Gandhale",
    rating: null,
    summary:
      "Appreciated the development of confidence and practical Application Support skills.",
    source: "Google",
    reviewType: "written",
    publicationStatus: "published",
  },
  {
    id: "g-55",
    reviewerName: "Harshal Khairnar",
    rating: null,
    summary:
      "Expressed a positive opinion of the institute's teaching.",
    source: "Google",
    reviewType: "written",
    publicationStatus: "published",
  },
  {
    id: "g-56",
    reviewerName: "Ravi Rampurkar",
    rating: null,
    summary:
      "Expressed appreciation for the trainer.",
    source: "Google",
    reviewType: "written",
    publicationStatus: "published",
  },
  {
    id: "g-57",
    reviewerName: "Kshitij Patil",
    rating: null,
    summary:
      "Praised clear teaching and enjoyable learning sessions.",
    source: "Google",
    reviewType: "written",
    publicationStatus: "published",
  },
  {
    id: "g-58",
    reviewerName: "Powar Rishabh Dayanand",
    rating: null,
    summary:
      "Reported a positive Application Support training experience.",
    source: "Google",
    reviewType: "written",
    publicationStatus: "published",
  },

  // --- Rating-Only Reviewers (59–77, no written feedback) ---
  { id: "g-59", reviewerName: "Ravi Kumar Korra", rating: null, summary: null, source: "Google", reviewType: "rating_only", publicationStatus: "published" },
  { id: "g-60", reviewerName: "Ramakant Patil", rating: null, summary: null, source: "Google", reviewType: "rating_only", publicationStatus: "published" },
  { id: "g-61", reviewerName: "Subodh Patil", rating: null, summary: null, source: "Google", reviewType: "rating_only", publicationStatus: "published" },
  { id: "g-62", reviewerName: "Sajjan Shaikh", rating: null, summary: null, source: "Google", reviewType: "rating_only", publicationStatus: "published" },
  { id: "g-63", reviewerName: "Piyush Chaudhari", rating: null, summary: null, source: "Google", reviewType: "rating_only", publicationStatus: "published" },
  { id: "g-64", reviewerName: "Pratiksha Dhawale", rating: null, summary: null, source: "Google", reviewType: "rating_only", publicationStatus: "published" },
  { id: "g-65", reviewerName: "Ajinkya 2497", rating: null, summary: null, source: "Google", reviewType: "rating_only", publicationStatus: "published" },
  { id: "g-66", reviewerName: "Yadav Abhishek", rating: null, summary: null, source: "Google", reviewType: "rating_only", publicationStatus: "published" },
  { id: "g-67", reviewerName: "Kadam Dnyaneshwar", rating: null, summary: null, source: "Google", reviewType: "rating_only", publicationStatus: "published" },
  { id: "g-68", reviewerName: "Kiran Hote", rating: null, summary: null, source: "Google", reviewType: "rating_only", publicationStatus: "published" },
  { id: "g-69", reviewerName: "Aditi Jadhav", rating: null, summary: null, source: "Google", reviewType: "rating_only", publicationStatus: "published" },
  { id: "g-70", reviewerName: "Vaibhav Zinjad", rating: null, summary: null, source: "Google", reviewType: "rating_only", publicationStatus: "published" },
  { id: "g-71", reviewerName: "Ashwini Pande", rating: null, summary: null, source: "Google", reviewType: "rating_only", publicationStatus: "published" },
  { id: "g-72", reviewerName: "Vaibhav Shewale", rating: null, summary: null, source: "Google", reviewType: "rating_only", publicationStatus: "published" },
  { id: "g-73", reviewerName: "Diksha Chaugule", rating: null, summary: null, source: "Google", reviewType: "rating_only", publicationStatus: "published" },
  { id: "g-74", reviewerName: "Mangesh Wagh", rating: null, summary: null, source: "Google", reviewType: "rating_only", publicationStatus: "published" },
  { id: "g-75", reviewerName: "Ramesh Borkar", rating: null, summary: null, source: "Google", reviewType: "rating_only", publicationStatus: "published" },
  { id: "g-76", reviewerName: "Mitesh Baisane", rating: null, summary: null, source: "Google", reviewType: "rating_only", publicationStatus: "published" },
  { id: "g-77", reviewerName: "Akshay Shete", rating: null, summary: null, source: "Google", reviewType: "rating_only", publicationStatus: "published" },
];

export function getReviewerInitials(name: string): string {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return "?";
  const first = Array.from(parts[0])[0] ?? "";
  if (parts.length === 1) return first.toUpperCase();
  const last = Array.from(parts[parts.length - 1])[0] ?? "";
  return `${first}${last}`.toUpperCase();
}

export function getPublishedWrittenReviews(): GoogleReviewEntry[] {
  return googleReviews.filter(
    (entry) =>
      entry.reviewType === "written" &&
      entry.publicationStatus === "published" &&
      Boolean(entry.summary)
  );
}

export function getFeaturedReviews(): GoogleReviewEntry[] {
  const published = getPublishedWrittenReviews();
  const featured = published.filter((entry) => entry.featuredOnHome);
  return featured.length > 0 ? featured : published.slice(0, 12);
}

export function getHeldReviewsCount(): number {
  return googleReviews.filter(
    (entry) => entry.publicationStatus === "hold_verification"
  ).length;
}

export function getRatingOnlyReviewsCount(): number {
  return googleReviews.filter((entry) => entry.reviewType === "rating_only").length;
}
