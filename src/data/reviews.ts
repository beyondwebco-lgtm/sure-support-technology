export interface StudentReview {
  id: string;
  name: string;
  initials: string;
  photoUrl?: string | null;
  rating: number; // 1 to 5
  program: string;
  quote: string;
  /**
   * Set to true for sample entries used only to preview carousel layout during development.
   * Entries marked `isPlaceholder: true` are automatically hidden in production builds.
   */
  isPlaceholder?: boolean;
}

/**
 * Student Reviews Configuration
 * -----------------------------
 * Add ONLY genuine, verified student reviews here with `isPlaceholder: false` (or omit the field).
 * Do NOT publish placeholder or fabricated reviews to production.
 */
export const studentReviews: StudentReview[] = [
  {
    id: "placeholder-1",
    name: "Sample Student Name",
    initials: "SS",
    photoUrl: null,
    rating: 5,
    program: "Java Application Support Training",
    quote:
      "Development placeholder only. Replace this entry with a genuine, verified student review in src/data/reviews.ts before publishing.",
    isPlaceholder: true,
  },
  {
    id: "placeholder-2",
    name: "Sample Learner Name",
    initials: "SL",
    photoUrl: null,
    rating: 5,
    program: "Application Support Training",
    quote:
      "Development placeholder only. This card demonstrates the carousel layout, swipe controls and typography and is automatically hidden in production.",
    isPlaceholder: true,
  },
  {
    id: "placeholder-3",
    name: "Sample Graduate Name",
    initials: "SG",
    photoUrl: null,
    rating: 5,
    program: "Complete Linux Training",
    quote:
      "Development placeholder only. Authentic feedback submitted by enrolled students can be added cleanly to this configuration file.",
    isPlaceholder: true,
  },
];

export function getVisibleReviews(): {
  reviews: StudentReview[];
  isShowingPlaceholders: boolean;
} {
  const verified = studentReviews.filter((review) => !review.isPlaceholder);
  if (verified.length > 0) {
    return { reviews: verified, isShowingPlaceholders: false };
  }

  // Strictly hide placeholder entries in production builds
  if (process.env.NODE_ENV !== "production") {
    return { reviews: studentReviews, isShowingPlaceholders: true };
  }

  return { reviews: [], isShowingPlaceholders: false };
}
