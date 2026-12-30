"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight, MessageCircle } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { buildWhatsAppUrl, siteConfig } from "@/data/site";
import { BrandLogo } from "./BrandLogo";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const whatsappUrl = buildWhatsAppUrl(
    `Hello ${siteConfig.name}, I would like to enquire about your IT training programs.`
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-white/[0.08] bg-[#050505]/65 backdrop-blur-md"
          : "border-b border-white/[0.04] bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:h-[72px] sm:px-6 lg:px-8">
        <BrandLogo />

        {/* Desktop navigation */}
        <nav aria-label="Main navigation" className="hidden lg:flex lg:items-center lg:gap-0.5 xl:gap-1">
          {siteConfig.navLinks.map((item) => {
            const isActive =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative whitespace-nowrap rounded-lg px-2 py-2 text-[13px] font-medium transition-colors xl:px-3.5 xl:text-sm ${
                  isActive
                    ? "text-[#F8FAFC]"
                    : "text-[#A1A1AA] hover:text-[#F8FAFC]"
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-indicator"
                    className="absolute inset-x-2 bottom-0.5 h-px bg-gradient-to-r from-[#0062F1] to-[#00E2F5] xl:inset-x-3.5"
                    transition={{ type: "spring", stiffness: 420, damping: 36 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTAs + mobile toggle */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          {whatsappUrl && (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="hidden sm:inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#25D366]/40 bg-[#25D366]/12 px-3 py-2 text-[13px] font-semibold text-[#25D366] transition-all hover:border-[#25D366]/70 hover:bg-[#25D366]/20 xl:px-3.5 xl:py-2.5 xl:text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span className="hidden xl:inline">WhatsApp</span>
            </a>
          )}
          <Link
            href="/contact#enquiry-form"
            className="hidden sm:inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#0062F1] px-3.5 py-2 text-[13px] font-semibold text-white transition-all hover:bg-[#0052CC] xl:px-4 xl:py-2.5 xl:text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00E2F5]"
          >
            Enquire Now
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.1] bg-white/[0.04] text-[#FFFFFF] transition-colors hover:border-white/25 lg:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00E2F5]"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="overflow-hidden border-t border-white/[0.08] bg-[#050505]/88 backdrop-blur-md lg:hidden"
          >
            <div className="mx-auto max-w-7xl space-y-1 px-4 py-4 sm:px-6">
              {siteConfig.navLinks.map((item) => {
                const isActive =
                  item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between rounded-lg px-3.5 py-3 text-sm font-medium transition-colors ${
                      isActive
                        ? "border border-white/[0.12] bg-white/[0.06] text-[#FFFFFF]"
                        : "text-[#A1A1AA] hover:bg-white/[0.04] hover:text-[#FFFFFF]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-[#22D3EE]"
                        aria-hidden="true"
                      />
                    )}
                  </Link>
                );
              })}
              <div className="space-y-2.5 pt-3">
                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#25D366]/40 bg-[#25D366]/12 px-4 py-3 text-sm font-semibold text-[#25D366] transition-colors hover:border-[#25D366]/70 hover:bg-[#25D366]/20"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    WhatsApp
                  </a>
                )}
                <Link
                  href="/contact#enquiry-form"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0062F1] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0052CC]"
                >
                  Enquire Now
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
