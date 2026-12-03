/** Shared domain types for categories, designs, pricing, and leads. */

export type CategorySlug =
  | "hotel-rooms"
  | "cabins"
  | "hospitals"
  | "schools"
  | "offices";

export type StyleTag =
  | "Modern"
  | "Minimal"
  | "Luxury"
  | "Contemporary"
  | "Classic"
  | "Industrial"
  | "Clinical"
  | "Academic";

export type FinishType = "wood" | "laminate" | "colour";

export type SanityImage = {
  _type: "image";
  asset: {
    _ref: string;
    _type: "reference";
  };
  alt?: string;
  /** Local mock / fallback path when Sanity is unavailable. */
  url?: string;
};

export type Model3D = {
  /** GLB/GLTF URL for R3F and model-viewer. */
  url: string;
  poster?: string;
  iosSrc?: string;
};

export type PriceTier = {
  /** Label such as "Standard", "Premium", "Signature". */
  label: string;
  /** Price in INR, exclusive of GST. */
  amountExGst: number;
};

export type TierMultipliers = {
  premium: number;
  signature: number;
};

export type FinishOption = {
  id: string;
  name: string;
  type: FinishType;
  /** Swatch / material colour applied live in the 3D viewer. */
  hex: string;
  /** Multiplier applied to the base package price (1 = base). */
  priceMultiplier: number;
};

export type FurnitureHotspot = {
  /** Local-space position in the room scene. */
  x: number;
  y: number;
  z: number;
};

export type FurnitureItem = {
  id: string;
  name: string;
  material: string;
  quantity: number;
  unitPriceExGst: number;
  specs?: string;
  hotspot?: FurnitureHotspot;
};

export type Design = {
  _id: string;
  /** Display name (from Sanity `name`). */
  title: string;
  slug: string;
  categorySlug: CategorySlug;
  styleTag: StyleTag;
  summary: string;
  description: string;
  heroImage: SanityImage;
  gallery: SanityImage[];
  /** Optional equirectangular 360° panorama URL. */
  panoramaUrl?: string;
  model?: Model3D;
  /** Canonical Sanity base package price (ex-GST). */
  basePrice: number;
  tierMultipliers: TierMultipliers;
  /** Derived Standard / Premium / Signature tiers. */
  prices: PriceTier[];
  finishes: FinishOption[];
  furniture: FurnitureItem[];
  features: string[];
  deliveryDays: number;
  /** Human-readable delivery window derived from deliveryDays. */
  deliveryTimeline: string;
  specs: string[];
  featured?: boolean;
};

export type Category = {
  _id: string;
  title: string;
  /** Short label for compact UI (e.g. "Hotel"). */
  shortTitle: string;
  slug: CategorySlug;
  tagline: string;
  description: string;
  heroImage: SanityImage;
  designCount: number;
  /** Hover atmosphere until CMS imagery loads. */
  atmosphere: string;
};

export type SiteSettings = {
  title: string;
  tagline?: string;
  phone: string;
  whatsapp: string;
  email: string;
  location?: string;
};

export type LeadStatus = "new" | "contacted" | "quoted" | "won" | "lost";

export type Lead = {
  id?: string;
  name: string;
  email: string;
  phone: string;
  company?: string;
  categorySlug?: CategorySlug;
  designSlug?: string;
  message: string;
  estimatedBudget?: number;
  status?: LeadStatus;
  createdAt?: string;
};

export type QuoteRequest = {
  lead: Lead;
  designSlug: string;
  priceTierLabel: string;
  quantity: number;
  finishId?: string;
};
