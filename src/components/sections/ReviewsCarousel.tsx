"use client";

import { useState, useRef, type PointerEvent } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { getFeaturedReviews } from "@/data/reviews";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionReveal } from "@/components/ui/MotionReveal";
import {
  GoogleRatingSummary,
  ReviewSummaryCard,
} from "@/components/reviews/GoogleBadge";

export function ReviewsCarousel() {
  const reviews = getFeaturedReviews();
  const [activeIndex, setActiveIndex] = useState(0);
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

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    pointerStartX.current = e.clientX;
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (pointerStartX.current === null) return;
    const delta = e.clientX - pointerStartX.current;
    pointerStartX.current = null;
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
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Google Reviews"
            title="Real Reviews. Real Learning Experiences."
            description="Discover what learners say about their training experience, technical skill development and professional guidance at SureSupport Technology."
          />

          <div className="flex items-center gap-3">
            {count > 1 && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous review"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.035] text-[#FFFFFF] transition-colors hover:border-white/20 hover:bg-white/[0.07] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next review"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.035] text-[#FFFFFF] transition-colors hover:border-white/20 hover:bg-white/[0.07] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Google Rating Summary Container */}
        <MotionReveal delay={0.05} className="mt-10">
          <GoogleRatingSummary buttonLabel="View All Google Reviews" />
        </MotionReveal>

        {/* Responsive Carousel: 1 card mobile, 2 cards tablet, 3 cards desktop */}
        <MotionReveal delay={0.1} className="mt-8">
          <div
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            className="touch-pan-y select-none"
            role="region"
            aria-roledescription="carousel"
            aria-label="Featured Google review summaries"
          >
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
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
                  <div key={`${item.id}-${offset}`} className={visibilityClass}>
                    <ReviewSummaryCard review={item} />
                  </div>
                );
              })}
            </div>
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
                  className={`h-2 rounded-full transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] ${
                    idx === activeIndex
                      ? "w-7 bg-white/80"
                      : "w-2 bg-white/15 hover:bg-white/35"
                  }`}
                />
              ))}
            </div>

            <Link
              href="/reviews"
              className="inline-flex items-center gap-2 rounded-lg bg-[#3B82F6] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#2563EB] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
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
