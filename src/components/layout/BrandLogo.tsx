import Link from "next/link";
import { siteConfig } from "@/data/site";

interface BrandLogoProps {
  size?: "sm" | "md";
}

export function BrandLogo({ size = "md" }: BrandLogoProps) {
  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] rounded-lg"
      aria-label={`${siteConfig.name} home`}
    >
      <span
        className={`relative inline-flex items-center justify-center rounded-lg border border-[#262626] bg-[#0D0D0D] transition-colors group-hover:border-[#3B82F6]/60 ${
          size === "sm" ? "h-8 w-8" : "h-9 w-9"
        }`}
      >
        <svg
          width={size === "sm" ? 18 : 20}
          height={size === "sm" ? 18 : 20}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M4 17.5L9.5 12L4 6.5"
            stroke="#3B82F6"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12.5 17.5H20"
            stroke="#22D3EE"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="16.5" cy="9" r="2.2" stroke="#F8FAFC" strokeWidth="1.8" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-heading font-semibold tracking-tight text-[#F8FAFC] ${
            size === "sm" ? "text-[15px]" : "text-[16px]"
          }`}
        >
          SureSupport
        </span>
        <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#22D3EE]">
          Technology
        </span>
      </span>
    </Link>
  );
}
