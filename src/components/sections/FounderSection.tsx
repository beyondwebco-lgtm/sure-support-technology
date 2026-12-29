import Image from "next/image";
import { UserRound } from "lucide-react";
import { siteConfig } from "@/data/site";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { AmbientBackground } from "@/components/ui/AmbientBackground";

export function FounderSection() {
  const { founder } = siteConfig;

  return (
    <section className="relative overflow-hidden bg-transparent py-20 sm:py-24 lg:py-28">
      <AmbientBackground variant="founder" />
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <div className="glass-panel overflow-hidden rounded-[20px]">
            <div className="grid items-center lg:grid-cols-12">
              {/* Portrait / Placeholder */}
              <div className="relative border-b border-white/[0.07] p-6 sm:p-10 lg:col-span-5 lg:border-r lg:border-b-0">
                <div className="relative mx-auto aspect-[4/5] w-full max-w-xs overflow-hidden rounded-[18px] border border-white/[0.09] bg-white/[0.025]">
                  {founder.photoUrl ? (
                    <Image
                      src={founder.photoUrl}
                      alt={`${founder.name}, ${founder.designation}`}
                      fill
                      sizes="(max-width: 1024px) 80vw, 320px"
                      className="object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                      <div className="flex h-24 w-24 items-center justify-center rounded-full border border-white/[0.15] bg-white/[0.04] shadow-[0_8px_32px_rgba(0,0,0,0.2)] backdrop-blur-[10px]">
                        <span className="font-heading text-2xl font-semibold tracking-tight text-[#FFFFFF]">
                          SB
                        </span>
                      </div>
                      <div className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.04] px-3 py-1 text-[11px] text-[#A1A1AA]">
                        <UserRound className="h-3.5 w-3.5 text-[#D4D4D8]" aria-hidden="true" />
                        <span>Portrait placeholder</span>
                      </div>
                      <p className="mt-3 max-w-[200px] text-[11px] leading-relaxed text-[#A1A1AA]/70">
                        Official founder photograph will be updated once provided.
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Content */}
              <div className="min-w-0 p-6 sm:p-10 lg:col-span-7 lg:p-12">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.035] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D4D4D8] backdrop-blur-[10px]">
                  <span className="h-1.5 w-1.5 rounded-full bg-white/70" aria-hidden="true" />
                  Meet Our Founder
                </span>

                <h2 className="mt-5 font-heading text-2xl font-semibold tracking-tight text-[#FFFFFF] sm:text-4xl sm:leading-[1.15]">
                  {founder.heading}
                </h2>

                <div className="mt-6 space-y-4 text-base leading-relaxed text-[#A1A1AA]">
                  {founder.bio.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-8 border-t border-white/[0.08] pt-6">
                  <p className="font-heading text-xl font-semibold text-[#FFFFFF]">
                    {founder.name}
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#A1A1AA]">
                    {founder.designation}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
