import type { Metadata } from "next";
import Link from "next/link";
import {
  Coffee,
  Layers,
  Terminal,
  Database,
  CheckCircle2,
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";
import { siteConfig } from "@/data/site";
import { trainingPrograms } from "@/data/programs";
import { PageHeader } from "@/components/ui/PageHeader";
import { TechnologiesGrid } from "@/components/sections/TechnologiesGrid";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { AmbientBackground } from "@/components/ui/AmbientBackground";

export const metadata: Metadata = {
  title: "Training Programs",
  description:
    "Explore Java Application Support Training, Application Support Training, Complete Linux Training and SQL Training at SureSupport Technology in Sanpada, Navi Mumbai.",
  alternates: {
    canonical: "/training-programs",
  },
  openGraph: {
    title: `Training Programs | ${siteConfig.name}`,
    description:
      "Industry-oriented IT training programs covering Java Application Support, Application Support, Linux and SQL in Navi Mumbai.",
    url: `${siteConfig.siteUrl}/training-programs`,
  },
};

const iconMap = {
  coffee: Coffee,
  layers: Layers,
  terminal: Terminal,
  database: Database,
} as const;

export default function TrainingProgramsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Training Programs"
        title="Specialized Programs for Enterprise IT Careers"
        description="Four focused training tracks covering application support, Java production environments, Linux administration essentials and relational databases."
        breadcrumbLabel="Training Programs"
      />

      <section className="relative overflow-hidden bg-transparent py-18 sm:py-22 lg:py-24">
        <AmbientBackground variant="programs" />
        <div className="relative z-10 mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
          {trainingPrograms.map((program, idx) => {
            const Icon = iconMap[program.iconName];
            return (
              <MotionReveal key={program.id} delay={idx * 0.05}>
                <article
                  id={program.slug}
                  className="glass-card scroll-mt-24 overflow-hidden rounded-[20px]"
                >
                  <div className="relative z-10 grid gap-6 p-5 sm:gap-8 sm:p-9 lg:grid-cols-12 lg:items-start">
                    <div className="min-w-0 lg:col-span-5">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-[#3B82F6]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="rounded-full border border-white/[0.08] bg-white/[0.04] px-3 py-1 font-heading text-xs font-semibold text-[#D4D4D8]">
                          Program {program.number}
                        </span>
                      </div>

                      <h2 className="mt-5 font-heading text-2xl font-semibold tracking-tight text-[#FFFFFF] sm:text-[1.75rem]">
                        {program.title}
                      </h2>
                      <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-[15px]">
                        {program.description}
                      </p>

                      <p className="mt-5 rounded-xl border border-white/[0.07] bg-white/[0.025] px-4 py-3 text-xs leading-relaxed text-[#A1A1AA]">
                        <strong className="font-semibold text-[#FFFFFF]">
                          Who it suits:
                        </strong>{" "}
                        {program.idealFor}
                      </p>

                      <div className="mt-6 flex flex-wrap gap-3">
                        <Link
                          href={`/contact?program=${encodeURIComponent(program.title)}#enquiry-form`}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#3B82F6] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[#2563EB]"
                        >
                          Enquire Now
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                        <Link
                          href={program.curriculumHref}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.09] bg-white/[0.035] px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:border-white/22 hover:bg-white/[0.07] hover:text-[#22D3EE]"
                        >
                          View Curriculum
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>

                    <div className="min-w-0 border-t border-white/[0.08] pt-6 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-9">
                      <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.16em] text-[#22D3EE]">
                        Core Focus Areas
                      </h3>
                      <ul className="mt-4 space-y-3">
                        {program.focusAreas.map((area) => (
                          <li
                            key={area}
                            className="flex items-start gap-3 text-sm leading-relaxed text-[#F8FAFC]/90"
                          >
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#3B82F6]"
                              aria-hidden="true"
                            />
                            <span>{area}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-6 border-t border-[#262626] pt-5">
                        <p className="text-xs font-medium text-[#A1A1AA]">
                          Mapped Curriculum Modules:
                        </p>
                        <div className="mt-2.5 flex flex-wrap gap-2">
                          {program.relatedModuleNumbers.map((num) => (
                            <Link
                              key={num}
                              href={`/curriculum?module=${num}#module-${num}`}
                              className="rounded-md border border-white/[0.08] bg-white/[0.035] px-2.5 py-1 text-xs font-medium text-[#A1A1AA] transition-colors hover:border-white/22 hover:bg-white/[0.07] hover:text-[#22D3EE]"
                            >
                              Module {num}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              </MotionReveal>
            );
          })}

          <div className="glass-panel rounded-[20px] p-6 text-center text-sm text-[#A1A1AA]">
            Fees, batch schedules and course durations vary by program.{" "}
            <Link
              href="/contact#enquiry-form"
              className="font-semibold text-[#22D3EE] underline decoration-[#22D3EE]/40 underline-offset-4 hover:text-[#3B82F6]"
            >
              Contact SureSupport Technology
            </Link>{" "}
            for current availability and guidance.
          </div>
        </div>
      </section>

      <TechnologiesGrid />
      <FinalCtaSection />
    </>
  );
}
