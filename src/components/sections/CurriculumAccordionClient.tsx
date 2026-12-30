"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { curriculumModules } from "@/data/curriculum";
import { CurriculumAccordion } from "./CurriculumAccordion";

export function CurriculumAccordionClient() {
  const searchParams = useSearchParams();
  const rawModule = searchParams.get("module");
  const normalized = rawModule ? rawModule.padStart(2, "0") : null;
  const isValidModule =
    normalized !== null &&
    curriculumModules.some((mod) => mod.number === normalized);
  const targetModule = isValidModule ? normalized : "06";

  useEffect(() => {
    if (!isValidModule || !normalized) return;
    const timer = window.setTimeout(() => {
      const el = document.getElementById(`module-${normalized}`);
      el?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 120);
    return () => window.clearTimeout(timer);
  }, [isValidModule, normalized]);

  return (
    <CurriculumAccordion enableFilter={true} defaultOpenNumber={targetModule} />
  );
}
