"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/data/site";

/**
 * Floating WhatsApp enquiry button.
 * Renders automatically ONLY once `siteConfig.contact.whatsappNumber` is configured.
 */
export function FloatingWhatsAppButton() {
  const url = buildWhatsAppUrl(
    "Hello SureSupport Technology, I would like to enquire about your IT training programs."
  );

  if (!url) {
    return null;
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with SureSupport Technology on WhatsApp"
      className="glass-card fixed right-4 bottom-4 z-40 inline-flex items-center gap-2 rounded-full px-3.5 py-2.5 text-sm font-semibold text-[#FFFFFF] hover:scale-105 sm:right-5 sm:bottom-5 sm:px-4 sm:py-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00E2F5]"
    >
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#25D366] text-white">
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
      </span>
      <span className="hidden sm:inline">WhatsApp Enquiry</span>
    </a>
  );
}
