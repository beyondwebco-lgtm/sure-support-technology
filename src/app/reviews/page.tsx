import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { PageHeader } from "@/components/ui/PageHeader";
import { ReviewsCarousel } from "@/components/sections/ReviewsCarousel";
import { PlacementSection } from "@/components/sections/PlacementSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

export const metadata: Metadata = {
  title: "Student Reviews",
  description: `Verified student feedback and learning experiences from ${siteConfig.name} in Sanpada, Navi Mumbai.`,
  alternates: {
    canonical: "/reviews",
  },
  openGraph: {
    title: `Student Reviews | ${siteConfig.name}`,
    description: `Read verified feedback from students trained at ${siteConfig.name}.`,
    url: `${siteConfig.siteUrl}/reviews`,
  },
};

export default function ReviewsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Student Reviews"
        title="Authentic Feedback from Our Learners"
        description="We publish only genuine, verified reviews from students who have trained with SureSupport Technology."
        breadcrumbLabel="Reviews"
      />
      <ReviewsCarousel />
      <PlacementSection />
      <FinalCtaSection />
    </>
  );
}
