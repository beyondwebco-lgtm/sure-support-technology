"use client";

import { motion } from "framer-motion";
import { Terminal, Database, FileCode2 } from "lucide-react";

const javaLines = [
  { num: 1, content: <><span className="text-[#7DD3FC]">package</span> <span className="text-[#E5E7EB]">com.enterprise.support</span>;</> },
  { num: 2, content: <></> },
  { num: 3, content: <><span className="text-[#7DD3FC]">import</span> <span className="text-[#E5E7EB]">java.util.logging.Logger</span>;</> },
  { num: 4, content: <></> },
  { num: 5, content: <><span className="text-[#7DD3FC]">public class</span> <span className="text-[#93C5FD]">PaymentMonitor</span> {"{"}</> },
  { num: 6, content: <>{"  "}<span className="text-[#7DD3FC]">private static final</span> Logger log = Logger.getLogger(<span className="text-[#67E8F9]">&quot;app&quot;</span>);</> },
  { num: 7, content: <></> },
  { num: 8, content: <>{"  "}<span className="text-[#7DD3FC]">public boolean</span> <span className="text-[#FFFFFF]">verifyService</span>(String env) {"{"}</> },
  { num: 9, content: <>{"    "}<span className="text-[#6B7280]">{"// Inspect health & log stream"}</span></> },
  { num: 10, content: <>{"    "}<span className="text-[#7DD3FC]">var</span> latencyMs = probeEndpoint(env);</> },
  { num: 11, content: <>{"    "}<span className="text-[#7DD3FC]">if</span> (latencyMs &gt; <span className="text-[#A5F3FC]">450</span>) {"{"}</> },
  { num: 12, content: <>{"      "}log.warning(<span className="text-[#67E8F9]">&quot;Threshold exceeded: &quot;</span> + env);</> },
  { num: 13, content: <>{"      "}<span className="text-[#7DD3FC]">return false</span>;</> },
  { num: 14, content: <>{"    "}{"}"}</> },
  { num: 15, content: <>{"    "}<span className="text-[#7DD3FC]">return true</span>;</> },
  { num: 16, content: <>{"  "}{"}"}</> },
  { num: 17, content: <>{"}"}</> },
];

export function HeroCodingVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="relative w-full min-w-0 select-none"
      aria-label="Coding and enterprise application support workspace preview"
    >
      {/* Primary Glass Code Editor Window */}
      <div className="luxury-glass-card overflow-hidden">
        {/* Window Title Bar & Tabs */}
        <div className="flex items-center justify-between border-b border-white/[0.08] bg-white/[0.02] px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-white/18" aria-hidden="true" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/14" aria-hidden="true" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/10" aria-hidden="true" />
          </div>

          <div className="flex items-center gap-1.5 text-[11px] font-medium">
            <span className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.09] bg-white/[0.05] px-2.5 py-1 text-[#FFFFFF]">
              <FileCode2 className="h-3 w-3 text-[#3B82F6]" aria-hidden="true" />
              PaymentMonitor.java
            </span>
            <span className="hidden items-center gap-1.5 rounded-md px-2.5 py-1 text-[#A1A1AA]/80 sm:inline-flex">
              <Database className="h-3 w-3" aria-hidden="true" />
              health.sql
            </span>
            <span className="hidden items-center gap-1.5 rounded-md px-2.5 py-1 text-[#A1A1AA]/80 sm:inline-flex">
              <Terminal className="h-3 w-3" aria-hidden="true" />
              app.log
            </span>
          </div>

          <span className="hidden text-[10px] font-medium tracking-wider text-[#A1A1AA]/70 uppercase sm:inline">
            UTF-8
          </span>
        </div>

        {/* Syntax-Highlighted Java Code Block */}
        <div className="overflow-x-auto px-3.5 py-3.5 font-mono text-[10.5px] leading-[1.7] text-[#D1D5DB] sm:px-5 sm:py-5 sm:text-[12.5px]">
          {javaLines.map((line) => (
            <div key={line.num} className="flex gap-4 whitespace-pre">
              <span className="w-5 shrink-0 text-right text-[#A1A1AA]/40 select-none">
                {line.num}
              </span>
              <code>{line.content}</code>
            </div>
          ))}
        </div>
      </div>

      {/* Secondary Overlapping Linux Terminal & SQL Console */}
      <div className="luxury-glass-card relative mt-4 overflow-hidden sm:mt-5 lg:-mt-8 lg:ml-10">
        <div className="flex items-center justify-between border-b border-white/[0.08] bg-white/[0.025] px-4 py-2.5">
          <div className="flex items-center gap-2 text-[11px] font-medium text-[#E5E7EB]">
            <Terminal className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
            <span>linux-prod-01 — bash · sql</span>
          </div>
          <span className="inline-flex items-center gap-1.5 text-[10px] font-medium text-[#A1A1AA]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#22D3EE]/80" aria-hidden="true" />
            active
          </span>
        </div>

        <div className="space-y-1.5 overflow-x-auto px-3.5 py-3 font-mono text-[10.5px] leading-relaxed sm:px-4 sm:py-3.5 sm:text-[12px]">
          <p className="whitespace-nowrap">
            <span className="text-[#22D3EE]">$</span>{" "}
            <span className="text-[#E5E7EB]">tail -n 20 /var/log/app/payment-service.log</span>
          </p>
          <p className="whitespace-nowrap text-[#A1A1AA]">
            [INFO] Service healthy · thread pool OK · response stable
          </p>
          <p className="whitespace-nowrap pt-1">
            <span className="text-[#3B82F6]">SQL&gt;</span>{" "}
            <span className="text-[#E5E7EB]">
              SELECT status, COUNT(*) FROM transactions GROUP BY status;
            </span>
          </p>
          <p className="whitespace-nowrap text-[#A1A1AA]">
            -- 2 rows returned · index scan complete
          </p>
        </div>
      </div>
    </motion.div>
  );
}
