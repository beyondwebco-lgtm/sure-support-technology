"use client";

import { useEffect, useState, useRef, type PointerEvent } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { getFeaturedReviews } from "@/data/reviews";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionReveal } from "@/components/ui/MotionReveal";
import {
  GoogleRatingSummary,
  ReviewSummaryCard,
} from "@/components/reviews/GoogleBadge";

const AUTO_SCROLL_INTERVAL_MS = 4500;

export function ReviewsCarousel() {
  const reviews = getFeaturedReviews();
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const pointerStartX = useRef<number | null>(null);

  const count = reviews.length;

  const goPrev = () => {
    if (count === 0) return;
    setActiveIndex((prev) => (prev - 1 + count) % count);
  };

  const goNext = () => {
    if (count === 0) return;
    setActiveIndex((prev) => (prev + 1) % count);
  };

  useEffect(() => {
    if (count <= 1 || isPaused || prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % count);
    }, AUTO_SCROLL_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [count, isPaused, prefersReducedMotion]);

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    pointerStartX.current = e.clientX;
    setIsPaused(true);
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (pointerStartX.current === null) return;
    const delta = e.clientX - pointerStartX.current;
    pointerStartX.current = null;
    setIsPaused(false);
    if (Math.abs(delta) < 40) return;
    if (delta < 0) goNext();
    else goPrev();
  };

  return (
    <section
      id="reviews"
      className="relative overflow-hidden bg-transparent py-20 sm:py-24 lg:py-28"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <SectionHeading
            eyebrow="Google Reviews"
            title="Real Reviews. Real Learning Experiences."
            description="Discover what learners say about their training experience, technical skill development and professional guidance at SureSupport Technology."
          />
        </MotionReveal>

        {/* 1. Full-width Rating Summary Banner */}
        <MotionReveal delay={0.05} className="mt-10">
          <GoogleRatingSummary buttonLabel="View All Google Reviews" />
        </MotionReveal>

        {/* 2. Three-Card Responsive Auto-Scrolling Row (1 mobile / 2 tablet / 3 desktop) */}
        <MotionReveal delay={0.1} className="mt-6">
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocus={() => setIsPaused(true)}
            onBlur={() => setIsPaused(false)}
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            className="touch-pan-y select-none overflow-hidden"
            role="region"
            aria-roledescription="carousel"
            aria-label="Featured Google review summaries"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeIndex}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: -24 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
              >
                {Array.from({ length: Math.min(3, count) }).map((_, offset) => {
                  const idx = (activeIndex + offset) % count;
                  const item = reviews[idx];
                  const visibilityClass =
                    offset === 1
                      ? "hidden md:block"
                      : offset === 2
                        ? "hidden lg:block"
                        : "block";
                  return (
                    <div key={`${item.id}-${offset}`} className={`${visibilityClass} h-full`}>
                      <ReviewSummaryCard review={item} />
                    </div>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* 3. Centered Arrow + Dots + Arrow Navigation Row (matches reference order) */}
          {count > 1 && (
            <div className="mt-8 flex items-center justify-center gap-2.5 sm:gap-4">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous review"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.035] text-[#FFFFFF] transition-colors hover:border-white/25 hover:bg-white/[0.08] sm:h-10 sm:w-10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00E2F5]"
              >
                <ChevronLeft className="h-4 w-4 sm:h-4.5 sm:w-4.5" aria-hidden="true" />
              </button>

              <div className="flex min-w-0 flex-wrap items-center justify-center gap-1.5 sm:gap-2">
                {reviews.map((review, idx) => (
                  <button
                    key={review.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Show review summary ${idx + 1}: ${review.reviewerName}`}
                    aria-current={idx === activeIndex ? "true" : undefined}
                    className={`h-2 rounded-full transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00E2F5] ${
                      idx === activeIndex
                        ? "w-7 bg-[#0062F1]"
                        : "w-2 bg-white/20 hover:bg-white/40"
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={goNext}
                aria-label="Next review"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.035] text-[#FFFFFF] transition-colors hover:border-white/25 hover:bg-white/[0.08] sm:h-10 sm:w-10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00E2F5]"
              >
                <ChevronRight className="h-4 w-4 sm:h-4.5 sm:w-4.5" aria-hidden="true" />
              </button>
            </div>
          )}

          {/* View All Reviews CTA & Summary Note */}
          <div className="mt-7 flex flex-col items-center justify-center gap-3 text-center">
            <Link
              href="/reviews"
              className="inline-flex items-center gap-2 rounded-lg bg-[#0062F1] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0052CC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00E2F5]"
            >
              View All Reviews
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <p className="text-xs leading-relaxed text-[#A1A1AA]/75">
              Cards display paraphrased summaries of genuine Google reviews for
              SureSupport Technology rather than verbatim quotes.
            </p>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
