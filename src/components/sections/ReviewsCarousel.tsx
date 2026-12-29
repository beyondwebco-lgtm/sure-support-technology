"use client";

import { useState, useRef, type PointerEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Star, MessageSquareQuote, ArrowRight } from "lucide-react";
import { getVisibleReviews, type StudentReview } from "@/data/reviews";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { AmbientBackground } from "@/components/ui/AmbientBackground";

function ReviewCard({ review }: { review: StudentReview }) {
  const safeRating = Math.min(5, Math.max(1, Math.round(review.rating)));

  return (
    <article className="glass-card flex h-full flex-col justify-between rounded-[20px] p-7">
      <div className="relative z-10">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-1" aria-label={`${safeRating} out of 5 stars`}>
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`h-4 w-4 ${
                  i < safeRating
                    ? "fill-[#00E5FF] text-[#00E5FF]"
                    : "text-white/15"
                }`}
                aria-hidden="true"
              />
            ))}
          </div>

          {review.isPlaceholder && (
            <span className="rounded-full border border-amber-500/40 bg-amber-500/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-amber-300">
              Dev Placeholder
            </span>
          )}
        </div>

        <p className="mt-5 text-sm leading-relaxed text-[#F8FAFC]/90 sm:text-[15px]">
          &ldquo;{review.quote}&rdquo;
        </p>
      </div>

      <div className="relative z-10 mt-7 flex items-center gap-3.5 border-t border-white/[0.08] pt-5">
        {review.photoUrl ? (
          <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-white/10">
            <Image
              src={review.photoUrl}
              alt={review.name}
              fill
              sizes="44px"
              className="object-cover"
            />
          </div>
        ) : (
          <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.04] font-heading text-xs font-semibold text-[#E5E7EB]">
            {review.initials}
          </div>
        )}
        <div className="min-w-0">
          <p className="truncate font-heading text-sm font-semibold text-[#FFFFFF]">
            {review.name}
          </p>
          <p className="truncate text-xs text-[#A1A1AA]">{review.program}</p>
        </div>
      </div>
    </article>
  );
}

export function ReviewsCarousel() {
  const { reviews, isShowingPlaceholders } = getVisibleReviews();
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
      <AmbientBackground variant="reviews" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Student Reviews"
            title="What Our Students Say"
            description="Verified feedback from learners who have completed training with SureSupport Technology."
          />

          {count > 1 && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous review"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.035] text-[#FFFFFF] backdrop-blur-[10px] transition-colors hover:border-white/22 hover:bg-white/[0.07] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/35"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next review"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.035] text-[#FFFFFF] backdrop-blur-[10px] transition-colors hover:border-white/22 hover:bg-white/[0.07] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/35"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

        {isShowingPlaceholders && (
          <div className="mt-6 rounded-xl border border-amber-500/30 bg-amber-500/5 px-4 py-3 text-xs leading-relaxed text-amber-200/90">
            <strong>Development preview only:</strong> These sample cards are visible
            only in development mode and are automatically hidden in production builds.
            Replace them with genuine verified reviews in{" "}
            <code className="rounded bg-black/40 px-1.5 py-0.5 text-amber-100">
              src/data/reviews.ts
            </code>
            .
          </div>
        )}

        <MotionReveal delay={0.08} className="mt-10">
          {count > 0 ? (
            <>
              {/* Desktop multi-card view when 3+ reviews exist */}
              <div
                onPointerDown={handlePointerDown}
                onPointerUp={handlePointerUp}
                className="touch-pan-y select-none"
                role="region"
                aria-roledescription="carousel"
                aria-label="Student reviews"
              >
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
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
                        <ReviewCard review={item} />
                      </div>
                    );
                  })}
                </div>
              </div>

              {count > 1 && (
                <div className="mt-8 flex items-center justify-center gap-2">
                  {reviews.map((review, idx) => (
                    <button
                      key={review.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Show review ${idx + 1}`}
                      aria-current={idx === activeIndex ? "true" : undefined}
                      className={`h-2 rounded-full transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] ${
                        idx === activeIndex
                          ? "w-7 bg-white/80"
                          : "w-2 bg-white/15 hover:bg-white/35"
                      }`}
                    />
                  ))}
                </div>
              )}
            </>
          ) : (
            /* Truthful production state until verified reviews are added */
            <div className="glass-panel flex flex-col items-center rounded-[20px] border border-dashed border-white/[0.12] px-6 py-14 text-center sm:px-10">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-[#00E5FF]">
                <MessageSquareQuote className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-heading text-xl font-semibold text-[#FFFFFF]">
                Verified Student Reviews Coming Soon
              </h3>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#A1A1AA]">
                SureSupport Technology publishes only authentic feedback from genuine
                students. Verified reviews will appear here as they are collected.
              </p>
              <Link
                href="/contact#enquiry-form"
                className="mt-6 inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#050505]/45 px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:border-[#0066FF]/55 hover:text-[#00E5FF]"
              >
                Speak with our team
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          )}
        </MotionReveal>
      </div>
    </section>
  );
}
