import type { Design, StyleTag } from "@/types";

/** CSS atmosphere for design cards when photography is not yet available. */
export function getDesignAtmosphere(design: Design): string {
  const styleHue: Record<StyleTag, string> = {
    Modern: "rgba(184,115,51,0.28)",
    Minimal: "rgba(200,200,210,0.18)",
    Luxury: "rgba(200,169,106,0.35)",
    Contemporary: "rgba(200,169,106,0.22)",
    Classic: "rgba(184,115,51,0.3)",
    Industrial: "rgba(140,140,150,0.22)",
    Clinical: "rgba(180,200,210,0.22)",
    Academic: "rgba(200,169,106,0.2)",
  };

  return `radial-gradient(ellipse at 70% 30%, ${styleHue[design.styleTag]}, transparent 55%), linear-gradient(160deg, #1a1612 0%, #0B0B0C 75%)`;
}
