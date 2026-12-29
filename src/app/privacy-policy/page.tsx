import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/data/site";
import { PageHeader } from "@/components/ui/PageHeader";
import { AmbientBackground } from "@/components/ui/AmbientBackground";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy policy explaining how ${siteConfig.name} handles enquiry information submitted through this website.`,
  alternates: {
    canonical: "/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Privacy Policy"
        description={`How ${siteConfig.name} respects and handles information shared through our website.`}
        breadcrumbLabel="Privacy Policy"
      />

      <section className="relative overflow-hidden bg-transparent py-18 sm:py-22">
        <AmbientBackground variant="about" />
        <div className="relative z-10 mx-auto max-w-3xl space-y-8 px-4 text-sm leading-relaxed text-[#A1A1AA] sm:px-6 sm:text-[15px]">
          <div className="glass-panel rounded-[20px] p-7 sm:p-9 space-y-7">
            <div>
              <h2 className="font-heading text-xl font-semibold text-[#F8FAFC]">
                1. Information Collection
              </h2>
              <p className="mt-3">
                This website is a static informational website for{" "}
                {siteConfig.name}. It does not use a backend database, user accounts,
                login systems or payment processing. When you complete the enquiry
                form, the details you enter (such as your name, mobile number, email
                address, selected training program and message) are formatted in your
                browser so you can send them directly to our team (including via
                WhatsApp once our official WhatsApp contact is enabled).
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl font-semibold text-[#F8FAFC]">
                2. How Enquiry Details Are Used
              </h2>
              <p className="mt-3">
                Information you choose to send to {siteConfig.name} is used solely to
                respond to your training enquiry, share curriculum or batch details,
                and provide requested guidance regarding our programs and placement
                assistance.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl font-semibold text-[#F8FAFC]">
                3. Third-Party Services &amp; Links
              </h2>
              <p className="mt-3">
                Our website embeds Google Maps to display our office location in
                Sanpada, Navi Mumbai, and may link to external platforms such as
                WhatsApp or official social media channels. External services operate
                under their own privacy policies and terms.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl font-semibold text-[#F8FAFC]">
                4. Trademarks &amp; Tool References
              </h2>
              <p className="mt-3">
                All technology, product and company names displayed across this
                website (including Java, Linux, Oracle, Dynatrace, AppDynamics,
                Grafana, Jira, Salesforce, Datadog and Sumo Logic) belong to their
                respective owners and are referenced strictly to describe training
                topics covered. No official partnership, endorsement or certification
                is implied.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl font-semibold text-[#F8FAFC]">
                5. Policy Updates
              </h2>
              <p className="mt-3">
                We may update this Privacy Policy from time to time as official
                communication channels or website features are updated.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl font-semibold text-[#F8FAFC]">
                6. Contact Information
              </h2>
              <p className="mt-3">
                For questions regarding this Privacy Policy or our training programs,
                please visit our office or reach out via our{" "}
                <Link
                  href="/contact"
                  className="font-semibold text-[#22D3EE] underline decoration-[#22D3EE]/40 underline-offset-4 hover:text-[#3B82F6]"
                >
                  Contact page
                </Link>
                .
              </p>
              <p className="mt-3 rounded-xl border border-white/[0.07] bg-white/[0.03] p-4 text-xs text-[#F8FAFC]/85">
                {siteConfig.name}
                <br />
                {siteConfig.address.full}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
