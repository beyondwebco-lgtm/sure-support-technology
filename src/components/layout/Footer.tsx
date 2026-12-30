import Link from "next/link";
import { MapPin, Mail, Phone, ExternalLink, Clock, MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/site";
import { trainingPrograms } from "@/data/programs";
import { BrandLogo } from "./BrandLogo";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const socialEntries = [
    { key: "LinkedIn", href: siteConfig.socialLinks.linkedin },
    { key: "Instagram", href: siteConfig.socialLinks.instagram },
    { key: "YouTube", href: siteConfig.socialLinks.youtube },
    { key: "Facebook", href: siteConfig.socialLinks.facebook },
  ];

  const activeSocials = socialEntries.filter((entry): entry is { key: string; href: string } =>
    Boolean(entry.href)
  );

  return (
    <footer className="relative z-10 border-t border-white/[0.08] bg-transparent text-[#A1A1AA]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          {/* Brand column */}
          <div className="space-y-5">
            <BrandLogo />
            <p className="text-sm leading-relaxed text-[#A1A1AA]">
              {siteConfig.description}
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.07] bg-white/[0.035] px-3 py-1.5 text-xs font-medium text-[#E5E7EB] backdrop-blur-[10px]">
              <span className="h-1.5 w-1.5 rounded-full bg-white/70" aria-hidden="true" />
              {siteConfig.experience}
            </div>
            {/* Social links & WhatsApp Group */}
            <div className="pt-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#F8FAFC]">
                Connect
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {siteConfig.contact.whatsappGroupUrl && (
                  <a
                    href={siteConfig.contact.whatsappGroupUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#25D366]/35 bg-[#25D366]/10 px-3 py-1.5 text-xs font-medium text-[#25D366] transition-colors hover:border-[#25D366]/60 hover:bg-[#25D366]/20"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    WhatsApp Group
                  </a>
                )}
                {activeSocials.map((social) => (
                  <a
                    key={social.key}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-white/[0.08] bg-white/[0.035] px-3 py-1.5 text-xs text-[#A1A1AA] transition-colors hover:border-white/20 hover:text-[#F8FAFC]"
                  >
                    {social.key}
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                ))}
              </div>
              {activeSocials.length === 0 && !siteConfig.contact.whatsappGroupUrl && (
                <p className="mt-2 text-xs text-[#A1A1AA]/75">
                  Official social channels will be linked here soon.
                </p>
              )}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-[#F8FAFC]">
              Quick Links
            </h2>
            <ul className="mt-5 space-y-3 text-sm">
              {siteConfig.navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-[#22D3EE]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/privacy-policy"
                  className="transition-colors hover:text-[#22D3EE]"
                >
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Training programs */}
          <div>
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-[#F8FAFC]">
              Training Programs
            </h2>
            <ul className="mt-5 space-y-3 text-sm">
              {trainingPrograms.map((program) => (
                <li key={program.id}>
                  <Link
                    href={`/training-programs#${program.slug}`}
                    className="transition-colors hover:text-[#22D3EE]"
                  >
                    {program.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Address */}
          <div>
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-[#F8FAFC]">
              Office &amp; Contact
            </h2>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#3B82F6]"
                  aria-hidden="true"
                />
                <span className="leading-relaxed">
                  {siteConfig.address.full}
                </span>
              </li>

              <li className="flex items-start gap-3">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#3B82F6]"
                  aria-hidden="true"
                />
                {siteConfig.contact.phoneDisplay ? (
                  <a
                    href={`tel:${siteConfig.contact.phoneDisplay.replace(/\s+/g, "")}`}
                    className="break-all transition-colors hover:text-[#F8FAFC]"
                  >
                    {siteConfig.contact.phoneDisplay}
                  </a>
                ) : (
                  <Link
                    href="/contact#enquiry-form"
                    className="text-[#A1A1AA] transition-colors hover:text-[#22D3EE]"
                  >
                    Enquire online (phone to be published)
                  </Link>
                )}
              </li>

              <li className="flex items-start gap-3">
                <Mail
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#3B82F6]"
                  aria-hidden="true"
                />
                {siteConfig.contact.email ? (
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="break-all transition-colors hover:text-[#F8FAFC]"
                  >
                    {siteConfig.contact.email}
                  </a>
                ) : (
                  <Link
                    href="/contact#enquiry-form"
                    className="text-[#A1A1AA] transition-colors hover:text-[#22D3EE]"
                  >
                    Submit via enquiry form
                  </Link>
                )}
              </li>

              {siteConfig.contact.officeHours && (
                <li className="flex items-start gap-3">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#3B82F6]"
                    aria-hidden="true"
                  />
                  <span>{siteConfig.contact.officeHours}</span>
                </li>
              )}
            </ul>

            <a
              href={siteConfig.address.mapsQueryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-[#22D3EE] transition-colors hover:text-[#3B82F6]"
            >
              Open in Google Maps
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/[0.07] pt-8 text-xs text-[#A1A1AA] sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {siteConfig.name}. All rights reserved. Powered by Beyondwebco.com
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/privacy-policy" className="transition-colors hover:text-[#F8FAFC]">
              Privacy Policy
            </Link>
            <Link href="/contact" className="transition-colors hover:text-[#F8FAFC]">
              Contact Us
            </Link>
            <span className="text-[#A1A1AA]/70">Sanpada, Navi Mumbai</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
