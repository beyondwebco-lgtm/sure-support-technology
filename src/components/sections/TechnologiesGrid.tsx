import {
  Activity,
  BarChart3,
  Cloud,
  Code2,
  Coffee,
  Database,
  Eye,
  FileSearch,
  Gauge,
  Globe,
  Layers,
  Terminal,
  Ticket,
  SquareTerminal,
} from "lucide-react";
import { technologies, type TechnologyItem } from "@/data/technologies";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { AmbientBackground } from "@/components/ui/AmbientBackground";

function TechGlyph({ id, accent }: { id: string; accent: string }) {
  const props = {
    className: "h-5 w-5",
    style: { color: accent },
    "aria-hidden": true as const,
  };

  switch (id) {
    case "java":
      return <Coffee {...props} />;
    case "linux":
      return <Terminal {...props} />;
    case "sql":
      return <Database {...props} />;
    case "oracle":
      return <Layers {...props} />;
    case "plsql":
      return <Code2 {...props} />;
    case "dynatrace":
      return <Activity {...props} />;
    case "appdynamics":
      return <Gauge {...props} />;
    case "grafana":
      return <BarChart3 {...props} />;
    case "jira":
      return <Ticket {...props} />;
    case "salesforce":
      return <Cloud {...props} />;
    case "datadog":
      return <Eye {...props} />;
    case "sumologic":
      return <FileSearch {...props} />;
    case "rest-api":
      return <Globe {...props} />;
    case "shell-scripting":
      return <SquareTerminal {...props} />;
    default:
      return <Code2 {...props} />;
  }
}

function TechBadge({ tech }: { tech: TechnologyItem }) {
  return (
    <div className="glass-card group flex flex-col items-start justify-between rounded-[16px] p-4">
      <div className="relative z-10 flex w-full items-center justify-between">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.04] transition-colors group-hover:border-white/20">
          <TechGlyph id={tech.id} accent={tech.accent} />
        </span>
        <span
          className="h-1.5 w-1.5 rounded-full opacity-70 transition-opacity group-hover:opacity-100"
          style={{ backgroundColor: tech.accent }}
          aria-hidden="true"
        />
      </div>
      <div className="relative z-10 mt-4 min-w-0">
        <p className="break-words font-heading text-sm font-semibold text-[#FFFFFF]">
          {tech.name}
        </p>
        <p className="mt-0.5 break-words text-[11px] text-[#A1A1AA]">{tech.category}</p>
      </div>
    </div>
  );
}

export function TechnologiesGrid() {
  return (
    <section className="relative overflow-hidden bg-transparent py-20 sm:py-24 lg:py-28">
      <AmbientBackground variant="technologies" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <SectionHeading
            eyebrow="Technologies & Tools"
            title="Learn Industry-Relevant Technologies"
            description="Gain structured familiarity with core technologies, databases, monitoring dashboards, log analysis tools and ticketing systems used in enterprise application support."
            align="center"
          />
        </MotionReveal>

        <MotionReveal delay={0.08}>
          <div className="mt-10 grid grid-cols-2 gap-3 sm:mt-12 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7">
            {technologies.map((tech) => (
              <TechBadge key={tech.id} tech={tech} />
            ))}
          </div>
        </MotionReveal>

        <p className="mx-auto mt-8 max-w-2xl text-center text-xs leading-relaxed text-[#A1A1AA]/75">
          All product and company names listed above are trademarks or registered
          trademarks of their respective owners. Their mention indicates curriculum
          topics only and does not imply any official partnership, sponsorship or
          certification with SureSupport Technology.
        </p>
      </div>
    </section>
  );
}
