import createImageUrlBuilder from "@sanity/image-url";
import type { SanityImageSource } from "@sanity/image-url";

import { sanityDataset, sanityProjectId } from "@/sanity/env";
import type { SanityImage } from "@/types";

const builder =
  sanityProjectId && sanityDataset
    ? createImageUrlBuilder({
        projectId: sanityProjectId,
        dataset: sanityDataset,
      })
    : null;

/** Resolve a displayable image URL from Sanity or mock `url` fallback. */
export function urlForImage(
  source: SanityImage | SanityImageSource | null | undefined,
  width = 1200,
): string | undefined {
  if (!source) return undefined;

  if (
    typeof source === "object" &&
    "url" in source &&
    typeof source.url === "string" &&
    source.url.length > 0
  ) {
    return source.url;
  }

  if (!builder) return undefined;

  try {
    return builder.image(source as SanityImageSource).width(width).auto("format").url();
  } catch {
    return undefined;
  }
}
