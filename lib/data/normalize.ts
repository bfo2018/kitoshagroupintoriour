import type {
  CategorySlug,
  Design,
  FinishOption,
  FurnitureItem,
  PriceTier,
  StyleTag,
  TierMultipliers,
} from "@/types";

export type SanityDesignDoc = {
  _id: string;
  name?: string;
  title?: string;
  slug?: string;
  categorySlug?: string;
  style?: string;
  styleTag?: string;
  summary?: string;
  description?: string;
  heroImage?: Design["heroImage"];
  gallery?: Design["gallery"];
  panorama360Url?: string | null;
  panoramaUrl?: string | null;
  glbModelUrl?: string | null;
  glbPosterUrl?: string | null;
  iosSrc?: string | null;
  model?: Design["model"];
  basePrice?: number;
  tierMultipliers?: TierMultipliers | null;
  prices?: PriceTier[];
  finishes?: Array<
    FinishOption & { id?: string | { current?: string } }
  > | null;
  items?: Array<{
    _key?: string;
    name: string;
    material: string;
    qty?: number;
    quantity?: number;
    price?: number;
    unitPriceExGst?: number;
    specs?: string;
    hotspot?: FurnitureItem["hotspot"];
  }> | null;
  furniture?: FurnitureItem[];
  features?: string[];
  specs?: string[];
  deliveryDays?: number;
  deliveryTimeline?: string;
  featured?: boolean;
};

function finishId(
  raw: string | { current?: string } | undefined,
  fallback: string,
): string {
  if (!raw) return fallback;
  if (typeof raw === "string") return raw;
  return raw.current || fallback;
}

function formatDelivery(days?: number, fallback?: string): string {
  if (fallback) return fallback;
  if (!days || days <= 0) return "On request";
  if (days % 7 === 0) {
    const weeks = days / 7;
    return weeks === 1 ? "1 week" : `${weeks}–${weeks + 1} weeks`;
  }
  const minWeeks = Math.max(1, Math.floor(days / 7));
  const maxWeeks = Math.max(minWeeks + 1, Math.ceil(days / 7) + 1);
  return `${minWeeks}–${maxWeeks} weeks`;
}

function buildPrices(
  basePrice: number,
  multipliers?: TierMultipliers | null,
): PriceTier[] {
  const premium = multipliers?.premium ?? 1.35;
  const signature = multipliers?.signature ?? 1.75;
  return [
    { label: "Standard", amountExGst: Math.round(basePrice) },
    { label: "Premium", amountExGst: Math.round(basePrice * premium) },
    { label: "Signature", amountExGst: Math.round(basePrice * signature) },
  ];
}

const defaultFinishes = (prefix: string): FinishOption[] => [
  {
    id: `${prefix}-oak`,
    name: "Warm Oak",
    type: "wood",
    hex: "#8B6914",
    priceMultiplier: 1,
  },
  {
    id: `${prefix}-walnut`,
    name: "Dark Walnut",
    type: "wood",
    hex: "#3D2914",
    priceMultiplier: 1.08,
  },
  {
    id: `${prefix}-laminate-ash`,
    name: "Ash Laminate",
    type: "laminate",
    hex: "#C4B7A6",
    priceMultiplier: 0.95,
  },
  {
    id: `${prefix}-champagne`,
    name: "Champagne",
    type: "colour",
    hex: "#C8A96A",
    priceMultiplier: 1.12,
  },
  {
    id: `${prefix}-graphite`,
    name: "Graphite",
    type: "colour",
    hex: "#2A2A2E",
    priceMultiplier: 1.05,
  },
];

/** Normalize Sanity (or seed) design docs into the app Design shape. */
export function normalizeDesign(doc: SanityDesignDoc): Design {
  const title = doc.name || doc.title || "Untitled design";
  const slug = doc.slug || "untitled";
  const styleTag = (doc.style || doc.styleTag || "Modern") as StyleTag;
  const basePrice =
    doc.basePrice ??
    doc.prices?.[0]?.amountExGst ??
    0;
  const tierMultipliers: TierMultipliers = {
    premium: doc.tierMultipliers?.premium ?? 1.35,
    signature: doc.tierMultipliers?.signature ?? 1.75,
  };

  let furniture: FurnitureItem[] = [];

  if (doc.items?.length) {
    furniture = doc.items.map((item, index) => ({
      id: item._key || `${slug}-item-${index + 1}`,
      name: item.name,
      material: item.material,
      quantity: item.qty ?? item.quantity ?? 1,
      unitPriceExGst: item.price ?? item.unitPriceExGst ?? 0,
      specs: item.specs,
      hotspot: item.hotspot,
    }));
  } else if (doc.furniture?.length) {
    furniture = doc.furniture;
  }

  const finishes: FinishOption[] =
    doc.finishes?.map((finish, index) => ({
      id: finishId(finish.id as string | { current?: string }, `${slug}-f-${index}`),
      name: finish.name,
      type: finish.type,
      hex: finish.hex,
      priceMultiplier: finish.priceMultiplier ?? 1,
    })) ?? defaultFinishes(slug);

  const gallery = doc.gallery ?? [];
  const heroImage =
    doc.heroImage ||
    gallery[0] || {
      _type: "image" as const,
      asset: { _ref: "mock", _type: "reference" as const },
      alt: title,
      url: `/images/designs/${slug}.jpg`,
    };

  const modelUrl = doc.glbModelUrl || doc.model?.url;
  const model = modelUrl
    ? {
        url: modelUrl,
        poster: doc.glbPosterUrl || doc.model?.poster,
        iosSrc: doc.iosSrc || doc.model?.iosSrc,
      }
    : undefined;

  return {
    _id: doc._id,
    title,
    slug,
    categorySlug: (doc.categorySlug || "hotel-rooms") as CategorySlug,
    styleTag,
    summary: doc.summary || doc.description?.slice(0, 120) || "",
    description: doc.description || "",
    heroImage,
    gallery,
    panoramaUrl: doc.panorama360Url || doc.panoramaUrl || undefined,
    model,
    basePrice,
    tierMultipliers,
    prices: doc.prices?.length
      ? doc.prices
      : buildPrices(basePrice, tierMultipliers),
    finishes,
    furniture,
    features: doc.features || [],
    deliveryDays: doc.deliveryDays ?? 42,
    deliveryTimeline: formatDelivery(doc.deliveryDays, doc.deliveryTimeline),
    specs: doc.specs || [],
    featured: doc.featured,
  };
}
