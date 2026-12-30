import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  Terminal,
  FileCode2,
} from "lucide-react";
import { curriculumModules } from "@/data/curriculum";
import { trainingPrograms } from "@/data/programs";
import { siteConfig } from "@/data/site";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

const linuxModule = curriculumModules.find((mod) => mod.number === "12")!;
const linuxProgram = trainingPrograms.find(
  (program) => program.id === "complete-linux"
)!;

const essentialCommands = [
  {
    topic: "Listing files and directories",
    command: "ls -la",
    description: "View files, hidden entries, permissions, ownership and sizes.",
  },
  {
    topic: "Creating and removing files",
    command: "touch app.log  ·  rm file.txt",
    description: "Create new files or remove unneeded files and temporary logs.",
  },
  {
    topic: "Reading and editing files",
    command: "cat  ·  less  ·  vi config.env",
    description: "Inspect configuration files and make controlled server edits.",
  },
  {
    topic: "Renaming files",
    command: "mv old.log archive.log",
    description: "Rename or move files and log archives across directories.",
  },
  {
    topic: "Searching for files",
    command: "find /var/log -name \"*.log\"  ·  grep \"ERROR\"",
    description: "Locate specific files or match error patterns inside logs.",
  },
  {
    topic: "Viewing log files using Head and Tail",
    command: "head -n 20  ·  tail -f server.log",
    description: "Read the start of logs or monitor live application output.",
  },
  {
    topic: "File permissions and ownership",
    command: "chmod 755 script.sh  ·  chown user:group file",
    description: "Manage read, write and execute access across server files.",
  },
  {
    topic: "System information and resource usage",
    command: "top  ·  df -h  ·  free -m  ·  uname -a",
    description: "Monitor CPU, memory, disk utilization and operating system info.",
  },
];

export const metadata: Metadata = {
  title: `${linuxModule.title} Training`,
  description: linuxModule.summary,
  alternates: {
    canonical: "/linux",
  },
  openGraph: {
    title: `${linuxModule.title} | ${siteConfig.name}`,
    description: linuxModule.summary,
    url: `${siteConfig.siteUrl}/linux`,
    images: [
      {
        url: "/images/linux-hero.jpg",
        width: 1344,
        height: 756,
        alt: "Dark Linux terminal workspace displaying shell scripts, system resource monitoring, file permissions, and server logs",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${linuxModule.title} | ${siteConfig.name}`,
    description: linuxModule.summary,
    images: ["/images/linux-hero.jpg"],
  },
};

export default function LinuxPage() {
  return (
    <>
      {/* Linux Hero Section with Coding Terminal Image */}
      <section className="relative overflow-hidden bg-transparent py-14 sm:py-20 lg:py-24">
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: Breadcrumb, Heading, Summary & CTAs */}
            <div className="min-w-0 lg:col-span-6">
              <nav
                aria-label="Breadcrumb"
                className="mb-6 flex items-center gap-1.5 text-xs text-[#A1A1AA]"
              >
                <Link href="/" className="transition-colors hover:text-[#FFFFFF]">
                  Home
                </Link>
                <ChevronRight
                  className="h-3.5 w-3.5 text-white/25"
                  aria-hidden="true"
                />
                <span className="text-[#E5E7EB]">{linuxModule.title}</span>
              </nav>

              <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.035] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D4D4D8] backdrop-blur-[10px]">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-[#00E2F5]"
                  aria-hidden="true"
                />
                {linuxModule.category}
              </span>

              <h1 className="mt-5 font-heading text-[2rem] leading-[1.15] font-semibold tracking-tight text-[#FFFFFF] sm:text-5xl lg:text-[3.2rem] lg:leading-[1.1]">
                {linuxModule.title}
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
                {linuxModule.summary}
              </p>

              <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                <Link
                  href={`/contact?program=${encodeURIComponent(linuxProgram.title)}#enquiry-form`}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0062F1] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#0052CC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00E2F5]"
                >
                  Enquire Now
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/curriculum"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/[0.1] bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-[#FFFFFF] backdrop-blur-[10px] transition-colors hover:border-white/22 hover:bg-white/[0.08] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00E2F5]"
                >
                  View Full Curriculum
                  <ArrowRight className="h-4 w-4 text-[#00E2F5]" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Right: Dark Linux Terminal Workspace Image */}
            <MotionReveal delay={0.08} className="min-w-0 lg:col-span-6">
              <div className="luxury-glass-card overflow-hidden p-2 sm:p-2.5">
                <div className="relative overflow-hidden rounded-[12px] border border-white/[0.06]">
                  <Image
                    src="/images/linux-hero.jpg"
                    alt="Dark Linux terminal workspace displaying shell scripts, system resource monitoring, file permissions, and server logs"
                    width={1344}
                    height={756}
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="block h-auto w-full object-cover"
                  />
                </div>
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-transparent py-16 sm:py-20 lg:py-24">
        <div className="relative z-10 mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
          {/* Core Linux & Shell Scripting Overview Card */}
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
                      {linuxModule.title}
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

              <p className="mt-6 rounded-xl border border-white/[0.07] bg-white/[0.025] px-4 py-3 text-xs leading-relaxed text-[#A1A1AA] sm:text-sm">
                <strong className="font-semibold text-[#FFFFFF]">
                  Who it suits:
                </strong>{" "}
                {linuxProgram.idealFor}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-6">
                <Link
                  href="/curriculum"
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

          {/* Everyday Linux Commands Reference */}
          <MotionReveal delay={0.04}>
            <div className="luxury-glass-card overflow-hidden p-6 sm:p-9">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/[0.1] bg-white/[0.04] text-[#00E2F5]">
                  <FileCode2 className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-heading text-lg font-semibold text-[#FFFFFF] sm:text-xl">
                    Essential Commands You&apos;ll Practise
                  </h2>
                  <p className="mt-0.5 text-xs text-[#A1A1AA] sm:text-sm">
                    Core Linux operations used day-to-day in application and production support.
                  </p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                {essentialCommands.map((item) => (
                  <div
                    key={item.topic}
                    className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-4"
                  >
                    <p className="font-heading text-xs font-semibold uppercase tracking-wider text-[#D4D4D8]">
                      {item.topic}
                    </p>
                    <code className="mt-2 block overflow-x-auto whitespace-nowrap rounded-lg border border-white/[0.06] bg-white/[0.03] px-3 py-2 font-mono text-[11.5px] text-[#00E2F5]">
                      {item.command}
                    </code>
                    <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </MotionReveal>

          {/* Core Focus Areas */}
          <MotionReveal delay={0.05}>
            <div className="luxury-glass-card overflow-hidden p-6 sm:p-9">
              <h2 className="font-heading text-lg font-semibold text-[#FFFFFF] sm:text-xl">
                Core Focus Areas
              </h2>
              <p className="mt-1.5 text-sm text-[#A1A1AA]">
                {linuxProgram.description}
              </p>
              <ul className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {linuxProgram.focusAreas.map((area) => (
                  <li
                    key={area}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[#F8FAFC]/90"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0062F1]"
                      aria-hidden="true"
                    />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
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
