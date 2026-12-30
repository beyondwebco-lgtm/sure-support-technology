import Link from "next/link";
import { Coffee, Layers, Terminal, Database, ArrowRight, ArrowUpRight } from "lucide-react";
import { trainingPrograms, type TrainingProgram } from "@/data/programs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { AmbientBackground } from "@/components/ui/AmbientBackground";

const programIcons = {
  coffee: Coffee,
  layers: Layers,
  terminal: Terminal,
  database: Database,
} as const;

function ProgramCard({ program, index }: { program: TrainingProgram; index: number }) {
  const Icon = programIcons[program.iconName];

  return (
    <MotionReveal delay={index * 0.06} className="h-full">
      <article className="glass-card group flex h-full flex-col rounded-[20px] p-5 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-[#3B82F6] transition-colors group-hover:border-white/20 group-hover:text-[#22D3EE]">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </div>
          <span className="font-heading text-sm font-semibold tracking-wider text-[#A1A1AA]/65">
            {program.number}
          </span>
        </div>

        <h3 className="mt-6 font-heading text-xl font-semibold tracking-tight text-[#FFFFFF]">
          {program.title}
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-[#A1A1AA]">
          {program.description}
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/[0.07] pt-5">
          <Link
            href={program.curriculumHref}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.09] bg-white/[0.035] px-4 py-2 text-xs font-semibold text-[#FFFFFF] transition-colors hover:border-white/22 hover:bg-white/[0.07] hover:text-[#22D3EE]"
          >
            View Curriculum
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <Link
            href={`/contact?program=${encodeURIComponent(program.title)}#enquiry-form`}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#3B82F6] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2563EB]"
          >
            Enquire Now
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </article>
    </MotionReveal>
  );
}

export function TrainingProgramsSection() {
  return (
    <section
      id="training-programs"
      className="relative overflow-hidden bg-transparent py-20 sm:py-24 lg:py-28"
    >
      <AmbientBackground variant="programs" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Training Programs"
            title="Explore Our Training Programs"
            description="Focused, career-oriented technical programs designed to build practical fluency in application support, Linux and relational databases."
          />
          <Link
            href="/training-programs"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#22D3EE] transition-colors hover:text-[#3B82F6]"
          >
            Compare all programs
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {trainingPrograms.map((program, index) => (
            <ProgramCard key={program.id} program={program} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
