"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { heroHighlights } from "@/data/highlights";
import { AmbientBackground } from "@/components/ui/AmbientBackground";
import { HeroCodingVisual } from "@/components/sections/HeroCodingVisual";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-transparent">
      <AmbientBackground variant="hero" />

      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-4rem)] max-w-7xl items-center px-4 py-14 sm:min-h-[calc(100svh-4.5rem)] sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid w-full items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Headline, description, CTAs & highlights */}
          <div className="min-w-0 lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.035] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D4D4D8] backdrop-blur-[10px]">
                <span className="h-1.5 w-1.5 rounded-full bg-white/75" aria-hidden="true" />
                IT Training &amp; Placement Services
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="mt-6 font-heading text-[2rem] leading-[1.15] font-semibold tracking-tight text-[#FFFFFF] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.1]"
            >
              Build Your Skills.{" "}
              <span className="bg-gradient-to-r from-[#FFFFFF] via-[#E5E7EB] to-[#9CA3AF] bg-clip-text text-transparent">
                Launch Your IT Career.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg"
            >
              Develop practical, industry-relevant skills in Application Support, Java
              Application Support, Linux and SQL with professional training and
              placement assistance.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center"
            >
              <Link
                href="/training-programs"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#3B82F6] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#2563EB] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
              >
                Explore Training Programs
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact#enquiry-form"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/[0.1] bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-[#FFFFFF] backdrop-blur-[10px] transition-all hover:border-white/22 hover:bg-white/[0.08] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
              >
                Enquire Now
                <ArrowUpRight className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
              </Link>
            </motion.div>

            {/* Hero highlight strip */}
            <motion.ul
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.32 }}
              className="mt-10 grid gap-3 border-t border-white/[0.08] pt-6 sm:grid-cols-2"
            >
              {heroHighlights.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-sm font-medium text-[#F8FAFC]/90"
                >
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-[#22D3EE]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </motion.ul>
          </div>

          {/* Right: Pure coding-theme glass visual (no person) */}
          <div className="min-w-0 lg:col-span-6">
            <HeroCodingVisual />
          </div>
        </div>
      </div>
    </section>
  );
}
