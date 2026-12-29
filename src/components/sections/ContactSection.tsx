import { MapPin, Phone, Mail, Clock, ExternalLink } from "lucide-react";
import { siteConfig } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { AmbientBackground } from "@/components/ui/AmbientBackground";
import { ContactForm } from "./ContactForm";

interface ContactSectionProps {
  initialProgram?: string;
  hideHeading?: boolean;
}

export function ContactSection({
  initialProgram,
  hideHeading = false,
}: ContactSectionProps) {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-transparent py-20 sm:py-24 lg:py-28"
    >
      <AmbientBackground variant="contact" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {!hideHeading && (
          <MotionReveal className="mb-12">
            <SectionHeading
              eyebrow="Contact Us"
              title="Get in Touch with SureSupport Technology"
              description="Visit our Sanpada, Navi Mumbai office or send an enquiry regarding our technical training programs, curriculum, fees and upcoming batches."
            />
          </MotionReveal>
        )}

        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Contact Details + Map */}
          <MotionReveal className="min-w-0 space-y-6 lg:col-span-5">
            <div className="glass-panel rounded-[20px] p-5 sm:p-7">
              <h3 className="font-heading text-lg font-semibold text-[#FFFFFF]">
                Institute Details
              </h3>

              <ul className="mt-5 space-y-5 text-sm">
                <li className="flex items-start gap-3.5">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.04] text-[#3B82F6]">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-semibold text-[#F8FAFC]">Office Address</p>
                    <p className="mt-1 leading-relaxed text-[#A1A1AA]">
                      {siteConfig.address.full}
                    </p>
                    <a
                      href={siteConfig.address.mapsQueryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#22D3EE] transition-colors hover:text-[#3B82F6]"
                    >
                      Get Directions on Google Maps
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.04] text-[#3B82F6]">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-semibold text-[#F8FAFC]">Phone / WhatsApp</p>
                    {siteConfig.contact.phoneDisplay ? (
                      <a
                        href={`tel:${siteConfig.contact.phoneDisplay.replace(/\s+/g, "")}`}
                        className="mt-1 block text-[#A1A1AA] hover:text-[#F8FAFC]"
                      >
                        {siteConfig.contact.phoneDisplay}
                      </a>
                    ) : (
                      <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                        Official contact number to be published. Please use the
                        enquiry form or visit our office.
                      </p>
                    )}
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.04] text-[#3B82F6]">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-semibold text-[#F8FAFC]">Email</p>
                    {siteConfig.contact.email ? (
                      <a
                        href={`mailto:${siteConfig.contact.email}`}
                        className="mt-1 block text-[#A1A1AA] hover:text-[#F8FAFC]"
                      >
                        {siteConfig.contact.email}
                      </a>
                    ) : (
                      <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                        Official email address to be published.
                      </p>
                    )}
                  </div>
                </li>

                {siteConfig.contact.officeHours && (
                  <li className="flex items-start gap-3.5">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.04] text-[#3B82F6]">
                      <Clock className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-semibold text-[#F8FAFC]">Office Hours</p>
                      <p className="mt-1 text-[#A1A1AA]">
                        {siteConfig.contact.officeHours}
                      </p>
                    </div>
                  </li>
                )}
              </ul>
            </div>

            {/* Embedded Google Map */}
            <div className="glass-panel overflow-hidden rounded-[20px]">
              <iframe
                title="SureSupport Technology Location — ShivTriveni Galleria, Sanpada, Navi Mumbai"
                src={siteConfig.address.mapsEmbedUrl}
                width="100%"
                className="block h-[240px] w-full sm:h-[290px] lg:h-[310px]"
                style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) contrast(0.95)" }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </MotionReveal>

          {/* Enquiry Form */}
          <MotionReveal delay={0.1} className="min-w-0 lg:col-span-7">
            <ContactForm initialProgram={initialProgram} />
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
