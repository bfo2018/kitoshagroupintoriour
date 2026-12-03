/**
 * Content access layer.
 * Uses Sanity when configured; otherwise falls back to local mock data.
 */

import { mockCategories, mockDesigns } from "@/lib/data/mock-data";
import {
  mockClientLogos,
  mockFeaturedProjects,
  mockHowItWorks,
  mockStats,
  mockTestimonials,
} from "@/lib/data/mock-home";
import { normalizeDesign } from "@/lib/data/normalize";
import { sanityClient } from "@/sanity/client";
import { assertSanityConfig } from "@/sanity/env";
import {
  allDesignPathsQuery,
  categoriesQuery,
  categoryBySlugQuery,
  clientLogosQuery,
  designBySlugsQuery,
  designsByCategoryQuery,
  projectsQuery,
  relatedDesignsQuery,
  siteSettingsQuery,
  testimonialsQuery,
  type AllDesignPathsQueryResult,
  type CategoriesQueryResult,
  type CategoryBySlugQueryResult,
  type ClientLogosQueryResult,
  type DesignBySlugsQueryResult,
  type DesignsByCategoryQueryResult,
  type ProjectsQueryResult,
  type RelatedDesignsQueryResult,
  type SiteSettingsQueryResult,
  type TestimonialsQueryResult,
} from "@/sanity/queries";
import type { Category, CategorySlug, Design, SiteSettings } from "@/types";
import type {
  ClientLogo,
  FeaturedProject,
  HowItWorksStep,
  StatCounter,
  Testimonial,
} from "@/types/home";
import { SITE } from "@/lib/constants";

function isSanityConfigured(): boolean {
  return assertSanityConfig() && Boolean(sanityClient);
}

async function sanityFetch<T>(
  query: string,
  params: Record<string, unknown> = {},
): Promise<T | null> {
  if (!sanityClient) return null;
  try {
    return await sanityClient.fetch<T>(query, params);
  } catch (error) {
    console.error("[sanity]", error);
    return null;
  }
}

export async function getCategories(): Promise<Category[]> {
  if (!isSanityConfigured()) return mockCategories;

  const data = await sanityFetch<CategoriesQueryResult>(categoriesQuery);
  return data?.length ? data : mockCategories;
}

export async function getCategoryBySlug(
  slug: CategorySlug | string,
): Promise<Category | undefined> {
  if (!isSanityConfigured()) {
    return mockCategories.find((c) => c.slug === slug);
  }

  const data = await sanityFetch<CategoryBySlugQueryResult>(categoryBySlugQuery, {
    slug,
  });
  return data ?? mockCategories.find((c) => c.slug === slug);
}

export async function getDesigns(
  categorySlug?: CategorySlug | string,
): Promise<Design[]> {
  if (!isSanityConfigured()) {
    return categorySlug
      ? mockDesigns.filter((d) => d.categorySlug === categorySlug)
      : mockDesigns;
  }

  if (categorySlug) {
    const data = await sanityFetch<DesignsByCategoryQueryResult>(
      designsByCategoryQuery,
      { slug: categorySlug },
    );
    if (data?.length) return data.map(normalizeDesign);
    return mockDesigns.filter((d) => d.categorySlug === categorySlug);
  }

  return mockDesigns;
}

export async function getDesignBySlug(
  slug: string,
  categorySlug?: CategorySlug | string,
): Promise<Design | undefined> {
  if (!isSanityConfigured()) {
    return mockDesigns.find(
      (d) =>
        d.slug === slug &&
        (categorySlug ? d.categorySlug === categorySlug : true),
    );
  }

  if (categorySlug) {
    const data = await sanityFetch<DesignBySlugsQueryResult>(designBySlugsQuery, {
      categorySlug,
      designSlug: slug,
    });
    if (data) return normalizeDesign(data);
  }

  return mockDesigns.find(
    (d) =>
      d.slug === slug &&
      (categorySlug ? d.categorySlug === categorySlug : true),
  );
}

export async function getRelatedDesigns(
  categorySlug: CategorySlug | string,
  designSlug: string,
): Promise<Design[]> {
  if (!isSanityConfigured()) {
    return mockDesigns
      .filter((d) => d.categorySlug === categorySlug && d.slug !== designSlug)
      .slice(0, 3);
  }

  const data = await sanityFetch<RelatedDesignsQueryResult>(relatedDesignsQuery, {
    categorySlug,
    designSlug,
  });

  if (data?.length) return data.map(normalizeDesign);

  return mockDesigns
    .filter((d) => d.categorySlug === categorySlug && d.slug !== designSlug)
    .slice(0, 3);
}

export async function getAllDesignPaths(): Promise<
  Array<{ categorySlug: string; designSlug: string }>
> {
  if (!isSanityConfigured()) {
    return mockDesigns.map((d) => ({
      categorySlug: d.categorySlug,
      designSlug: d.slug,
    }));
  }

  const data = await sanityFetch<AllDesignPathsQueryResult>(allDesignPathsQuery);
  if (data?.length) return data;

  return mockDesigns.map((d) => ({
    categorySlug: d.categorySlug,
    designSlug: d.slug,
  }));
}

export async function getHowItWorks(): Promise<HowItWorksStep[]> {
  return mockHowItWorks;
}

export async function getFeaturedProjects(): Promise<FeaturedProject[]> {
  if (!isSanityConfigured()) return mockFeaturedProjects;

  const data = await sanityFetch<ProjectsQueryResult>(projectsQuery);
  if (data?.length) {
    return data.map((project) => ({
      id: project.id,
      title: project.title,
      location: project.location,
      summary: project.summary,
      categorySlug: project.categorySlug || "hotel-rooms",
      beforeLabel: project.beforeLabel || "Before",
      afterLabel: project.afterLabel || "After",
      beforeTone:
        project.beforeTone ||
        "linear-gradient(145deg, #1a1a1c 0%, #2a2622 100%)",
      afterTone:
        project.afterTone ||
        "linear-gradient(145deg, #1c1814 0%, #3d3226 45%, #c8a96a33 100%)",
      span: project.span || "medium",
    }));
  }

  return mockFeaturedProjects;
}

export async function getStats(): Promise<StatCounter[]> {
  return mockStats;
}

export async function getTestimonials(): Promise<Testimonial[]> {
  if (!isSanityConfigured()) return mockTestimonials;

  const data = await sanityFetch<TestimonialsQueryResult>(testimonialsQuery);
  return data?.length ? data : mockTestimonials;
}

export async function getClientLogos(): Promise<ClientLogo[]> {
  if (!isSanityConfigured()) return mockClientLogos;

  const data = await sanityFetch<ClientLogosQueryResult>(clientLogosQuery);
  return data?.length ? data : mockClientLogos;
}

export async function getSiteSettings(): Promise<SiteSettings> {
  const fallback: SiteSettings = {
    title: SITE.name,
    tagline: SITE.tagline,
    phone: SITE.phone,
    whatsapp: SITE.whatsapp,
    email: SITE.email,
    location: SITE.location,
  };

  if (!isSanityConfigured()) return fallback;

  const data = await sanityFetch<SiteSettingsQueryResult>(siteSettingsQuery);
  return data ?? fallback;
}
