"use client";

import { useState, useEffect, type FormEvent } from "react";
import { Check, Copy, MessageCircle, Send, Info } from "lucide-react";
import { enquiryProgramOptions } from "@/data/programs";
import { buildWhatsAppUrl, siteConfig } from "@/data/site";

interface ContactFormProps {
  initialProgram?: string;
}

export function ContactForm({ initialProgram }: ContactFormProps) {
  const matchedInitial =
    initialProgram &&
    enquiryProgramOptions.includes(
      initialProgram as (typeof enquiryProgramOptions)[number]
    )
      ? initialProgram
      : enquiryProgramOptions[0];

  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [program, setProgram] = useState<string>(matchedInitial);
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [preparedMessage, setPreparedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const hasWhatsAppConfigured = Boolean(siteConfig.contact.whatsappNumber);

  useEffect(() => {
    if (
      initialProgram &&
      enquiryProgramOptions.includes(
        initialProgram as (typeof enquiryProgramOptions)[number]
      )
    ) {
      setProgram(initialProgram);
    }
  }, [initialProgram]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setCopied(false);

    if (!fullName.trim()) {
      setError("Please enter your full name.");
      return;
    }
    if (!/^[0-9+\-\s()]{8,18}$/.test(mobile.trim())) {
      setError("Please enter a valid mobile number.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    const formatted = [
      `Hello ${siteConfig.name},`,
      "",
      "I would like to enquire about your training programs:",
      `• Full Name: ${fullName.trim()}`,
      `• Mobile Number: ${mobile.trim()}`,
      `• Email Address: ${email.trim()}`,
      `• Interested Program: ${program}`,
      message.trim() ? `• Message: ${message.trim()}` : null,
    ]
      .filter((line): line is string => line !== null)
      .join("\n");

    const whatsappUrl = buildWhatsAppUrl(formatted);
    if (whatsappUrl) {
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
      setPreparedMessage(formatted);
      return;
    }

    setPreparedMessage(formatted);
  };

  const handleCopy = async () => {
    if (!preparedMessage) return;
    try {
      await navigator.clipboard.writeText(preparedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const inputClasses =
    "mt-2 w-full rounded-lg border border-white/[0.09] bg-white/[0.03] px-4 py-3 text-sm text-[#FFFFFF] placeholder-[#A1A1AA]/55 backdrop-blur-sm transition-colors focus:border-white/25 focus:bg-white/[0.05] focus:outline-none focus:ring-2 focus:ring-white/10";

  return (
    <div
      id="enquiry-form"
      className="glass-panel rounded-[20px] p-5 sm:p-8 scroll-mt-24"
    >
      <div className="mb-6">
        <h3 className="font-heading text-xl font-semibold text-[#F8FAFC]">
          Send a Training Enquiry
        </h3>
        <p className="mt-1.5 text-sm text-[#A1A1AA]">
          Share your details and preferred training program to enquire about
          curriculum, fees, batch timings and course duration.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        <div>
          <label
            htmlFor="full-name"
            className="block text-xs font-semibold uppercase tracking-wider text-[#F8FAFC]"
          >
            Full Name <span className="text-[#22D3EE]">*</span>
          </label>
          <input
            id="full-name"
            name="fullName"
            type="text"
            required
            autoComplete="name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Enter your full name"
            className={inputClasses}
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="mobile"
              className="block text-xs font-semibold uppercase tracking-wider text-[#F8FAFC]"
            >
              Mobile Number <span className="text-[#22D3EE]">*</span>
            </label>
            <input
              id="mobile"
              name="mobile"
              type="tel"
              required
              autoComplete="tel"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              placeholder="+91 XXXXX XXXXX"
              className={inputClasses}
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-xs font-semibold uppercase tracking-wider text-[#F8FAFC]"
            >
              Email Address <span className="text-[#22D3EE]">*</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className={inputClasses}
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="training-program"
            className="block text-xs font-semibold uppercase tracking-wider text-[#F8FAFC]"
          >
            Interested Training Program <span className="text-[#22D3EE]">*</span>
          </label>
          <select
            id="training-program"
            name="program"
            value={program}
            onChange={(e) => setProgram(e.target.value)}
            className={inputClasses}
          >
            {enquiryProgramOptions.map((option) => (
              <option key={option} value={option} className="bg-[#0D0D0D] text-[#F8FAFC]">
                {option}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="message"
            className="block text-xs font-semibold uppercase tracking-wider text-[#F8FAFC]"
          >
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Let us know your questions about batches, curriculum or background..."
            className={`${inputClasses} resize-y`}
          />
        </div>

        {error && (
          <p
            role="alert"
            className="rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-2.5 text-sm text-red-200"
          >
            {error}
          </p>
        )}

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#3B82F6] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#2563EB] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
        >
          {hasWhatsAppConfigured ? (
            <>
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Continue to WhatsApp
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              Prepare Enquiry Message
            </>
          )}
        </button>

        {!hasWhatsAppConfigured && (
          <div className="flex items-start gap-2.5 rounded-xl border border-white/[0.07] bg-white/[0.025] px-4 py-3 text-xs leading-relaxed text-[#A1A1AA]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#00E5FF]" aria-hidden="true" />
            <span>
              Direct WhatsApp redirection activates automatically once the official
              business WhatsApp number is configured in{" "}
              <code className="rounded bg-white/[0.07] px-1 py-0.5 text-[#FFFFFF]">
                src/data/site.ts
              </code>
              .
            </span>
          </div>
        )}
      </form>

      {preparedMessage && (
        <div
          role="status"
          className="mt-6 rounded-xl border border-white/[0.08] bg-white/[0.03] p-5 backdrop-blur-[10px]"
        >
          <div className="flex items-center justify-between gap-3">
            <p className="font-heading text-sm font-semibold text-[#F8FAFC]">
              {hasWhatsAppConfigured
                ? "WhatsApp Enquiry Ready"
                : "Your Enquiry Message Is Ready"}
            </p>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.09] bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-[#22D3EE] transition-colors hover:border-white/22 hover:bg-white/[0.08]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  Copy
                </>
              )}
            </button>
          </div>
          <pre className="mt-3 overflow-x-auto whitespace-pre-wrap break-words rounded-lg border border-white/[0.07] bg-white/[0.025] p-3.5 font-sans text-xs leading-relaxed text-[#A1A1AA]">
            {preparedMessage}
          </pre>
          {hasWhatsAppConfigured ? (
            <a
              href={buildWhatsAppUrl(preparedMessage) ?? "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 rounded-lg bg-[#25D366] px-4 py-2 text-xs font-semibold text-[#050505] transition-colors hover:bg-[#22c35e]"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              Open in WhatsApp
            </a>
          ) : (
            <p className="mt-3 text-xs text-[#A1A1AA]/85">
              Please share this message when contacting SureSupport Technology or
              visit our Sanpada, Navi Mumbai office.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
