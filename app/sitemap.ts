import type { MetadataRoute } from "next";

import { PROJECT_CASE_STUDIES } from "@/data/trust-content";
import { mockCategories, mockDesigns } from "@/lib/data/mock-data";

const BASE =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "http://localhost:3000";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/how-we-work",
    "/warranty-and-support",
    "/projects",
    "/faq",
  ].map((path) => ({
    url: `${BASE}${path || "/"}`,
    lastModified: new Date(),
  }));

  const categories = mockCategories.map((c) => ({
    url: `${BASE}/category/${c.slug}`,
    lastModified: new Date(),
  }));

  const designs = mockDesigns.map((d) => ({
    url: `${BASE}/category/${d.categorySlug}/${d.slug}`,
    lastModified: new Date(),
  }));

  const projects = PROJECT_CASE_STUDIES.map((p) => ({
    url: `${BASE}/projects/${p.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...categories, ...designs, ...projects];
}
