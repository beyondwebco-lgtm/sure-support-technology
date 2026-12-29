import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CurriculumAccordion } from "./CurriculumAccordion";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { AmbientBackground } from "@/components/ui/AmbientBackground";

export function CurriculumSection() {
  return (
    <section
      id="curriculum"
      className="relative overflow-hidden bg-transparent py-20 sm:py-24 lg:py-28"
    >
      <AmbientBackground variant="curriculum" />
      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <SectionHeading
            eyebrow="Complete Training Curriculum"
            title="Industry-Oriented Training Curriculum"
            description="A structured learning program covering essential technologies, enterprise tools and practical skills required for IT application support roles."
            align="center"
          />
        </MotionReveal>

        <MotionReveal delay={0.08} className="mt-12">
          <CurriculumAccordion />
        </MotionReveal>

        <MotionReveal delay={0.12} className="mt-10 flex justify-center">
          <Link
            href="/contact#enquiry-form"
            className="inline-flex items-center gap-2 rounded-lg bg-[#3B82F6] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#2563EB] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
          >
            Enquire About Training
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </MotionReveal>
      </div>
    </section>
  );
}
