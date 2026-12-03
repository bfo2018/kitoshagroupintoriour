import type { CatalogueEntry } from "@/lib/ai/catalogue-context";

export type DesignRef = {
  categorySlug: string;
  slug: string;
};

const DESIGNS_BLOCK = /```designs\s*([\s\S]*?)```/i;

/** Split assistant text into display content + recommended design refs. */
export function parseAssistantContent(content: string): {
  text: string;
  refs: DesignRef[];
} {
  const match = content.match(DESIGNS_BLOCK);
  if (!match) {
    return { text: content.trim(), refs: [] };
  }

  let refs: DesignRef[] = [];
  try {
    const parsed = JSON.parse(match[1].trim()) as unknown;
    if (Array.isArray(parsed)) {
      refs = parsed
        .map((item) => {
          if (
            item &&
            typeof item === "object" &&
            "categorySlug" in item &&
            "slug" in item &&
            typeof (item as DesignRef).categorySlug === "string" &&
            typeof (item as DesignRef).slug === "string"
          ) {
            return {
              categorySlug: (item as DesignRef).categorySlug,
              slug: (item as DesignRef).slug,
            };
          }
          return null;
        })
        .filter((item): item is DesignRef => Boolean(item))
        .slice(0, 3);
    }
  } catch {
    refs = [];
  }

  return {
    text: content.replace(DESIGNS_BLOCK, "").trim(),
    refs,
  };
}

export function resolveCatalogueEntries(
  refs: DesignRef[],
  catalogue: CatalogueEntry[],
): CatalogueEntry[] {
  return refs
    .map((ref) =>
      catalogue.find(
        (entry) =>
          entry.categorySlug === ref.categorySlug && entry.slug === ref.slug,
      ),
    )
    .filter((entry): entry is CatalogueEntry => Boolean(entry));
}
