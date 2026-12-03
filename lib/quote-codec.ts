import type { CityTier } from "@/data/journey";

export type QuoteConfig = {
  categorySlug: string;
  designSlug: string;
  finishId: string;
  cityTier: CityTier;
  selection: Array<{ id: string; included: boolean; quantity: number }>;
};

/** Compact URL-safe encoding for shareable quotes (no Supabase required). */
export function encodeQuoteConfig(config: QuoteConfig): string {
  const json = JSON.stringify(config);
  if (typeof Buffer !== "undefined") {
    return Buffer.from(json, "utf8")
      .toString("base64url")
      .replace(/=+$/, "");
  }
  return btoa(unescape(encodeURIComponent(json)))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

export function decodeQuoteConfig(id: string): QuoteConfig | null {
  try {
    const padded = id.replace(/-/g, "+").replace(/_/g, "/");
    const json =
      typeof Buffer !== "undefined"
        ? Buffer.from(padded, "base64").toString("utf8")
        : decodeURIComponent(escape(atob(padded)));
    const data = JSON.parse(json) as QuoteConfig;
    if (!data.categorySlug || !data.designSlug || !data.finishId) return null;
    return data;
  } catch {
    return null;
  }
}
