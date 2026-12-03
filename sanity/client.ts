import { createClient } from "next-sanity";

import {
  assertSanityConfig,
  sanityApiVersion,
  sanityDataset,
  sanityProjectId,
  sanityUseCdn,
} from "@/sanity/env";

/**
 * Sanity client — only instantiate when project ID is present.
 * Callers should prefer lib/data which already handles the mock fallback.
 */
export const sanityClient = assertSanityConfig()
  ? createClient({
      projectId: sanityProjectId,
      dataset: sanityDataset,
      apiVersion: sanityApiVersion,
      useCdn: sanityUseCdn,
    })
  : null;
