import { Star, ExternalLink, Quote } from "lucide-react";
import {
  getReviewerInitials,
  googleReviewsMeta,
  type GoogleReviewEntry,
} from "@/data/reviews";

export function GoogleLogo({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29A7.18 7.18 0 0 1 4.9 12c0-.8.14-1.57.37-2.29V6.62H1.29A11.96 11.96 0 0 0 0 12c0 1.94.46 3.77 1.29 5.38l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
      />
    </svg>
  );
}

interface GoogleRatingSummaryProps {
  buttonLabel?: string;
}

export function GoogleRatingSummary({
  buttonLabel = "View All Google Reviews",
}: GoogleRatingSummaryProps) {
  return (
    <div className="luxury-glass-card flex flex-col items-start justify-between gap-5 p-5 sm:flex-row sm:items-center sm:gap-6 sm:px-8 sm:py-7">
      <div className="flex min-w-0 items-center gap-4 sm:gap-6">
        {/* Rating Ring matching SureSupport brand colors */}
        <div
          className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-full sm:h-[74px] sm:w-[74px]"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 80 80"
            className="absolute inset-0 h-full w-full -rotate-90"
          >
            <defs>
              <linearGradient
                id="ss-rating-ring"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#0062F1" />
                <stop offset="100%" stopColor="#00E2F5" />
              </linearGradient>
            </defs>
            <circle
              cx="40"
              cy="40"
              r="34"
              fill="none"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="5"
            />
            <circle
              cx="40"
              cy="40"
              r="34"
              fill="none"
              stroke="url(#ss-rating-ring)"
              strokeWidth="5"
              strokeLinecap="round"
            />
          </svg>
          <span className="font-heading text-lg font-semibold tracking-tight text-[#FFFFFF]">
            {googleReviewsMeta.overallRating.toFixed(1)}
            <span className="text-[11px] font-medium text-[#A1A1AA]">/5</span>
          </span>
        </div>

        {/* Stars + Heading + Subtitle */}
        <div>
          <div
            className="flex items-center gap-1"
            aria-label={`${googleReviewsMeta.overallRating.toFixed(1)} out of ${googleReviewsMeta.ratingOutOf} stars`}
          >
            {Array.from({ length: 5 }).map((_, index) => (
              <Star
                key={index}
                className="h-4.5 w-4.5 fill-[#FACC15] text-[#FACC15]"
                aria-hidden="true"
              />
            ))}
          </div>
          <div className="mt-2 flex items-center gap-2">
            <GoogleLogo className="h-4.5 w-4.5 shrink-0" />
            <p className="font-heading text-lg font-semibold tracking-tight text-[#FFFFFF] sm:text-xl">
              Google Rating
            </p>
          </div>
          <p className="mt-1 text-xs text-[#A1A1AA] sm:text-sm">
            Based on{" "}
            <span className="font-semibold text-[#FFFFFF]">
              {googleReviewsMeta.totalReviews} Google reviews
            </span>{" "}
            <span className="text-[#A1A1AA]/75">
              · Checked {googleReviewsMeta.dataCheckedDate}
            </span>
          </p>
        </div>
      </div>

      <a
        href={googleReviewsMeta.sourceUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-lg border border-white/[0.12] bg-white/[0.05] px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:border-white/25 hover:bg-white/[0.09] sm:w-auto focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00E2F5]"
      >
        {buttonLabel}
        <ExternalLink className="h-4 w-4 text-[#00E2F5]" aria-hidden="true" />
      </a>
    </div>
  );
}

export function ReviewSummaryCard({ review }: { review: GoogleReviewEntry }) {
  const initials = getReviewerInitials(review.reviewerName);

  return (
    <article className="luxury-glass-card flex h-full flex-col justify-between p-6 sm:p-7">
      <div>
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Quote
              className="h-4 w-4 text-white/35"
              aria-hidden="true"
            />
            <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#A1A1AA]">
              Review Summary
            </span>
          </div>

          {review.rating !== null ? (
            <div
              className="flex items-center gap-0.5"
              aria-label={`${review.rating} out of 5 stars`}
            >
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-3.5 w-3.5 ${
                    i < Math.round(review.rating ?? 0)
                      ? "fill-[#FACC15] text-[#FACC15]"
                      : "text-white/20"
                  }`}
                  aria-hidden="true"
                />
              ))}
            </div>
          ) : (
            <GoogleLogo className="h-4 w-4 opacity-90" />
          )}
        </div>

        <p className="mt-4 text-sm leading-relaxed text-[#F8FAFC]/90">
          {review.summary}
        </p>

        {review.isIndividualOutcome && (
          <p className="mt-3 text-[11px] leading-relaxed text-[#A1A1AA]/80">
            Personal experience reported on Google; individual outcomes vary.
          </p>
        )}
      </div>

      <div className="mt-6 flex items-center gap-3 pt-4">
        <div
          aria-hidden="true"
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.06] font-heading text-xs font-semibold text-[#FFFFFF]"
        >
          {initials}
        </div>
        <div className="min-w-0">
          <p className="truncate font-heading text-sm font-semibold text-[#FFFFFF]">
            {review.reviewerName}
          </p>
          <p className="text-xs text-[#A1A1AA]">
            Google Review · {review.source}
          </p>
        </div>
      </div>
    </article>
  );
}
