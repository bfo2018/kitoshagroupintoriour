/**
 * Sanity environment helpers.
 * Missing values are fine during local development — mock data is used instead.
 */

export const sanityProjectId =
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "";

export const sanityDataset =
  process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";

export const sanityApiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION ?? "2025-01-01";

export const sanityUseCdn = process.env.NODE_ENV === "production";

export function assertSanityConfig(): boolean {
  return Boolean(sanityProjectId && sanityDataset);
}
