"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { faqs } from "@/data/faqs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { AmbientBackground } from "@/components/ui/AmbientBackground";

export function FaqAccordion() {
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);

  return (
    <section className="relative overflow-hidden bg-transparent py-20 sm:py-24 lg:py-28">
      <AmbientBackground variant="faq" />
      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <SectionHeading
            eyebrow="FAQ"
            title="Frequently Asked Questions"
            description="Straightforward answers about our training programs, tools covered, placement assistance and enquiry process."
            align="center"
          />
        </MotionReveal>

        <MotionReveal delay={0.08} className="mt-12">
          <div className="glass-panel divide-y divide-white/[0.06] overflow-hidden rounded-[20px]">
            {faqs.map((faq) => {
              const isOpen = openId === faq.id;
              const triggerId = `faq-trigger-${faq.id}`;
              const panelId = `faq-panel-${faq.id}`;

              return (
                <div key={faq.id} className="transition-colors hover:bg-white/[0.025]">
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                    className="flex w-full items-center justify-between gap-3 px-4 py-4 text-left sm:gap-4 sm:px-6 sm:py-5 focus:outline-none focus-visible:bg-white/[0.04] focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/30"
                  >
                    <span className="break-words font-heading text-sm font-semibold text-[#FFFFFF] sm:text-base">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#A1A1AA] transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#00E5FF]" : ""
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
                        <div className="border-t border-white/[0.06] bg-white/[0.015] px-4 py-4 text-sm leading-relaxed text-[#A1A1AA] sm:px-6 sm:py-5">
                          <p>{faq.answer}</p>
                          {faq.extraParagraphs &&
                            faq.extraParagraphs.map((paragraph) => (
                              <p key={paragraph} className="mt-3">
                                {paragraph}
                              </p>
                            ))}
                          {faq.bullets && faq.bullets.length > 0 && (
                            <ul className="mt-3 space-y-1.5 pl-4 list-disc marker:text-[#00E2F5]">
                              {faq.bullets.map((bullet) => (
                                <li key={bullet.label}>
                                  <strong className="font-semibold text-[#FFFFFF]">
                                    {bullet.label}:
                                  </strong>{" "}
                                  {bullet.value}
                                </li>
                              ))}
                            </ul>
                          )}
                          {faq.note && (
                            <p className="mt-3 text-xs leading-relaxed text-[#A1A1AA]/85">
                              {faq.note}
                            </p>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
