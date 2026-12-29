import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { PageHeader } from "@/components/ui/PageHeader";
import { AboutSection } from "@/components/sections/AboutSection";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";
import { PlacementSection } from "@/components/sections/PlacementSection";
import { TeachingMethodSection } from "@/components/sections/TeachingMethodSection";
import { FounderSection } from "@/components/sections/FounderSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${siteConfig.name}, founded by ${siteConfig.founder.name} in Sanpada, Navi Mumbai — offering industry-oriented IT training and placement services with ${siteConfig.experience.toLowerCase()}.`,
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: `About Us | ${siteConfig.name}`,
    description: siteConfig.description,
    url: `${siteConfig.siteUrl}/about`,
  },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About SureSupport Technology"
        title="Practical IT Training Built for Real-World Operations"
        description={`${siteConfig.name} brings together ${siteConfig.experience.toLowerCase()}, structured technical curriculum and career-oriented mentoring in Sanpada, Navi Mumbai.`}
        breadcrumbLabel="About Us"
      />
      <AboutSection showReadMore={false} />
      <WhyChooseUsSection />
      <FounderSection />
      <PlacementSection />
      <TeachingMethodSection />
      <FinalCtaSection />
    </>
  );
}
