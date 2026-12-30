import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { teachingMethodData } from "@/data/teachingMethod";
import { PageHeader } from "@/components/ui/PageHeader";
import { TeachingMethodSection } from "@/components/sections/TeachingMethodSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

export const metadata: Metadata = {
  title: "Teaching & Interviews",
  description: teachingMethodData.intro,
  alternates: {
    canonical: "/teaching-interviews",
  },
  openGraph: {
    title: `Teaching & Interviews | ${siteConfig.name}`,
    description: teachingMethodData.intro,
    url: `${siteConfig.siteUrl}/teaching-interviews`,
  },
};

export default function TeachingInterviewsPage() {
  return (
    <>
      <PageHeader
        eyebrow={teachingMethodData.eyebrow}
        title={teachingMethodData.heading}
        description={teachingMethodData.intro}
        breadcrumbLabel={teachingMethodData.eyebrow}
      />
      <TeachingMethodSection hideHeading={true} />
      <FinalCtaSection />
    </>
  );
}
