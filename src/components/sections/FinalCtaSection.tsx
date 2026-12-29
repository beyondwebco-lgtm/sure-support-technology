import Link from "next/link";
import { ArrowRight, ArrowUpRight, MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/site";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { AmbientBackground } from "@/components/ui/AmbientBackground";

export function FinalCtaSection() {
  return (
    <section className="relative overflow-hidden bg-transparent py-20 sm:py-24">
      <AmbientBackground variant="cta" />
      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <MotionReveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.035] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D4D4D8] backdrop-blur-[10px]">
            <span className="h-1.5 w-1.5 rounded-full bg-white/70" aria-hidden="true" />
            Get Started
          </span>
          <h2 className="mt-5 font-heading text-3xl font-semibold tracking-tight text-[#FFFFFF] sm:text-4xl lg:text-5xl lg:leading-[1.12]">
            Take the First Step Towards Your IT Career.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
            Explore our professional training programs and develop the technical
            skills needed for application support and enterprise IT environments.
          </p>

          <div className="mt-9 flex flex-col flex-wrap items-center justify-center gap-3.5 sm:flex-row">
            <Link
              href="/contact#enquiry-form"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0062F1] px-7 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#0052CC] sm:w-auto focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00E2F5]"
            >
              Enquire Now
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/[0.1] bg-white/[0.04] px-7 py-3.5 text-sm font-semibold text-[#FFFFFF] backdrop-blur-[10px] transition-colors hover:border-white/22 hover:bg-white/[0.08] sm:w-auto focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00E2F5]"
            >
              Contact Us
              <ArrowRight className="h-4 w-4 text-[#00E2F5]" aria-hidden="true" />
            </Link>
            {siteConfig.contact.whatsappGroupUrl && (
              <a
                href={siteConfig.contact.whatsappGroupUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#25D366]/35 bg-[#25D366]/10 px-6 py-3.5 text-sm font-semibold text-[#25D366] transition-colors hover:border-[#25D366]/60 hover:bg-[#25D366]/20 sm:w-auto focus:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Join WhatsApp Group
              </a>
            )}
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
