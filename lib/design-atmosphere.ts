import type { Design, StyleTag } from "@/types";

/** CSS atmosphere for design cards when photography is not yet available. */
export function getDesignAtmosphere(design: Design): string {
  const styleHue: Record<StyleTag, string> = {
    Modern: "color-mix(in srgb, var(--price) 35%, transparent)",
    Minimal: "color-mix(in srgb, var(--muted) 22%, transparent)",
    Luxury: "color-mix(in srgb, var(--price) 40%, transparent)",
    Contemporary: "color-mix(in srgb, var(--price) 28%, transparent)",
    Classic: "color-mix(in srgb, var(--price) 35%, transparent)",
    Industrial: "color-mix(in srgb, var(--muted) 25%, transparent)",
    Clinical: "color-mix(in srgb, var(--muted) 28%, transparent)",
    Academic: "color-mix(in srgb, var(--price) 25%, transparent)",
  };

  return `radial-gradient(ellipse at 70% 30%, ${styleHue[design.styleTag]}, transparent 55%), linear-gradient(160deg, var(--raised) 0%, var(--bg) 75%)`;
}
