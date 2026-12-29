export type AmbientVariant =
  | "hero"
  | "about"
  | "programs"
  | "curriculum"
  | "technologies"
  | "why"
  | "placement"
  | "founder"
  | "reviews"
  | "faq"
  | "cta"
  | "contact"
  | "pageHeader";

interface AmbientBackgroundProps {
  variant?: AmbientVariant;
  className?: string;
}

/**
 * Intentionally empty: the single continuous `.luxury-background` layer is mounted
 * globally in `src/app/layout.tsx` so all sections seamlessly share the exact
 * steel-blue (#243B55), dark teal (#103C40), #050505 canvas and 80px × 80px grid
 * with zero boundaries or conflicting per-section gradients.
 */
export function AmbientBackground({}: AmbientBackgroundProps) {
  return null;
}
