import { groq } from "next-sanity";

import type { Category, SiteSettings } from "@/types";
import type { SanityDesignDoc } from "@/lib/data/normalize";
import type {
  ClientLogo,
  SanityProjectDoc,
  Testimonial,
} from "@/types/home";

/** Shared projection for design documents (Sanity field names). */
const designFields = groq`
  _id,
  name,
  "slug": slug.current,
  "categorySlug": category->slug.current,
  style,
  summary,
  description,
  "heroImage": gallery[0]{
    ...,
    "url": asset->url,
    alt
  },
  gallery[]{
    ...,
    "url": asset->url,
    alt
  },
  "panorama360Url": panorama360.asset->url,
  "glbModelUrl": glbModel.asset->url,
  "glbPosterUrl": glbPoster.asset->url,
  iosSrc,
  basePrice,
  tierMultipliers,
  finishes[]{
    "id": id.current,
    name,
    type,
    hex,
    priceMultiplier
  },
  items[]{
    _key,
    name,
    material,
    qty,
    price,
    specs,
    hotspot{ x, y, z }
  },
  specs,
  deliveryDays,
  featured
`;

export const categoriesQuery = groq`*[_type == "category"] | order(order asc, title asc) {
  _id,
  title,
  shortTitle,
  "slug": slug.current,
  tagline,
  description,
  heroImage{
    ...,
    "url": asset->url,
    alt
  },
  atmosphere,
  "designCount": count(*[_type == "design" && references(^._id)])
}`;

export const categoryBySlugQuery = groq`*[_type == "category" && slug.current == $slug][0] {
  _id,
  title,
  shortTitle,
  "slug": slug.current,
  tagline,
  description,
  heroImage{
    ...,
    "url": asset->url,
    alt
  },
  atmosphere,
  "designCount": count(*[_type == "design" && references(^._id)])
}`;

export const designsByCategoryQuery = groq`*[_type == "design" && category->slug.current == $slug] | order(order asc, name asc) {
  ${designFields}
}`;

export const designBySlugsQuery = groq`*[_type == "design" && category->slug.current == $categorySlug && slug.current == $designSlug][0] {
  ${designFields}
}`;

export const relatedDesignsQuery = groq`*[_type == "design" && category->slug.current == $categorySlug && slug.current != $designSlug] | order(featured desc, name asc) [0...3] {
  ${designFields}
}`;

export const allDesignPathsQuery = groq`*[_type == "design" && defined(slug.current) && defined(category->slug.current)]{
  "categorySlug": category->slug.current,
  "designSlug": slug.current
}`;

export const projectsQuery = groq`*[_type == "project" && featured == true] | order(order asc, title asc) {
  "id": _id,
  title,
  location,
  "categorySlug": category->slug.current,
  summary,
  beforeLabel,
  afterLabel,
  beforeTone,
  afterTone,
  span
}`;

export const testimonialsQuery = groq`*[_type == "testimonial"] | order(order asc, name asc) {
  "id": _id,
  quote,
  name,
  role,
  company
}`;

export const clientLogosQuery = groq`*[_type == "testimonial" && defined(logoName)] | order(order asc) {
  "id": _id,
  "name": logoName
}`;

export const siteSettingsQuery = groq`*[_type == "siteSettings"][0] {
  title,
  tagline,
  phone,
  whatsapp,
  email,
  location
}`;

export type CategoriesQueryResult = Category[];
export type CategoryBySlugQueryResult = Category | null;
export type DesignsByCategoryQueryResult = SanityDesignDoc[];
export type DesignBySlugsQueryResult = SanityDesignDoc | null;
export type RelatedDesignsQueryResult = SanityDesignDoc[];
export type AllDesignPathsQueryResult = Array<{
  categorySlug: string;
  designSlug: string;
}>;
export type ProjectsQueryResult = SanityProjectDoc[];
export type TestimonialsQueryResult = Testimonial[];
export type ClientLogosQueryResult = ClientLogo[];
export type SiteSettingsQueryResult = SiteSettings | null;
