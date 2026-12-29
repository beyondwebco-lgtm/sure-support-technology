"use client";

import { useMemo, useState } from "react";
import { Search, X, ExternalLink, Info } from "lucide-react";
import {
  getHeldReviewsCount,
  getPublishedWrittenReviews,
  getRatingOnlyReviewsCount,
  googleReviewsMeta,
} from "@/data/reviews";
import {
  GoogleRatingSummary,
  ReviewSummaryCard,
} from "@/components/reviews/GoogleBadge";

const PAGE_SIZE = 12;

export function ReviewsDirectory() {
  const allPublished = useMemo(() => getPublishedWrittenReviews(), []);
  const ratingOnlyCount = useMemo(() => getRatingOnlyReviewsCount(), []);
  const heldCount = useMemo(() => getHeldReviewsCount(), []);

  const [query, setQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const filtered = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return allPublished;
    return allPublished.filter((review) =>
      review.reviewerName.toLowerCase().includes(trimmed)
    );
  }, [allPublished, query]);

  const displayed = filtered.slice(0, visibleCount);
  const hasMore = displayed.length < filtered.length;

  const handleQueryChange = (value: string) => {
    setQuery(value);
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <section className="relative overflow-hidden bg-transparent py-16 sm:py-20 lg:py-24">
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Overall Rating Summary */}
        <GoogleRatingSummary buttonLabel="Read Original Reviews on Google" />

        {/* Search & Count Bar */}
        <div className="flex flex-col items-stretch justify-between gap-4 sm:flex-row sm:items-center">
          <div className="relative w-full sm:max-w-sm">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#A1A1AA]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => handleQueryChange(e.target.value)}
              placeholder="Search by reviewer name..."
              aria-label="Search reviews by reviewer name"
              className="w-full rounded-lg border border-white/[0.08] bg-white/[0.035] py-2.5 pr-10 pl-10 text-sm text-[#FFFFFF] placeholder-[#A1A1AA]/65 backdrop-blur-[2px] transition-colors focus:border-white/25 focus:bg-white/[0.05] focus:outline-none focus:ring-2 focus:ring-white/10"
            />
            {query && (
              <button
                type="button"
                onClick={() => handleQueryChange("")}
                aria-label="Clear search"
                className="absolute top-1/2 right-3 -translate-y-1/2 text-[#A1A1AA] hover:text-[#FFFFFF]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <p className="text-xs text-[#A1A1AA] sm:text-sm">
            Showing{" "}
            <span className="font-semibold text-[#FFFFFF]">{displayed.length}</span>{" "}
            of{" "}
            <span className="font-semibold text-[#FFFFFF]">{filtered.length}</span>{" "}
            published written review summaries
          </p>
        </div>

        {/* Review Summaries Grid */}
        {displayed.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {displayed.map((review) => (
              <ReviewSummaryCard key={review.id} review={review} />
            ))}
          </div>
        ) : (
          <div className="luxury-glass-card p-10 text-center">
            <p className="font-heading text-lg font-semibold text-[#FFFFFF]">
              No matching reviewers found
            </p>
            <p className="mt-2 text-sm text-[#A1A1AA]">
              No published written review summary matched &ldquo;{query}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => handleQueryChange("")}
              className="mt-5 rounded-lg border border-white/[0.12] bg-white/[0.05] px-4 py-2 text-sm font-semibold text-[#FFFFFF] hover:bg-white/[0.09]"
            >
              Reset search
            </button>
          </div>
        )}

        {/* Load More & Read on Google Actions */}
        <div className="flex flex-col items-center justify-center gap-4 pt-2 sm:flex-row">
          {hasMore && (
            <button
              type="button"
              onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
              className="inline-flex items-center justify-center rounded-lg bg-[#3B82F6] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2563EB] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
            >
              Load More Reviews ({filtered.length - displayed.length} remaining)
            </button>
          )}
          <a
            href={googleReviewsMeta.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/[0.12] bg-white/[0.04] px-6 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors hover:border-white/25 hover:bg-white/[0.08]"
          >
            Read Original Reviews on Google
            <ExternalLink className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
          </a>
        </div>

        {/* Transparency Note */}
        <div className="luxury-glass-card flex items-start gap-3 p-5 text-xs leading-relaxed text-[#A1A1AA]">
          <Info
            className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]"
            aria-hidden="true"
          />
          <div className="space-y-1.5">
            <p>
              All entries above are paraphrased summaries of genuine Google reviews
              for <strong className="text-[#FFFFFF]">SureSupport Technology</strong>{" "}
              (checked {googleReviewsMeta.dataCheckedDate}). Individual star ratings
              are omitted on cards unless individually confirmed on Google.
            </p>
            <p>
              In addition to the {allPublished.length} published written review
              summaries,{" "}
              <strong className="text-[#FFFFFF]">
                {ratingOnlyCount} rating-only Google reviewers
              </strong>{" "}
              without written comments are included in the overall{" "}
              {googleReviewsMeta.overallRating.toFixed(1)}/
              {googleReviewsMeta.ratingOutOf} rating across{" "}
              {googleReviewsMeta.totalReviews} reviews.
              {heldCount > 0 && (
                <>
                  {" "}
                  {heldCount} additional written reviews are currently held from
                  publication pending attribution verification.
                </>
              )}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
