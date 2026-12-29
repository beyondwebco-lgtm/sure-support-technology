import {
  Award,
  Briefcase,
  Wrench,
  Activity,
  TrendingUp,
  Compass,
  CheckCircle2,
  Cpu,
  MessageSquare,
  ShieldCheck,
} from "lucide-react";
import { whyChooseUsCards } from "@/data/highlights";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { AmbientBackground } from "@/components/ui/AmbientBackground";

const iconMap = {
  award: Award,
  briefcase: Briefcase,
  wrench: Wrench,
  activity: Activity,
  trendingUp: TrendingUp,
  compass: Compass,
  checkCircle: CheckCircle2,
  cpu: Cpu,
  messageSquare: MessageSquare,
  shieldCheck: ShieldCheck,
} as const;

export function WhyChooseUsSection() {
  return (
    <section className="relative overflow-hidden bg-transparent py-20 sm:py-24 lg:py-28">
      <AmbientBackground variant="why" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <SectionHeading
            eyebrow="Why Choose Us"
            title="Your Career. Our Commitment."
            description="Built around practical technical readiness, enterprise support awareness and structured guidance for aspiring IT professionals."
            align="center"
          />
        </MotionReveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {whyChooseUsCards.map((card, index) => {
            const Icon = iconMap[card.iconName];
            return (
              <MotionReveal key={card.id} delay={index * 0.05}>
                <div className="glass-card group h-full rounded-[20px] p-7">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-[#E5E7EB] transition-colors group-hover:border-white/20 group-hover:text-[#22D3EE]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="relative z-10 mt-5 font-heading text-lg font-semibold text-[#FFFFFF]">
                    {card.title}
                  </h3>
                  <p className="relative z-10 mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                    {card.description}
                  </p>
                </div>
              </MotionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
