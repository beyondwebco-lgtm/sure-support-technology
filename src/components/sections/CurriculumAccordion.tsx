"use client";

import { useEffect, useState } from "react";
import { ChevronDown, CheckCircle2 } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { curriculumModules, type CurriculumModule } from "@/data/curriculum";

const categories = [
  "All",
  "Foundations",
  "Monitoring & Operations",
  "Troubleshooting & Technical",
  "Career & Communication",
] as const;

type CategoryFilter = (typeof categories)[number];

interface CurriculumAccordionProps {
  enableFilter?: boolean;
  defaultOpenNumber?: string | null;
}

export function CurriculumAccordion({
  enableFilter = true,
  defaultOpenNumber = "06",
}: CurriculumAccordionProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>("All");
  const [openNumbers, setOpenNumbers] = useState<string[]>(
    defaultOpenNumber ? [defaultOpenNumber] : []
  );

  useEffect(() => {
    if (!defaultOpenNumber) return;
    setSelectedCategory("All");
    setOpenNumbers((prev) =>
      prev.includes(defaultOpenNumber) ? prev : [defaultOpenNumber]
    );
  }, [defaultOpenNumber]);

  const visibleModules =
    selectedCategory === "All"
      ? curriculumModules
      : curriculumModules.filter((m) => m.category === selectedCategory);

  const toggleModule = (num: string) => {
    setOpenNumbers((prev) =>
      prev.includes(num) ? prev.filter((item) => item !== num) : [...prev, num]
    );
  };

  const allVisibleOpen =
    visibleModules.length > 0 &&
    visibleModules.every((m) => openNumbers.includes(m.number));

  const toggleAllVisible = () => {
    if (allVisibleOpen) {
      const visibleSet = new Set(visibleModules.map((m) => m.number));
      setOpenNumbers((prev) => prev.filter((num) => !visibleSet.has(num)));
    } else {
      setOpenNumbers(visibleModules.map((m) => m.number));
    }
  };

  return (
    <div className="space-y-6">
      {enableFilter && (
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="tablist"
            aria-label="Filter curriculum modules by category"
            className="flex flex-wrap gap-2"
          >
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-medium backdrop-blur-[10px] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white/35 ${
                    active
                      ? "border-white/22 bg-white/[0.09] text-[#FFFFFF]"
                      : "border-white/[0.07] bg-white/[0.03] text-[#A1A1AA] hover:border-white/18 hover:text-[#FFFFFF]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={toggleAllVisible}
            className="self-start text-xs font-semibold text-[#22D3EE] transition-colors hover:text-[#3B82F6] sm:self-auto"
          >
            {allVisibleOpen ? "Collapse all" : "Expand all"}
          </button>
        </div>
      )}

      <div className="glass-panel divide-y divide-white/[0.06] overflow-hidden rounded-[20px]">
        {visibleModules.map((mod: CurriculumModule) => {
          const isOpen = openNumbers.includes(mod.number);
          const panelId = `curriculum-panel-${mod.number}`;
          const triggerId = `curriculum-trigger-${mod.number}`;

          return (
            <div
              key={mod.number}
              id={`module-${mod.number}`}
              className="scroll-mt-24 transition-colors hover:bg-white/[0.025]"
            >
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleModule(mod.number)}
                className="flex w-full items-center justify-between gap-3 px-4 py-4 text-left sm:gap-4 sm:px-7 sm:py-5 focus:outline-none focus-visible:bg-white/[0.04] focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/30"
              >
                <div className="flex min-w-0 items-center gap-4">
                  <span
                    className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border font-heading text-xs font-semibold transition-colors ${
                      isOpen
                        ? "border-white/20 bg-white/[0.08] text-[#FFFFFF]"
                        : "border-white/[0.08] bg-white/[0.035] text-[#A1A1AA]"
                    }`}
                  >
                    {mod.number}
                  </span>
                  <div className="min-w-0">
                    <span className="block break-words font-heading text-sm font-semibold text-[#FFFFFF] sm:text-base">
                      Module {mod.number} {mod.title}
                    </span>
                    <span className="mt-0.5 block text-[11px] uppercase tracking-wider text-[#A1A1AA]/80">
                      {mod.category}
                      {mod.topics.length > 0 ? ` · ${mod.topics.length} key topics` : ""}
                    </span>
                  </div>
                </div>

                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-[#A1A1AA] transition-transform duration-200 ${
                    isOpen ? "rotate-180 text-[#22D3EE]" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.22, ease: "easeOut" }}
                    className="overflow-hidden"
                  >
                    <div className="border-t border-white/[0.06] bg-white/[0.015] px-4 py-4 sm:px-7 sm:py-5 sm:pl-[4.75rem]">
                      <p className="text-sm leading-relaxed text-[#A1A1AA]">
                        {mod.summary}
                      </p>

                      {mod.topics.length > 0 && (
                        <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                          {mod.topics.map((topic) => (
                            <li
                              key={topic}
                              className="flex items-start gap-2.5 text-sm text-[#F8FAFC]/90"
                            >
                              <CheckCircle2
                                className="mt-0.5 h-4 w-4 shrink-0 text-[#3B82F6]"
                                aria-hidden="true"
                              />
                              <span>{topic}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
