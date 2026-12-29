import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { AmbientBackground } from "./AmbientBackground";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbLabel: string;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  breadcrumbLabel,
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-transparent py-14 sm:py-20 lg:py-24">
      <AmbientBackground variant="pageHeader" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-xs text-[#A1A1AA]">
          <Link href="/" className="transition-colors hover:text-[#FFFFFF]">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-white/25" aria-hidden="true" />
          <span className="text-[#E5E7EB]">{breadcrumbLabel}</span>
        </nav>

        <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.035] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D4D4D8] backdrop-blur-[10px]">
          <span className="h-1.5 w-1.5 rounded-full bg-white/70" aria-hidden="true" />
          {eyebrow}
        </span>

        <h1 className="mt-5 max-w-3xl font-heading text-[1.85rem] leading-[1.18] font-semibold tracking-tight text-[#FFFFFF] sm:text-5xl sm:leading-[1.12]">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
          {description}
        </p>
      </div>
    </section>
  );
}
