import { CheckCircle2, Terminal, TicketCheck } from "lucide-react";
import { teachingMethodData } from "@/data/teachingMethod";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionReveal } from "@/components/ui/MotionReveal";

const sampleIncidents = [
  {
    id: "IR23040001",
    subject: "Test Skill Detail",
    service: "Application",
    status: "Opened",
    priority: "Medium",
  },
  {
    id: "SR22110003",
    subject: "Database Request Check",
    service: "Demo",
    status: "Assigned",
    priority: "Low",
  },
  {
    id: "IR22110002",
    subject: "Test Non-SLA",
    service: "SYSLOG",
    status: "Assigned",
    priority: "Low",
  },
  {
    id: "SR22110002",
    subject: "Incident Triage Practice",
    service: "IT Services",
    status: "Assigned",
    priority: "High",
  },
  {
    id: "SR22110001",
    subject: "Critical Queue Review",
    service: "IT Services",
    status: "Assigned",
    priority: "Critical",
  },
];

const statusBars = [
  { label: "Accepted", width: "12%" },
  { label: "Responded", width: "22%" },
  { label: "Pending", width: "18%" },
  { label: "Progress", width: "44%" },
  { label: "Assigned", width: "78%" },
  { label: "Opened", width: "86%" },
];

export function TeachingMethodSection({
  hideHeading = false,
}: {
  hideHeading?: boolean;
} = {}) {
  const data = teachingMethodData;

  return (
    <section
      id="method"
      className="relative overflow-hidden bg-transparent py-16 sm:py-22 lg:py-24 scroll-mt-20"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-20">
        {/* 1. Heading & Intro */}
        {!hideHeading ? (
          <MotionReveal>
            <SectionHeading
              eyebrow={data.eyebrow}
              title={data.heading}
              description={data.intro}
            />
            <p className="mt-4 font-heading text-lg font-semibold text-[#00E2F5] sm:text-xl">
              {data.subheading}
            </p>
          </MotionReveal>
        ) : (
          <MotionReveal>
            <p className="font-heading text-xl font-semibold text-[#00E2F5] sm:text-2xl">
              {data.subheading}
            </p>
          </MotionReveal>
        )}

        {/* 2. Daily Structure (3 stacked cards) + 3 Outcome Pillars */}
        <div className="space-y-8">
          <MotionReveal>
            <h3 className="font-heading text-xl font-semibold text-[#FFFFFF] sm:text-2xl">
              Daily structure
            </h3>
            <div className="mt-5 space-y-3.5">
              {data.dailyStructure.map((item) => (
                <div
                  key={item.step}
                  className="luxury-glass-card flex flex-col gap-1.5 px-5 py-4 sm:flex-row sm:items-center sm:gap-4 sm:px-6 sm:py-5"
                >
                  <span className="inline-flex w-fit shrink-0 items-center rounded-full border border-white/[0.1] bg-white/[0.04] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#00E2F5]">
                    {item.step}
                  </span>
                  <p className="text-sm leading-relaxed text-[#E5E7EB] sm:text-base">
                    <strong className="font-semibold text-[#FFFFFF]">
                      {item.label}:
                    </strong>{" "}
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </MotionReveal>

          <MotionReveal delay={0.06}>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {data.pillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="luxury-glass-card relative overflow-hidden p-5 sm:p-6"
                >
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#0062F1] to-[#00E2F5]"
                  />
                  <h4 className="font-heading text-lg font-semibold text-[#00E2F5]">
                    {pillar.title}
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </MotionReveal>
        </div>

        {/* 3. What We Focus On */}
        <MotionReveal>
          <h3 className="font-heading text-xl font-semibold text-[#FFFFFF] sm:text-2xl">
            {data.focusHeading}
          </h3>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {data.focusItems.map((item) => (
              <div
                key={item}
                className="luxury-glass-card flex items-start gap-3 p-5"
              >
                <CheckCircle2
                  className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#00E2F5]"
                  aria-hidden="true"
                />
                <p className="text-sm leading-relaxed text-[#F8FAFC]/92">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </MotionReveal>

        {/* 4. Why the Banking Domain + Log Analysis Terminal Example */}
        <MotionReveal>
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="min-w-0 lg:col-span-5">
              <h3 className="font-heading text-xl font-semibold text-[#FFFFFF] sm:text-2xl">
                {data.bankingHeading}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-[#A1A1AA]">
                {data.bankingDescription}
              </p>
              <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.035] px-3.5 py-1.5 text-xs font-medium text-[#D4D4D8]">
                <Terminal className="h-3.5 w-3.5 text-[#00E2F5]" aria-hidden="true" />
                {data.logCaption}
              </p>
            </div>

            <div className="min-w-0 lg:col-span-7">
              <div className="luxury-glass-card overflow-hidden">
                <div className="flex items-center justify-between border-b border-white/[0.08] bg-white/[0.025] px-4 py-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-white/20" aria-hidden="true" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" aria-hidden="true" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/10" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-[11px] text-[#A1A1AA]">
                    ~/log_analysis — server.log
                  </span>
                  <span className="w-8" aria-hidden="true" />
                </div>

                <div className="space-y-3 overflow-x-auto p-4 font-mono text-[10.5px] leading-relaxed text-[#E5E7EB] sm:p-5 sm:text-[12px]">
                  <div>
                    <p className="whitespace-nowrap">
                      <span className="text-[#00E2F5]">~/log_analysis</span>{" "}
                      <span className="text-[#FFFFFF]">head -n 5 server.log</span>
                    </p>
                    <p className="whitespace-nowrap text-[#A1A1AA]">
                      2023-05-01 10:15:30 INFO Server started
                    </p>
                    <p className="whitespace-nowrap text-[#A1A1AA]">
                      2023-05-01 10:15:35 DEBUG Initializing database connection
                    </p>
                    <p className="whitespace-nowrap text-[#F87171]">
                      2023-05-01 10:15:40 ERROR Failed to connect to database
                    </p>
                    <p className="whitespace-nowrap text-[#A1A1AA]">
                      2023-05-01 10:15:45 INFO Retrying database connection
                    </p>
                    <p className="whitespace-nowrap text-[#A1A1AA]">
                      2023-05-01 10:15:50 INFO Database connected successfully
                    </p>
                  </div>

                  <div>
                    <p className="whitespace-nowrap">
                      <span className="text-[#00E2F5]">~/log_analysis</span>{" "}
                      <span className="text-[#FFFFFF]">tail -n 3 server.log</span>
                    </p>
                    <p className="whitespace-nowrap text-[#A1A1AA]">
                      2023-05-01 10:16:10 DEBUG Received user login request
                    </p>
                    <p className="whitespace-nowrap text-[#A1A1AA]">
                      2023-05-01 10:16:15 INFO User authenticated successfully
                    </p>
                    <p className="whitespace-nowrap text-[#F87171]">
                      2023-05-01 10:16:20 ERROR 404: Page not found
                    </p>
                  </div>

                  <div>
                    <p className="whitespace-nowrap">
                      <span className="text-[#00E2F5]">~/log_analysis</span>{" "}
                      <span className="text-[#FFFFFF]">grep -i &quot;ERROR&quot; server.log</span>
                    </p>
                    <p className="whitespace-nowrap text-[#F87171]">
                      2023-05-01 10:15:40 ERROR Failed to connect to database
                    </p>
                    <p className="whitespace-nowrap text-[#F87171]">
                      2023-05-01 10:16:20 ERROR 404: Page not found
                    </p>
                  </div>
                </div>
              </div>
              <p className="mt-2.5 text-xs text-[#A1A1AA]/85">
                {data.logCaption}
              </p>
            </div>
          </div>
        </MotionReveal>

        {/* 5. Interview Preparation & Placement Assistance */}
        <MotionReveal>
          <h3 className="font-heading text-xl font-semibold text-[#FFFFFF] sm:text-2xl">
            {data.interviewPrepHeading}
          </h3>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {data.interviewPrepItems.map((item) => (
              <div
                key={item}
                className="luxury-glass-card flex items-center gap-3 p-4 sm:p-5"
              >
                <CheckCircle2
                  className="h-4.5 w-4.5 shrink-0 text-[#00E2F5]"
                  aria-hidden="true"
                />
                <span className="text-sm font-medium text-[#F8FAFC]/92">
                  {item}
                </span>
              </div>
            ))}
          </div>

          {/* Placement support after mock interview callout */}
          <div className="luxury-glass-card relative mt-8 overflow-hidden p-6 sm:p-7">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#0062F1] to-[#00E2F5]"
            />
            <h4 className="font-heading text-lg font-semibold text-[#00E2F5]">
              {data.placementCalloutHeading}
            </h4>
            <p className="mt-2.5 text-sm leading-relaxed text-[#E5E7EB]/90 sm:text-[15px]">
              {data.placementCalloutBody}
            </p>
            <p className="mt-2 text-xs text-[#A1A1AA]">
              {data.placementCalloutNote}
            </p>
          </div>
        </MotionReveal>

        {/* 6. Practise Real-Time Incident Questions Preview */}
        <MotionReveal>
          <div className="luxury-glass-card overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-white/[0.025] px-4 py-3 sm:px-6">
              <div className="flex items-center gap-2">
                <TicketCheck
                  className="h-4 w-4 text-[#00E2F5]"
                  aria-hidden="true"
                />
                <span className="font-heading text-sm font-semibold text-[#FFFFFF]">
                  Incident Practice Dashboard
                </span>
              </div>
              <span className="text-[11px] text-[#A1A1AA]">
                {data.incidentCaption}
              </span>
            </div>

            <div className="space-y-6 p-4 sm:p-6">
              {/* Top Stats + Status Distribution */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
                <div className="grid grid-cols-2 gap-4 md:col-span-4 md:grid-cols-1">
                  <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-4 text-center">
                    <p className="text-[11px] font-medium text-[#A1A1AA]">
                      Number of Incident
                    </p>
                    <p className="mt-1 font-heading text-2xl font-semibold text-[#00E2F5] sm:text-3xl">
                      40
                    </p>
                    <p className="text-[10px] text-[#A1A1AA]/75">Tickets</p>
                  </div>
                  <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-4 text-center">
                    <p className="text-[11px] font-medium text-[#A1A1AA]">
                      Number of InProgress
                    </p>
                    <p className="mt-1 font-heading text-2xl font-semibold text-[#3B82F6] sm:text-3xl">
                      12
                    </p>
                    <p className="text-[10px] text-[#A1A1AA]/75">Tickets</p>
                  </div>
                </div>

                <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-4 md:col-span-8">
                  <p className="text-xs font-semibold text-[#FFFFFF]">
                    Status Of Incident
                  </p>
                  <div className="mt-4 space-y-2.5">
                    {statusBars.map((bar) => (
                      <div
                        key={bar.label}
                        className="flex items-center gap-3 text-[11px]"
                      >
                        <span className="w-20 shrink-0 text-[#A1A1AA]">
                          {bar.label}
                        </span>
                        <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-white/[0.06]">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-[#0062F1] to-[#00E2F5]"
                            style={{ width: bar.width }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Responsive Incident Queue Table */}
              <div className="overflow-x-auto rounded-xl border border-white/[0.08]">
                <table className="w-full min-w-[560px] text-left text-xs">
                  <thead className="border-b border-white/[0.08] bg-white/[0.03] text-[10px] font-semibold uppercase tracking-wider text-[#A1A1AA]">
                    <tr>
                      <th className="px-4 py-2.5">Ticket</th>
                      <th className="px-4 py-2.5">Subject</th>
                      <th className="px-4 py-2.5">Service</th>
                      <th className="px-4 py-2.5">Status</th>
                      <th className="px-4 py-2.5">Priority</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.06] text-[#E5E7EB]">
                    {sampleIncidents.map((row) => (
                      <tr key={row.id} className="hover:bg-white/[0.025]">
                        <td className="px-4 py-2.5 font-mono text-[11px] text-[#00E2F5]">
                          {row.id}
                        </td>
                        <td className="px-4 py-2.5">{row.subject}</td>
                        <td className="px-4 py-2.5 text-[#A1A1AA]">
                          {row.service}
                        </td>
                        <td className="px-4 py-2.5">{row.status}</td>
                        <td className="px-4 py-2.5">
                          <span className="inline-flex items-center gap-1.5 text-[#D4D4D8]">
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${
                                row.priority === "Critical"
                                  ? "bg-[#F87171]"
                                  : row.priority === "High"
                                    ? "bg-[#FB923C]"
                                    : row.priority === "Medium"
                                      ? "bg-[#FACC15]"
                                      : "bg-[#22D3EE]"
                              }`}
                              aria-hidden="true"
                            />
                            {row.priority}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <p className="mt-3 text-xs text-[#A1A1AA]/85">
            {data.incidentCaption}
          </p>
        </MotionReveal>
      </div>
    </section>
  );
}
