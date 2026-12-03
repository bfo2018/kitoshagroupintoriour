import { formatINR } from "@/lib/format";
import { getStartingPrice } from "@/lib/pricing";
import type { Design } from "@/types";

/** Compact catalogue row for the assistant system prompt and chat cards. */
export type CatalogueEntry = {
  id: string;
  title: string;
  slug: string;
  categorySlug: string;
  styleTag: string;
  summary: string;
  basePriceExGst: number;
  basePriceFormatted: string;
  deliveryTimeline: string;
  path: string;
};

export function toCatalogueEntry(design: Design): CatalogueEntry {
  const base = getStartingPrice(design);
  return {
    id: design._id,
    title: design.title,
    slug: design.slug,
    categorySlug: design.categorySlug,
    styleTag: design.styleTag,
    summary: design.summary,
    basePriceExGst: base,
    basePriceFormatted: formatINR(base),
    deliveryTimeline: design.deliveryTimeline,
    path: `/category/${design.categorySlug}/${design.slug}`,
  };
}

/** Build a text block of catalogue facts for Claude — prices are authoritative. */
export function buildCataloguePromptBlock(designs: Design[]): string {
  const rows = designs.map(toCatalogueEntry);
  return rows
    .map(
      (row) =>
        `- ${row.title} | id=${row.categorySlug}/${row.slug} | category=${row.categorySlug} | style=${row.styleTag} | basePriceExGst=${row.basePriceExGst} (${row.basePriceFormatted} ex-GST) | delivery=${row.deliveryTimeline} | summary=${row.summary}`,
    )
    .join("\n");
}
