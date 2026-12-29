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

  const currentReview = reviews[activeIndex];

  return (
    <section
      id="reviews"
      className="relative overflow-hidden bg-transparent py-20 sm:py-24 lg:py-28"
    >
      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Google Reviews"
            title="Real Reviews. Real Learning Experiences."
            description="Discover what learners say about their training experience, technical skill development and professional guidance at SureSupport Technology."
          />

          {count > 1 && (
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous review"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.035] text-[#FFFFFF] transition-colors hover:border-white/20 hover:bg-white/[0.07] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00E2F5]"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next review"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.035] text-[#FFFFFF] transition-colors hover:border-white/20 hover:bg-white/[0.07] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00E2F5]"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

        {/* Google Rating Summary Container */}
        <MotionReveal delay={0.05} className="mt-10">
          <GoogleRatingSummary buttonLabel="View All Google Reviews" />
        </MotionReveal>

        {/* Single-Column Auto-Scrolling Review Carousel */}
        <MotionReveal delay={0.1} className="mt-8">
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
              {currentReview && (
                <motion.div
                  key={currentReview.id}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 32 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: -32 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="grid grid-cols-1"
                >
                  <ReviewSummaryCard review={currentReview} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-5 sm:flex-row">
            {/* Pagination dots */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              {reviews.map((review, idx) => (
                <button
                  key={review.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Show review summary ${idx + 1}: ${review.reviewerName}`}
                  aria-current={idx === activeIndex ? "true" : undefined}
                  className={`h-2 rounded-full transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00E2F5] ${
                    idx === activeIndex
                      ? "w-7 bg-white/80"
                      : "w-2 bg-white/15 hover:bg-white/35"
                  }`}
                />
              ))}
            </div>

            <Link
              href="/reviews"
              className="inline-flex items-center gap-2 rounded-lg bg-[#0062F1] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0052CC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00E2F5]"
            >
              View All Reviews
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <p className="mt-5 text-xs leading-relaxed text-[#A1A1AA]/75">
            Cards display paraphrased summaries of genuine Google reviews for
            SureSupport Technology rather than verbatim quotes.
          </p>
        </MotionReveal>
      </div>
    </section>
  );
}
