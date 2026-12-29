"use client";

import { useSearchParams } from "next/navigation";
import { ContactSection } from "./ContactSection";

export function ContactSectionClient() {
  const searchParams = useSearchParams();
  const program = searchParams.get("program") ?? undefined;
  return <ContactSection initialProgram={program} hideHeading={true} />;
}
