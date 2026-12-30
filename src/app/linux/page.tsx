import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2, Terminal } from "lucide-react";
import { curriculumModules } from "@/data/curriculum";
import { trainingPrograms } from "@/data/programs";
import { siteConfig } from "@/data/site";
import { PageHeader } from "@/components/ui/PageHeader";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

const linuxModule = curriculumModules.find((mod) => mod.number === "12")!;
const linuxProgram = trainingPrograms.find(
  (program) => program.id === "complete-linux"
)!;

export const metadata: Metadata = {
  title: `Module ${linuxModule.number} ${linuxModule.title}`,
  description: linuxModule.summary,
  alternates: {
    canonical: "/linux",
  },
  openGraph: {
    title: `Module ${linuxModule.number} ${linuxModule.title} | ${siteConfig.name}`,
    description: linuxModule.summary,
    url: `${siteConfig.siteUrl}/linux`,
  },
};

export default function LinuxPage() {
  return (
    <>
      <PageHeader
        eyebrow={linuxModule.category}
        title={`Module ${linuxModule.number} ${linuxModule.title}`}
        description={linuxModule.summary}
        breadcrumbLabel={linuxModule.title}
      />

      <section className="relative overflow-hidden bg-transparent py-16 sm:py-20 lg:py-24">
        <div className="relative z-10 mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
          {/* Core Module 12 Card — matches Module 12 content exactly */}
          <MotionReveal>
            <div className="luxury-glass-card overflow-hidden p-6 sm:p-9">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-6">
                <div className="flex items-center gap-4">
                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-[#00E2F5]">
                    <Terminal className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#00E2F5]">
                      {linuxModule.category} · {linuxModule.topics.length} key topics
                    </p>
                    <h2 className="mt-1 font-heading text-xl font-semibold text-[#FFFFFF] sm:text-2xl">
                      Module {linuxModule.number} {linuxModule.title}
                    </h2>
                  </div>
                </div>

                <Link
                  href={`/contact?program=${encodeURIComponent(linuxProgram.title)}#enquiry-form`}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#0062F1] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0052CC] sm:w-auto"
                >
                  Enquire Now
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <p className="mt-6 max-w-3xl text-base leading-relaxed text-[#A1A1AA]">
                {linuxModule.summary}
              </p>

              <ul className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {linuxModule.topics.map((topic) => (
                  <li
                    key={topic}
                    className="flex items-start gap-3 rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3.5 text-sm text-[#F8FAFC]/92"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#00E2F5]"
                      aria-hidden="true"
                    />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-6">
                <Link
                  href="/curriculum?module=12#module-12"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.1] bg-white/[0.04] px-4 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:border-white/22 hover:bg-white/[0.08] hover:text-[#00E2F5]"
                >
                  View in Full Curriculum
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/training-programs#complete-linux"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.1] bg-white/[0.04] px-4 py-2.5 text-sm font-semibold text-[#A1A1AA] transition-colors hover:border-white/22 hover:bg-white/[0.08] hover:text-[#FFFFFF]"
                >
                  Complete Linux Training Details
                </Link>
              </div>
            </div>
          </MotionReveal>

          {/* Practical Log Analysis Terminal Example */}
          <MotionReveal delay={0.06}>
            <div className="luxury-glass-card overflow-hidden">
              <div className="flex items-center justify-between border-b border-white/[0.08] bg-white/[0.025] px-4 py-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" aria-hidden="true" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" aria-hidden="true" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/10" aria-hidden="true" />
                </div>
                <span className="font-mono text-[11px] text-[#A1A1AA]">
                  ~/log_analysis — server.log
                </span>
                <span className="w-8" aria-hidden="true" />
              </div>

              <div className="space-y-3 overflow-x-auto p-4 font-mono text-[10.5px] leading-relaxed text-[#E5E7EB] sm:p-5 sm:text-[12px]">
                <div>
                  <p className="whitespace-nowrap">
                    <span className="text-[#00E2F5]">~/log_analysis</span>{" "}
                    <span className="text-[#FFFFFF]">head -n 5 server.log</span>
                  </p>
                  <p className="whitespace-nowrap text-[#A1A1AA]">
                    2023-05-01 10:15:30 INFO Server started
                  </p>
                  <p className="whitespace-nowrap text-[#A1A1AA]">
                    2023-05-01 10:15:35 DEBUG Initializing database connection
                  </p>
                  <p className="whitespace-nowrap text-[#F87171]">
                    2023-05-01 10:15:40 ERROR Failed to connect to database
                  </p>
                  <p className="whitespace-nowrap text-[#A1A1AA]">
                    2023-05-01 10:15:45 INFO Retrying database connection
                  </p>
                  <p className="whitespace-nowrap text-[#A1A1AA]">
                    2023-05-01 10:15:50 INFO Database connected successfully
                  </p>
                </div>

                <div>
                  <p className="whitespace-nowrap">
                    <span className="text-[#00E2F5]">~/log_analysis</span>{" "}
                    <span className="text-[#FFFFFF]">tail -n 3 server.log</span>
                  </p>
                  <p className="whitespace-nowrap text-[#A1A1AA]">
                    2023-05-01 10:16:10 DEBUG Received user login request
                  </p>
                  <p className="whitespace-nowrap text-[#A1A1AA]">
                    2023-05-01 10:16:15 INFO User authenticated successfully
                  </p>
                  <p className="whitespace-nowrap text-[#F87171]">
                    2023-05-01 10:16:20 ERROR 404: Page not found
                  </p>
                </div>

                <div>
                  <p className="whitespace-nowrap">
                    <span className="text-[#00E2F5]">~/log_analysis</span>{" "}
                    <span className="text-[#FFFFFF]">grep -i &quot;ERROR&quot; server.log</span>
                  </p>
                  <p className="whitespace-nowrap text-[#F87171]">
                    2023-05-01 10:15:40 ERROR Failed to connect to database
                  </p>
                  <p className="whitespace-nowrap text-[#F87171]">
                    2023-05-01 10:16:20 ERROR 404: Page not found
                  </p>
                </div>
              </div>
            </div>
          </MotionReveal>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
