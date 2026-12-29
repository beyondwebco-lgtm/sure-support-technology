import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { TrainingProgramsSection } from "@/components/sections/TrainingProgramsSection";
import { CurriculumSection } from "@/components/sections/CurriculumSection";
import { TechnologiesGrid } from "@/components/sections/TechnologiesGrid";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";
import { PlacementSection } from "@/components/sections/PlacementSection";
import { TeachingMethodSection } from "@/components/sections/TeachingMethodSection";
import { FounderSection } from "@/components/sections/FounderSection";
import { ReviewsCarousel } from "@/components/sections/ReviewsCarousel";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: `${siteConfig.name} | Application Support, Linux & SQL Training in Navi Mumbai`,
  description:
    "Build practical skills in Application Support, Java Application Support, Linux and SQL with SureSupport Technology in Sanpada, Navi Mumbai. Industry-oriented curriculum and placement assistance.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <TrainingProgramsSection />
      <CurriculumSection />
      <TechnologiesGrid />
      <WhyChooseUsSection />
      <PlacementSection />
      <TeachingMethodSection />
      <FounderSection />
      <ReviewsCarousel />
      <FaqAccordion />
      <FinalCtaSection />
      <ContactSection />
    </>
  );
}
