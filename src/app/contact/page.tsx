import { Suspense } from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { PageHeader } from "@/components/ui/PageHeader";
import { ContactSectionClient } from "@/components/sections/ContactSectionClient";
import { FaqAccordion } from "@/components/sections/FaqAccordion";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Contact ${siteConfig.name} in Sector 8, Sanpada, Navi Mumbai for enquiries on Application Support, Java Application Support, Linux and SQL training programs.`,
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: `Contact Us | ${siteConfig.name}`,
    description: `Enquire about IT training and placement services at ${siteConfig.name}, Sanpada, Navi Mumbai.`,
    url: `${siteConfig.siteUrl}/contact`,
  },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact Us"
        title="Start Your Training Enquiry"
        description="Reach out to enquire about training programs, curriculum details, fees, batch timings or to visit our Sanpada, Navi Mumbai office."
        breadcrumbLabel="Contact Us"
      />
      <Suspense fallback={<div className="min-h-[600px] bg-transparent" />}>
        <ContactSectionClient />
      </Suspense>
      <FaqAccordion />
    </>
  );
}
