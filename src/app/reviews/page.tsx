import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { googleReviewsMeta } from "@/data/reviews";
import { PageHeader } from "@/components/ui/PageHeader";
import { ReviewsDirectory } from "@/components/sections/ReviewsDirectory";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

export const metadata: Metadata = {
  title: "Google Reviews",
  description: `Read verified Google review summaries for ${siteConfig.name} in Sanpada, Navi Mumbai — rated ${googleReviewsMeta.overallRating.toFixed(1)}/${googleReviewsMeta.ratingOutOf} based on ${googleReviewsMeta.totalReviews} Google reviews.`,
  alternates: {
    canonical: "/reviews",
  },
  openGraph: {
    title: `Google Reviews | ${siteConfig.name}`,
    description: `Rated ${googleReviewsMeta.overallRating.toFixed(1)}/${googleReviewsMeta.ratingOutOf} based on ${googleReviewsMeta.totalReviews} Google reviews. Discover real learner experiences at ${siteConfig.name}.`,
    url: `${siteConfig.siteUrl}/reviews`,
  },
};

export default function ReviewsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Google Reviews"
        title="Real Reviews. Real Learning Experiences."
        description="Discover what learners say about their training experience, technical skill development and professional guidance at SureSupport Technology."
        breadcrumbLabel="Reviews"
      />
      <ReviewsDirectory />
      <FinalCtaSection />
    </>
  );
}
