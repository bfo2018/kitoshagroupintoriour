/**
 * Seed Sanity with Kitosha catalogue content.
 *
 * Prerequisites:
 *   NEXT_PUBLIC_SANITY_PROJECT_ID
 *   NEXT_PUBLIC_SANITY_DATASET
 *   SANITY_API_WRITE_TOKEN   (Editor or Admin token with write access)
 *
 * Usage:
 *   npm run seed
 */

import { createClient } from "@sanity/client";
import { config as loadEnv } from "dotenv";

import { mockCategories, mockDesigns } from "../../lib/data/mock-data";
import {
  mockClientLogos,
  mockFeaturedProjects,
  mockTestimonials,
} from "../../lib/data/mock-home";
import { SITE } from "../../lib/constants";

loadEnv({ path: ".env.local" });
loadEnv();

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const token = process.env.SANITY_API_WRITE_TOKEN;

if (!projectId || !token) {
  console.error(
    "Missing NEXT_PUBLIC_SANITY_PROJECT_ID or SANITY_API_WRITE_TOKEN.\n" +
      "Create a write token at https://www.sanity.io/manage and add it to .env.local",
  );
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2025-01-01",
  token,
  useCdn: false,
});

function categoryId(slug: string) {
  return `category-${slug}`;
}

function designId(categorySlug: string, slug: string) {
  return `design-${categorySlug}-${slug}`;
}

async function seed() {
  const transaction = client.transaction();

  transaction.createOrReplace({
    _id: "siteSettings",
    _type: "siteSettings",
    title: SITE.name,
    tagline: SITE.tagline,
    phone: SITE.phone,
    whatsapp: SITE.whatsapp,
    email: SITE.email,
    location: SITE.location,
  });

  mockCategories.forEach((category, index) => {
    transaction.createOrReplace({
      _id: categoryId(category.slug),
      _type: "category",
      title: category.title,
      shortTitle: category.shortTitle,
      slug: { _type: "slug", current: category.slug },
      tagline: category.tagline,
      description: category.description,
      atmosphere: category.atmosphere,
      order: index + 1,
    });
  });

  mockDesigns.forEach((design, index) => {
    transaction.createOrReplace({
      _id: designId(design.categorySlug, design.slug),
      _type: "design",
      name: design.title,
      slug: { _type: "slug", current: design.slug },
      category: {
        _type: "reference",
        _ref: categoryId(design.categorySlug),
      },
      style: design.styleTag,
      summary: design.summary,
      description: design.description,
      featured: Boolean(design.featured),
      order: index + 1,
      basePrice: design.basePrice,
      tierMultipliers: design.tierMultipliers,
      finishes: design.finishes.map((finish) => ({
        _type: "finishOption",
        _key: finish.id,
        id: { _type: "slug", current: finish.id },
        name: finish.name,
        type: finish.type,
        hex: finish.hex,
        priceMultiplier: finish.priceMultiplier,
      })),
      items: design.furniture.map((item) => ({
        _type: "designItem",
        _key: item.id,
        name: item.name,
        material: item.material,
        qty: item.quantity,
        price: item.unitPriceExGst,
        specs: item.specs,
        hotspot: item.hotspot,
      })),
      specs: design.specs,
      deliveryDays: design.deliveryDays,
    });
  });

  mockFeaturedProjects.forEach((project, index) => {
    transaction.createOrReplace({
      _id: project.id,
      _type: "project",
      title: project.title,
      slug: {
        _type: "slug",
        current: project.id.replace(/^proj-/, ""),
      },
      location: project.location,
      category: {
        _type: "reference",
        _ref: categoryId(project.categorySlug),
      },
      summary: project.summary,
      beforeLabel: project.beforeLabel,
      afterLabel: project.afterLabel,
      beforeTone: project.beforeTone,
      afterTone: project.afterTone,
      span: project.span,
      featured: true,
      order: index + 1,
    });
  });

  mockTestimonials.forEach((item, index) => {
    const logo =
      mockClientLogos.find((logoItem) =>
        item.company.toLowerCase().includes(logoItem.name.toLowerCase().split(" ")[0]),
      )?.name || item.company;

    transaction.createOrReplace({
      _id: item.id,
      _type: "testimonial",
      quote: item.quote,
      name: item.name,
      role: item.role,
      company: item.company,
      logoName: logo,
      order: index + 1,
    });
  });

  // Remaining marquee logos without matching testimonials
  mockClientLogos.forEach((logo, index) => {
    if (mockTestimonials.some((t) => t.company.includes(logo.name.split(" ")[0]))) {
      return;
    }
    transaction.createOrReplace({
      _id: `logo-${logo.id}`,
      _type: "testimonial",
      quote: `${logo.name} partners with Kitosha for turnkey furniture packages across India.`,
      name: "Operations Lead",
      role: "Partner",
      company: logo.name,
      logoName: logo.name,
      order: 100 + index,
    });
  });

  console.log("Seeding Sanity dataset…");
  await transaction.commit({ autoGenerateArrayKeys: false });
  console.log(
    `Done. Seeded ${mockCategories.length} categories, ${mockDesigns.length} designs, ` +
      `${mockFeaturedProjects.length} projects, site settings, and testimonials.`,
  );
  console.log("Open /studio to review content.");
}

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
