interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
}: SectionHeadingProps) {
  const alignClasses =
    align === "center" ? "mx-auto text-center items-center" : "text-left items-start";

  return (
    <div className={`flex flex-col max-w-3xl ${alignClasses} ${className}`}>
      {eyebrow && (
        <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.035] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D4D4D8] backdrop-blur-[10px]">
          <span className="h-1.5 w-1.5 rounded-full bg-white/70" aria-hidden="true" />
          {eyebrow}
        </span>
      )}
      <h2 className="mt-4 font-heading text-[1.7rem] leading-[1.2] font-semibold tracking-tight text-[#FFFFFF] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-[#A1A1AA] sm:text-[17px]">
          {description}
        </p>
      )}
    </div>
  );
}
