import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/data/site";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg";
}

export function BrandLogo({ size = "md" }: BrandLogoProps) {
  const heightClass =
    size === "sm"
      ? "h-7 w-auto sm:h-8"
      : size === "lg"
        ? "h-9 w-auto sm:h-11"
        : "h-7 w-auto sm:h-9 lg:h-9 xl:h-10";

  return (
    <Link
      href="/"
      className="group inline-flex shrink-0 items-center rounded-lg transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00E2F5]"
      aria-label={`${siteConfig.name} home`}
    >
      <Image
        src="/images/suresupport-logo.png"
        alt={siteConfig.name}
        width={1953}
        height={458}
        priority
        className={`${heightClass} object-contain`}
      />
    </Link>
  );
}
