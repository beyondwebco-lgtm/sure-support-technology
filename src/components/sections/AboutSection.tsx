import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Server, Wrench, ShieldCheck, Briefcase } from "lucide-react";
import { siteConfig } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { AmbientBackground } from "@/components/ui/AmbientBackground";

interface AboutSectionProps {
  showReadMore?: boolean;
}

const pillars = [
  {
    icon: Wrench,
    title: "Practical Technical Knowledge",
    text: "Hands-on orientation around Linux commands, SQL querying, logs and daily application support operations.",
  },
  {
    icon: Server,
    title: "Enterprise IT Tools",
    text: "Structured exposure to monitoring, ticketing and log analysis platforms used across modern IT teams.",
  },
  {
    icon: ShieldCheck,
    title: "Troubleshooting Skills",
    text: "Methodical root-cause thinking, exception reading and incident handling built for production environments.",
  },
  {
    icon: Briefcase,
    title: "Professional Development",
    text: "Focused reporting habits, ITIL process awareness and clear communication tailored to corporate IT roles.",
  },
];

export function AboutSection({ showReadMore = true }: AboutSectionProps) {
  return (
    <section className="relative overflow-hidden bg-transparent py-20 sm:py-24 lg:py-28">
      <AmbientBackground variant="about" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Image Column */}
          <MotionReveal className="lg:col-span-6">
            <div className="glass-panel overflow-hidden rounded-[22px]">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/images/about-training.jpg"
                  alt="Senior IT mentor guiding learners on Linux terminals and SQL editors inside a dark modern training lab"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#050505]/75 via-transparent to-transparent"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] px-6 py-4">
                <div>
                  <p className="font-heading text-sm font-semibold text-[#FFFFFF]">
                    {siteConfig.experience}
                  </p>
                  <p className="text-xs text-[#A1A1AA]">
                    Sanpada, Navi Mumbai · IT Training &amp; Placement Services
                  </p>
                </div>
                <span className="rounded-full border border-white/[0.08] bg-white/[0.04] px-3 py-1 text-xs font-medium text-[#E5E7EB]">
                  Practical Focus
                </span>
              </div>
            </div>
          </MotionReveal>

          {/* Content Column */}
          <MotionReveal delay={0.1} className="lg:col-span-6">
            <SectionHeading
              eyebrow="About SureSupport Technology"
              title="Bridging the Gap Between Learning and Industry"
              description={siteConfig.description}
            />
            <p className="mt-4 text-base leading-relaxed text-[#A1A1AA]">
              {siteConfig.extendedDescription}
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {pillars.map(({ icon: Icon, title, text }) => (
                <div
                  key={title}
                  className="glass-card rounded-[18px] p-4"
                >
                  <Icon
                    className="h-5 w-5 text-[#00E5FF]"
                    aria-hidden="true"
                  />
                  <h3 className="mt-3 font-heading text-sm font-semibold text-[#FFFFFF]">
                    {title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
                    {text}
                  </p>
                </div>
              ))}
            </div>

            {showReadMore && (
              <div className="mt-8">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#22D3EE] transition-colors hover:text-[#3B82F6]"
                >
                  Learn more about our institute
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            )}
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
