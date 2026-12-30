import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { PageHeader } from "@/components/ui/PageHeader";
import { CurriculumAccordionClient } from "@/components/sections/CurriculumAccordionClient";
import { TechnologiesGrid } from "@/components/sections/TechnologiesGrid";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { AmbientBackground } from "@/components/ui/AmbientBackground";

export const metadata: Metadata = {
  title: "Training Curriculum",
  description:
    "Explore the complete 15-module IT application support curriculum covering Dynatrace, AppDynamics, Grafana, Jira, Salesforce, Datadog, Sumo Logic, SQL, PL/SQL, Linux and REST APIs.",
  alternates: {
    canonical: "/curriculum",
  },
  openGraph: {
    title: `Training Curriculum | ${siteConfig.name}`,
    description:
      "Complete 15-module industry-oriented training curriculum for Application Support, Linux and SQL roles in Navi Mumbai.",
    url: `${siteConfig.siteUrl}/curriculum`,
  },
};

export default function CurriculumPage() {
  return (
    <>
      <PageHeader
        eyebrow="Complete 15-Module Curriculum"
        title="Industry-Oriented Training Curriculum"
        description="A structured learning program covering essential technologies, enterprise tools and practical skills required for IT application support roles."
        breadcrumbLabel="Curriculum"
      />

      <section className="relative overflow-hidden bg-transparent py-18 sm:py-22 lg:py-24">
        <AmbientBackground variant="curriculum" />
        <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Suspense fallback={<div className="min-h-[480px]" />}>
            <CurriculumAccordionClient />
          </Suspense>

          <div className="glass-panel mt-12 flex flex-col items-center justify-between gap-5 rounded-[20px] p-7 sm:flex-row">
            <div>
              <h2 className="font-heading text-lg font-semibold text-[#FFFFFF]">
                Want details on batch timings or fees?
              </h2>
              <p className="mt-1 text-sm text-[#A1A1AA]">
                Reach out to our team to discuss which modules align with your career
                goals.
              </p>
            </div>
            <Link
              href="/contact#enquiry-form"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#3B82F6] px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-[#2563EB]"
            >
              Enquire About Training
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <TechnologiesGrid />
      <FaqAccordion />
    </>
  );
}
