import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { placementHighlights } from "@/data/highlights";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { AmbientBackground } from "@/components/ui/AmbientBackground";

export function PlacementSection() {
  return (
    <section className="relative overflow-hidden bg-transparent py-20 sm:py-24 lg:py-28">
      <AmbientBackground variant="placement" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Content */}
          <MotionReveal className="lg:col-span-6">
            <SectionHeading
              eyebrow="Placement Assistance"
              title="From Technical Training to Career Readiness"
              description="Our training prepares aspiring IT professionals to step into technical support interviews and enterprise workflows with practical grounding and structured career guidance."
            />

            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {placementHighlights.map((item) => (
                <li
                  key={item.title}
                  className="glass-card rounded-[16px] p-4"
                >
                  <div className="relative z-10 flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#00E5FF]"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-heading text-sm font-semibold text-[#FFFFFF]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <p className="mt-6 text-xs leading-relaxed text-[#A1A1AA]/80">
              Note: SureSupport Technology provides placement assistance and career
              readiness guidance. Employment outcomes, hiring decisions and
              compensation depend on individual capability and employer requirements.
            </p>

            <div className="mt-7">
              <Link
                href="/contact#enquiry-form"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#22D3EE] transition-colors hover:text-[#3B82F6]"
              >
                Speak with us about training &amp; placement assistance
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </MotionReveal>

          {/* Image */}
          <MotionReveal delay={0.1} className="lg:col-span-6">
            <div className="glass-panel overflow-hidden rounded-[22px]">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/images/placement-interview.jpg"
                  alt="Candidate and senior IT interviewer in a professional corporate office discussion"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#050505]/70 via-transparent to-transparent"
                />
              </div>
              <div className="border-t border-white/[0.08] px-6 py-4">
                <p className="font-heading text-sm font-semibold text-[#FFFFFF]">
                  Structured Career Readiness
                </p>
                <p className="mt-0.5 text-xs text-[#A1A1AA]">
                  Technical grounding, troubleshooting confidence and professional
                  communication for enterprise IT interviews.
                </p>
              </div>
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
