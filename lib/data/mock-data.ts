/**
 * Local mock content used when Sanity env vars are missing.
 */

import type {
  Category,
  CategorySlug,
  Design,
  FinishOption,
  FurnitureItem,
  StyleTag,
} from "@/types";

const img = (path: string, alt: string) => ({
  _type: "image" as const,
  asset: { _ref: "mock", _type: "reference" as const },
  alt,
  url: path,
});

export const mockCategories: Category[] = [
  {
    _id: "cat-hotel-rooms",
    title: "Hotel Rooms",
    shortTitle: "Hotel",
    slug: "hotel-rooms",
    tagline: "Hospitality suites engineered for stay and scale.",
    description:
      "Turnkey room packages — from boutique suites to large inventory rollouts — with fixed pricing and AR-ready previews.",
    heroImage: img("/images/categories/hotel-rooms.jpg", "Luxury hotel room"),
    designCount: 5,
    atmosphere:
      "radial-gradient(ellipse at 70% 40%, rgba(200,169,106,0.35), transparent 55%), linear-gradient(160deg, var(--raised) 0%, var(--bg) 75%)",
  },
  {
    _id: "cat-cabins",
    title: "Cabins",
    shortTitle: "Cabin",
    slug: "cabins",
    tagline: "Compact living with resort-grade finish.",
    description:
      "Prefabricated cabin interiors for resorts, glamping, and wellness retreats across India.",
    heroImage: img("/images/categories/cabins.jpg", "Modern cabin interior"),
    designCount: 5,
    atmosphere:
      "radial-gradient(ellipse at 30% 60%, rgba(184,115,51,0.32), transparent 50%), linear-gradient(160deg, var(--raised) 0%, var(--bg) 75%)",
  },
  {
    _id: "cat-hospitals",
    title: "Hospitals",
    shortTitle: "Hospital",
    slug: "hospitals",
    tagline: "Clinical clarity meets human comfort.",
    description:
      "Patient rooms, waiting lounges, and staff zones designed for hygiene, durability, and calm.",
    heroImage: img("/images/categories/hospitals.jpg", "Hospital room package"),
    designCount: 5,
    atmosphere:
      "radial-gradient(ellipse at 60% 30%, rgba(180,200,210,0.22), transparent 50%), linear-gradient(160deg, var(--raised) 0%, var(--bg) 75%)",
  },
  {
    _id: "cat-schools",
    title: "Schools",
    shortTitle: "School",
    slug: "schools",
    tagline: "Learning spaces built to last generations.",
    description:
      "Classrooms, libraries, and admin blocks with ergonomic furniture and durable finishes.",
    heroImage: img("/images/categories/schools.jpg", "Modern school classroom"),
    designCount: 5,
    atmosphere:
      "radial-gradient(ellipse at 40% 40%, rgba(200,169,106,0.2), transparent 55%), linear-gradient(160deg, var(--raised) 0%, var(--bg) 75%)",
  },
  {
    _id: "cat-offices",
    title: "Offices & Commercial",
    shortTitle: "Office",
    slug: "offices",
    tagline: "Workplaces that signal ambition.",
    description:
      "Complete office and commercial packages — workstations, meeting rooms, reception — with transparent INR pricing.",
    heroImage: img("/images/categories/offices.jpg", "Commercial office"),
    designCount: 5,
    atmosphere:
      "radial-gradient(ellipse at 75% 55%, rgba(184,115,51,0.28), transparent 52%), linear-gradient(160deg, var(--raised) 0%, var(--bg) 75%)",
  },
];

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

/** Spread pins across the hero image when CMS pin coords are missing. */
const DEFAULT_PIN_SLOTS = [
  { x: 28, y: 55 },
  { x: 62, y: 42 },
  { x: 48, y: 68 },
  { x: 78, y: 58 },
  { x: 18, y: 40 },
  { x: 72, y: 30 },
] as const;

function furniture(
  items: Array<Omit<FurnitureItem, "id"> & { id?: string }>,
  prefix: string,
): FurnitureItem[] {
  return items.map((item, index) => {
    const slot = DEFAULT_PIN_SLOTS[index % DEFAULT_PIN_SLOTS.length];
    return {
      ...item,
      id: item.id ?? `${prefix}-item-${index + 1}`,
      // PLACEHOLDER: replace with client-confirmed lead times
      leadTimeDays: item.leadTimeDays ?? { min: 14, max: 28 },
      pin: item.pin ?? {
        imageIndex: 0,
        x: slot.x,
        y: slot.y,
      },
    };
  });
}

type DesignSeed = {
  title: string;
  slug: string;
  styleTag: StyleTag;
  summary: string;
  description: string;
  basePrice: number;
  deliveryDays: number;
  features: string[];
  specs: string[];
  furniture: Array<Omit<FurnitureItem, "id"> & { id?: string }>;
  featured?: boolean;
  tone: string;
};

function buildDesign(
  categorySlug: CategorySlug,
  seed: DesignSeed,
  index: number,
): Design {
  const id = `des-${categorySlug}-${seed.slug}`;
  const tierMultipliers = { premium: 1.35, signature: 1.75 };
  const premium = Math.round(seed.basePrice * tierMultipliers.premium);
  const signature = Math.round(seed.basePrice * tierMultipliers.signature);
  const furnitureItems = furniture(seed.furniture, id);
  const weeks = Math.round(seed.deliveryDays / 7);

  return {
    _id: id,
    title: seed.title,
    slug: seed.slug,
    categorySlug,
    styleTag: seed.styleTag,
    summary: seed.summary,
    description: seed.description,
    heroImage: img(
      `/images/designs/${seed.slug}.jpg`,
      `${seed.title} preview`,
    ),
    gallery: [
      img(`/images/designs/${seed.slug}-1.jpg`, `${seed.title} angle 1`),
      img(`/images/designs/${seed.slug}-2.jpg`, `${seed.title} angle 2`),
      img(`/images/designs/${seed.slug}-3.jpg`, `${seed.title} angle 3`),
    ],
    panoramaUrl: undefined,
    model: undefined,
    basePrice: seed.basePrice,
    tierMultipliers,
    prices: [
      { label: "Standard", amountExGst: seed.basePrice },
      { label: "Premium", amountExGst: premium },
      { label: "Signature", amountExGst: signature },
    ],
    finishes: defaultFinishes(id),
    furniture: furnitureItems,
    features: seed.features,
    deliveryDays: seed.deliveryDays,
    deliveryTimeline: `${weeks}–${weeks + 1} weeks`,
    specs: seed.specs,
    featured: seed.featured ?? index === 0,
  };
}

const hotelSeeds: DesignSeed[] = [
  {
    title: "Noir Suite",
    slug: "noir-suite",
    styleTag: "Luxury",
    summary: "Dark timber, champagne metal, layered textiles.",
    description:
      "A signature hotel suite with platform bed, wardrobe wall, lounge seating, and desk — priced ex-GST with clear tier options.",
    basePrice: 4_85_000,
    deliveryDays: 49,
    features: ["King platform bed", "Wardrobe wall", "Lounge sofa", "Work desk"],
    specs: ["Room size 28–36 sq.m", "AC-friendly materials", "Fire-retardant fabrics"],
    tone: "var(--raised)",
    featured: true,
    furniture: [
      { name: "King Platform Bed", material: "Oak veneer", quantity: 1, unitPriceExGst: 1_25_000, specs: "180×200 cm", hotspot: { x: -0.9, y: 0.7, z: -1.4 } },
      { name: "Wardrobe Wall", material: "Laminate", quantity: 1, unitPriceExGst: 95_000, specs: "Floor to ceiling", hotspot: { x: -2.6, y: 1.2, z: -0.2 } },
      { name: "Lounge Sofa", material: "Performance linen", quantity: 1, unitPriceExGst: 72_000, hotspot: { x: -2.4, y: 0.55, z: 1.3 } },
      { name: "Work Desk", material: "Solid oak top", quantity: 1, unitPriceExGst: 48_000, hotspot: { x: 2.6, y: 0.7, z: 0.6 } },
      { name: "Floor Lamp", material: "Copper + linen", quantity: 1, unitPriceExGst: 18_000, hotspot: { x: 1.1, y: 1.2, z: -0.2 } },
      { name: "Nightstands (pair)", material: "Walnut", quantity: 2, unitPriceExGst: 22_000, hotspot: { x: -2.35, y: 0.45, z: -2.0 } },
    ],
  },
  {
    title: "Aurora Twin",
    slug: "aurora-twin",
    styleTag: "Contemporary",
    summary: "Bright twin layout for business travellers.",
    description: "Efficient twin-bed package with soft neutrals and durable laminates for high-turnover keys.",
    basePrice: 3_65_000,
    deliveryDays: 42,
    features: ["Twin beds", "Luggage bench", "Compact desk", "Blackout-ready"],
    specs: ["Room size 22–28 sq.m", "Commercial-grade laminate"],
    tone: "#1c1a16",
    furniture: [
      { name: "Twin Beds", material: "Ash laminate", quantity: 2, unitPriceExGst: 55_000, hotspot: { x: -1.2, y: 0.55, z: -1.5 } },
      { name: "Luggage Bench", material: "Fabric + steel", quantity: 1, unitPriceExGst: 28_000, hotspot: { x: 1.8, y: 0.4, z: -1.8 } },
      { name: "Compact Desk", material: "Laminate", quantity: 1, unitPriceExGst: 32_000, hotspot: { x: 2.4, y: 0.7, z: 0.4 } },
      { name: "Wardrobe", material: "Laminate", quantity: 1, unitPriceExGst: 68_000, hotspot: { x: -2.8, y: 1.2, z: 0 } },
      { name: "Lounge Chair", material: "Boucle", quantity: 1, unitPriceExGst: 35_000, hotspot: { x: -2.0, y: 0.5, z: 1.2 } },
    ],
  },
  {
    title: "Saffron Heritage",
    slug: "saffron-heritage",
    styleTag: "Classic",
    summary: "Warm brass accents with handcrafted detailing.",
    description: "Heritage-inspired suite package for boutique hotels seeking cultural warmth without custom millwork delays.",
    basePrice: 5_40_000,
    deliveryDays: 56,
    features: ["Carved headboard", "Brass lamps", "Writing desk", "Daybed"],
    specs: ["Room size 30–40 sq.m", "Artisan brass hardware"],
    tone: "#211810",
    furniture: [
      { name: "Heritage Bed", material: "Teak veneer", quantity: 1, unitPriceExGst: 1_45_000, hotspot: { x: -0.9, y: 0.7, z: -1.4 } },
      { name: "Writing Desk", material: "Teak", quantity: 1, unitPriceExGst: 62_000, hotspot: { x: 2.5, y: 0.7, z: 0.5 } },
      { name: "Daybed", material: "Cotton weave", quantity: 1, unitPriceExGst: 78_000, hotspot: { x: -2.3, y: 0.5, z: 1.2 } },
      { name: "Brass Lamps", material: "Brass", quantity: 2, unitPriceExGst: 16_000, hotspot: { x: 0.5, y: 0.9, z: -2.0 } },
      { name: "Armoire", material: "Teak", quantity: 1, unitPriceExGst: 1_10_000, hotspot: { x: -2.8, y: 1.3, z: -0.3 } },
    ],
  },
  {
    title: "Linea Minimal",
    slug: "linea-minimal",
    styleTag: "Minimal",
    summary: "Clean lines, muted palette, quiet luxury.",
    description: "Minimal suite for design hotels — fewer pieces, precise proportions, soft graphite and linen.",
    basePrice: 4_20_000,
    deliveryDays: 42,
    features: ["Floating bed", "Integrated desk", "Concealed storage"],
    specs: ["Room size 26–32 sq.m", "Low-VOC finishes"],
    tone: "#161616",
    furniture: [
      { name: "Floating Bed", material: "Graphite laminate", quantity: 1, unitPriceExGst: 1_10_000, hotspot: { x: -0.9, y: 0.6, z: -1.4 } },
      { name: "Integrated Desk", material: "Ash", quantity: 1, unitPriceExGst: 58_000, hotspot: { x: 2.5, y: 0.7, z: 0.5 } },
      { name: "Storage Wall", material: "Laminate", quantity: 1, unitPriceExGst: 1_05_000, hotspot: { x: -2.8, y: 1.2, z: 0 } },
      { name: "Lounge Chair", material: "Wool blend", quantity: 1, unitPriceExGst: 42_000, hotspot: { x: -2.2, y: 0.5, z: 1.2 } },
      { name: "Side Tables", material: "Stone composite", quantity: 2, unitPriceExGst: 18_000, hotspot: { x: 0.5, y: 0.4, z: -2.0 } },
    ],
  },
  {
    title: "Orbit Executive",
    slug: "orbit-executive",
    styleTag: "Modern",
    summary: "Executive stay with lounge and meeting corner.",
    description: "Modern executive room package with lounge seating and a compact meeting table for extended stays.",
    basePrice: 6_10_000,
    deliveryDays: 60,
    features: ["King bed", "Meeting table", "Lounge set", "Mini bar unit"],
    specs: ["Room size 36–45 sq.m", "Cable management included"],
    tone: "#18151c",
    furniture: [
      { name: "Executive King Bed", material: "Walnut", quantity: 1, unitPriceExGst: 1_55_000, hotspot: { x: -0.9, y: 0.7, z: -1.4 } },
      { name: "Meeting Table", material: "Walnut + steel", quantity: 1, unitPriceExGst: 68_000, hotspot: { x: 2.2, y: 0.7, z: 1.0 } },
      { name: "Lounge Set", material: "Leatherette", quantity: 1, unitPriceExGst: 1_20_000, hotspot: { x: -2.3, y: 0.5, z: 1.3 } },
      { name: "Mini Bar Unit", material: "Laminate", quantity: 1, unitPriceExGst: 55_000, hotspot: { x: 2.8, y: 0.8, z: -1.5 } },
      { name: "Wardrobe", material: "Walnut", quantity: 1, unitPriceExGst: 98_000, hotspot: { x: -2.8, y: 1.2, z: 0 } },
    ],
  },
];

const cabinSeeds: DesignSeed[] = [
  {
    title: "Cedar Nest",
    slug: "cedar-nest",
    styleTag: "Contemporary",
    summary: "Warm cedar cabin with loft-ready storage.",
    description: "Compact cabin package with cedar tones, built-in seating, and efficient kitchenette joinery.",
    basePrice: 7_20_000,
    deliveryDays: 63,
    features: ["Built-in banquette", "Loft ladder", "Kitchenette"],
    specs: ["Cabin footprint 24–32 sq.m", "Exterior-grade sealants"],
    tone: "var(--raised)",
    featured: true,
    furniture: [
      { name: "Queen Bed", material: "Cedar", quantity: 1, unitPriceExGst: 95_000, hotspot: { x: -0.8, y: 0.6, z: -1.5 } },
      { name: "Banquette", material: "Cedar + cushion", quantity: 1, unitPriceExGst: 85_000, hotspot: { x: -2.2, y: 0.5, z: 1.0 } },
      { name: "Kitchenette", material: "Laminate", quantity: 1, unitPriceExGst: 1_40_000, hotspot: { x: 2.5, y: 0.9, z: -0.5 } },
      { name: "Storage Ladder", material: "Cedar", quantity: 1, unitPriceExGst: 28_000, hotspot: { x: 1.5, y: 1.4, z: -2.0 } },
      { name: "Coffee Table", material: "Cedar", quantity: 1, unitPriceExGst: 32_000, hotspot: { x: -1.5, y: 0.35, z: 0.8 } },
    ],
  },
  {
    title: "Pine Minimal",
    slug: "pine-minimal",
    styleTag: "Minimal",
    summary: "Sparse pine interiors for quiet retreats.",
    description: "Minimal cabin fit-out focused on light, storage, and easy housekeeping.",
    basePrice: 5_80_000,
    deliveryDays: 56,
    features: ["Murphy desk", "Open wardrobe", "Bench bed"],
    specs: ["Cabin footprint 18–26 sq.m"],
    tone: "#141610",
    furniture: [
      { name: "Bench Bed", material: "Pine", quantity: 1, unitPriceExGst: 78_000, hotspot: { x: -0.9, y: 0.55, z: -1.4 } },
      { name: "Murphy Desk", material: "Pine", quantity: 1, unitPriceExGst: 45_000, hotspot: { x: 2.4, y: 0.9, z: 0.3 } },
      { name: "Open Wardrobe", material: "Pine", quantity: 1, unitPriceExGst: 55_000, hotspot: { x: -2.6, y: 1.2, z: 0 } },
      { name: "Stool Set", material: "Pine", quantity: 2, unitPriceExGst: 12_000, hotspot: { x: 2.0, y: 0.4, z: 0.8 } },
    ],
  },
  {
    title: "Ember Lodge",
    slug: "ember-lodge",
    styleTag: "Luxury",
    summary: "Lodge energy with copper accents.",
    description: "Elevated cabin package with lounge chairs, copper lighting, and a statement headboard.",
    basePrice: 9_40_000,
    deliveryDays: 75,
    features: ["Statement headboard", "Copper lighting", "Lounge pair"],
    specs: ["Cabin footprint 30–40 sq.m"],
    tone: "#1a120e",
    furniture: [
      { name: "Lodge Bed", material: "Walnut", quantity: 1, unitPriceExGst: 1_35_000, hotspot: { x: -0.9, y: 0.7, z: -1.4 } },
      { name: "Lounge Chairs", material: "Leather", quantity: 2, unitPriceExGst: 55_000, hotspot: { x: -2.2, y: 0.5, z: 1.2 } },
      { name: "Copper Floor Lamp", material: "Copper", quantity: 1, unitPriceExGst: 28_000, hotspot: { x: 1.2, y: 1.2, z: -0.2 } },
      { name: "Sideboard", material: "Walnut", quantity: 1, unitPriceExGst: 72_000, hotspot: { x: 2.5, y: 0.5, z: -1.4 } },
      { name: "Kitchen Island", material: "Stone + wood", quantity: 1, unitPriceExGst: 1_60_000, hotspot: { x: 2.2, y: 0.8, z: 0.6 } },
    ],
  },
  {
    title: "Trail Compact",
    slug: "trail-compact",
    styleTag: "Modern",
    summary: "Glamping-ready compact cabin kit.",
    description: "Modern compact package for glamping sites — durable laminates and modular seating.",
    basePrice: 4_90_000,
    deliveryDays: 49,
    features: ["Modular sofa-bed", "Fold table", "Lockers"],
    specs: ["Cabin footprint 14–20 sq.m"],
    tone: "#101410",
    furniture: [
      { name: "Sofa Bed", material: "Performance fabric", quantity: 1, unitPriceExGst: 85_000, hotspot: { x: -1.0, y: 0.5, z: -1.0 } },
      { name: "Fold Table", material: "Laminate", quantity: 1, unitPriceExGst: 28_000, hotspot: { x: 2.0, y: 0.7, z: 0.4 } },
      { name: "Lockers", material: "Steel + laminate", quantity: 1, unitPriceExGst: 48_000, hotspot: { x: -2.5, y: 1.0, z: 0 } },
      { name: "Stools", material: "Plywood", quantity: 2, unitPriceExGst: 8_000, hotspot: { x: 1.8, y: 0.4, z: 0.8 } },
    ],
  },
  {
    title: "Moss Retreat",
    slug: "moss-retreat",
    styleTag: "Classic",
    summary: "Earthy greens and soft textiles.",
    description: "Wellness-oriented cabin package with daybed, soft seating, and calm material palette.",
    basePrice: 6_75_000,
    deliveryDays: 63,
    features: ["Daybed", "Reading nook", "Wardrobe"],
    specs: ["Cabin footprint 22–28 sq.m"],
    tone: "#121610",
    furniture: [
      { name: "Queen Bed", material: "Oak", quantity: 1, unitPriceExGst: 98_000, hotspot: { x: -0.9, y: 0.6, z: -1.4 } },
      { name: "Daybed", material: "Linen", quantity: 1, unitPriceExGst: 72_000, hotspot: { x: -2.2, y: 0.5, z: 1.1 } },
      { name: "Reading Chair", material: "Wool", quantity: 1, unitPriceExGst: 38_000, hotspot: { x: 2.3, y: 0.5, z: 0.8 } },
      { name: "Wardrobe", material: "Oak", quantity: 1, unitPriceExGst: 88_000, hotspot: { x: -2.7, y: 1.2, z: 0 } },
      { name: "Side Tables", material: "Oak", quantity: 2, unitPriceExGst: 16_000, hotspot: { x: 0.4, y: 0.4, z: -2.0 } },
    ],
  },
];

const hospitalSeeds: DesignSeed[] = [
  {
    title: "Care Bay Standard",
    slug: "care-bay-standard",
    styleTag: "Clinical",
    summary: "Hygienic patient bay with family seating.",
    description: "Standard patient room package with easy-clean surfaces, overbed table, and attendant seating.",
    basePrice: 2_85_000,
    deliveryDays: 35,
    features: ["Patient bed frame package", "Overbed table", "Attendant sofa"],
    specs: ["Antimicrobial laminates", "Rounded edges"],
    tone: "var(--raised)",
    featured: true,
    furniture: [
      { name: "Patient Bed Unit", material: "Steel + laminate", quantity: 1, unitPriceExGst: 1_20_000, hotspot: { x: -0.5, y: 0.7, z: -1.2 } },
      { name: "Overbed Table", material: "ABS + steel", quantity: 1, unitPriceExGst: 28_000, hotspot: { x: 0.8, y: 0.8, z: -0.6 } },
      { name: "Attendant Sofa", material: "Vinyl", quantity: 1, unitPriceExGst: 45_000, hotspot: { x: -2.2, y: 0.5, z: 1.0 } },
      { name: "Bedside Locker", material: "Laminate", quantity: 1, unitPriceExGst: 22_000, hotspot: { x: 1.2, y: 0.5, z: -1.5 } },
      { name: "Visitor Chair", material: "Vinyl", quantity: 1, unitPriceExGst: 14_000, hotspot: { x: 2.0, y: 0.45, z: 0.6 } },
    ],
  },
  {
    title: "Calm Private",
    slug: "calm-private",
    styleTag: "Minimal",
    summary: "Private room with softer residential cues.",
    description: "Private patient room that feels less clinical — soft neutrals, wardrobe, and lounge chair.",
    basePrice: 3_95_000,
    deliveryDays: 42,
    features: ["Private wardrobe", "Lounge chair", "Console"],
    specs: ["Easy-clean upholstery", "Noise-damp finishes"],
    tone: "#12161a",
    furniture: [
      { name: "Private Bed Unit", material: "Steel + laminate", quantity: 1, unitPriceExGst: 1_45_000, hotspot: { x: -0.6, y: 0.7, z: -1.2 } },
      { name: "Wardrobe", material: "Laminate", quantity: 1, unitPriceExGst: 65_000, hotspot: { x: -2.6, y: 1.2, z: 0 } },
      { name: "Lounge Chair", material: "Vinyl", quantity: 1, unitPriceExGst: 32_000, hotspot: { x: -2.0, y: 0.5, z: 1.1 } },
      { name: "Console", material: "Laminate", quantity: 1, unitPriceExGst: 38_000, hotspot: { x: 2.4, y: 0.6, z: -1.2 } },
      { name: "Side Table", material: "ABS", quantity: 1, unitPriceExGst: 12_000, hotspot: { x: 1.0, y: 0.4, z: -1.4 } },
    ],
  },
  {
    title: "ICU Support Zone",
    slug: "icu-support-zone",
    styleTag: "Clinical",
    summary: "Staff and family support furniture set.",
    description: "Support zone package for ICU corridors — durable seating, lockers, and writing ledges.",
    basePrice: 2_10_000,
    deliveryDays: 30,
    features: ["Bench seating", "Lockers", "Writing ledge"],
    specs: ["High-traffic vinyl", "Antibacterial surfaces"],
    tone: "#0e1418",
    furniture: [
      { name: "Bench Seating", material: "Vinyl + steel", quantity: 2, unitPriceExGst: 42_000, hotspot: { x: -1.5, y: 0.45, z: 0.5 } },
      { name: "Staff Lockers", material: "Steel", quantity: 1, unitPriceExGst: 55_000, hotspot: { x: 2.5, y: 1.0, z: -1.0 } },
      { name: "Writing Ledge", material: "Laminate", quantity: 1, unitPriceExGst: 28_000, hotspot: { x: 2.2, y: 0.9, z: 0.5 } },
      { name: "Side Tables", material: "ABS", quantity: 2, unitPriceExGst: 9_000, hotspot: { x: -0.5, y: 0.4, z: 1.0 } },
    ],
  },
  {
    title: "Maternity Suite",
    slug: "maternity-suite",
    styleTag: "Contemporary",
    summary: "Warm maternity room with recliner.",
    description: "Maternity suite package with recliner, bassinet stand zone, and soft storage.",
    basePrice: 4_25_000,
    deliveryDays: 42,
    features: ["Recliner", "Storage dresser", "Visitor seating"],
    specs: ["Soft-edge profiles", "Wipeable fabrics"],
    tone: "#16141a",
    furniture: [
      { name: "Maternity Bed Unit", material: "Steel + laminate", quantity: 1, unitPriceExGst: 1_55_000, hotspot: { x: -0.6, y: 0.7, z: -1.2 } },
      { name: "Recliner", material: "Vinyl", quantity: 1, unitPriceExGst: 48_000, hotspot: { x: -2.2, y: 0.55, z: 1.0 } },
      { name: "Dresser", material: "Laminate", quantity: 1, unitPriceExGst: 52_000, hotspot: { x: 2.4, y: 0.6, z: -1.0 } },
      { name: "Visitor Chairs", material: "Vinyl", quantity: 2, unitPriceExGst: 14_000, hotspot: { x: 1.8, y: 0.45, z: 0.8 } },
    ],
  },
  {
    title: "Day Care Bay",
    slug: "day-care-bay",
    styleTag: "Modern",
    summary: "Day-care / dialysis style bay seating.",
    description: "Modular bay package for day procedures with recliner stations and privacy screens.",
    basePrice: 3_40_000,
    deliveryDays: 38,
    features: ["Recliner stations", "Privacy screens", "Side carts"],
    specs: ["Modular 2–4 bay layouts"],
    tone: "#10161a",
    furniture: [
      { name: "Treatment Recliner", material: "Vinyl + steel", quantity: 2, unitPriceExGst: 62_000, hotspot: { x: -1.0, y: 0.6, z: -0.8 } },
      { name: "Privacy Screen", material: "Fabric + frame", quantity: 2, unitPriceExGst: 18_000, hotspot: { x: 0.5, y: 1.2, z: -0.2 } },
      { name: "Side Cart", material: "ABS", quantity: 2, unitPriceExGst: 16_000, hotspot: { x: 1.8, y: 0.5, z: -0.6 } },
      { name: "Attendant Chair", material: "Vinyl", quantity: 2, unitPriceExGst: 12_000, hotspot: { x: -2.2, y: 0.45, z: 0.6 } },
    ],
  },
];

const schoolSeeds: DesignSeed[] = [
  {
    title: "Studio Classroom",
    slug: "studio-classroom",
    styleTag: "Academic",
    summary: "Flexible classroom for 30–36 students.",
    description: "Modern classroom package with collaborative desks, teacher station, and storage wall.",
    basePrice: 8_50_000,
    deliveryDays: 49,
    features: ["Student desks", "Teacher station", "Storage wall"],
    specs: ["Class size 30–36", "Stackable seating option"],
    tone: "var(--raised)",
    featured: true,
    furniture: [
      { name: "Student Desk", material: "Laminate + steel", quantity: 36, unitPriceExGst: 9_500, hotspot: { x: 0, y: 0.6, z: 0.2 } },
      { name: "Student Chair", material: "PP + steel", quantity: 36, unitPriceExGst: 3_200, hotspot: { x: 0.5, y: 0.45, z: 0.5 } },
      { name: "Teacher Station", material: "Laminate", quantity: 1, unitPriceExGst: 48_000, hotspot: { x: -2.4, y: 0.75, z: -1.8 } },
      { name: "Storage Wall", material: "Laminate", quantity: 1, unitPriceExGst: 1_20_000, hotspot: { x: 2.6, y: 1.2, z: -1.0 } },
    ],
  },
  {
    title: "Library Nook",
    slug: "library-nook",
    styleTag: "Contemporary",
    summary: "Reading pods and soft shelving.",
    description: "Library package with low shelving, reading benches, and soft seating islands.",
    basePrice: 6_20_000,
    deliveryDays: 49,
    features: ["Low shelves", "Reading benches", "Soft ottomans"],
    specs: ["Scalable bay modules"],
    tone: "#14120e",
    furniture: [
      { name: "Low Shelf Bay", material: "Oak laminate", quantity: 6, unitPriceExGst: 28_000, hotspot: { x: -2.5, y: 0.8, z: -1.0 } },
      { name: "Reading Bench", material: "Plywood + cushion", quantity: 4, unitPriceExGst: 22_000, hotspot: { x: 0, y: 0.4, z: 0.8 } },
      { name: "Ottoman", material: "Fabric", quantity: 6, unitPriceExGst: 8_500, hotspot: { x: 1.5, y: 0.3, z: 0.5 } },
      { name: "Study Table", material: "Laminate", quantity: 4, unitPriceExGst: 18_000, hotspot: { x: 2.2, y: 0.65, z: -0.5 } },
    ],
  },
  {
    title: "STEM Lab",
    slug: "stem-lab",
    styleTag: "Modern",
    summary: "Durable lab benches and stool sets.",
    description: "STEM lab furniture with chemical-resistant tops, stool sets, and teacher demo table.",
    basePrice: 11_40_000,
    deliveryDays: 63,
    features: ["Lab benches", "Stools", "Demo table"],
    specs: ["Chemical-resistant laminate", "Service spine ready"],
    tone: "#12141a",
    furniture: [
      { name: "Lab Bench", material: "Chem-resistant laminate", quantity: 8, unitPriceExGst: 65_000, hotspot: { x: 0, y: 0.75, z: 0 } },
      { name: "Lab Stool", material: "PP + steel", quantity: 32, unitPriceExGst: 4_500, hotspot: { x: 0.6, y: 0.5, z: 0.4 } },
      { name: "Demo Table", material: "Laminate", quantity: 1, unitPriceExGst: 85_000, hotspot: { x: -2.4, y: 0.8, z: -1.6 } },
      { name: "Storage Cabinets", material: "Steel", quantity: 4, unitPriceExGst: 42_000, hotspot: { x: 2.6, y: 1.0, z: -1.2 } },
    ],
  },
  {
    title: "Admin Suite",
    slug: "admin-suite",
    styleTag: "Minimal",
    summary: "Principal / admin office set.",
    description: "Minimal admin office with desk, visitor chairs, credenza, and filing.",
    basePrice: 3_75_000,
    deliveryDays: 42,
    features: ["Executive desk", "Visitor chairs", "Credenza"],
    specs: ["Cable management", "Lockable storage"],
    tone: "#161410",
    furniture: [
      { name: "Executive Desk", material: "Laminate", quantity: 1, unitPriceExGst: 72_000, hotspot: { x: 0, y: 0.7, z: -1.0 } },
      { name: "Task Chair", material: "Mesh", quantity: 1, unitPriceExGst: 28_000, hotspot: { x: 0, y: 0.55, z: -0.3 } },
      { name: "Visitor Chairs", material: "Fabric", quantity: 2, unitPriceExGst: 16_000, hotspot: { x: -1.5, y: 0.45, z: 0.8 } },
      { name: "Credenza", material: "Laminate", quantity: 1, unitPriceExGst: 55_000, hotspot: { x: 2.4, y: 0.55, z: -1.5 } },
      { name: "Filing Unit", material: "Steel", quantity: 1, unitPriceExGst: 32_000, hotspot: { x: -2.5, y: 0.7, z: -1.2 } },
    ],
  },
  {
    title: "Early Years Room",
    slug: "early-years-room",
    styleTag: "Contemporary",
    summary: "Soft, scale-appropriate early years set.",
    description: "Early years classroom with low tables, cubbies, and soft play seating.",
    basePrice: 5_10_000,
    deliveryDays: 49,
    features: ["Low tables", "Cubbies", "Soft seating"],
    specs: ["Rounded corners", "Non-toxic finishes"],
    tone: "#18140e",
    furniture: [
      { name: "Low Table", material: "Birch plywood", quantity: 6, unitPriceExGst: 14_000, hotspot: { x: 0, y: 0.35, z: 0.2 } },
      { name: "Child Chair", material: "PP", quantity: 24, unitPriceExGst: 2_400, hotspot: { x: 0.5, y: 0.25, z: 0.5 } },
      { name: "Cubby Wall", material: "Plywood", quantity: 1, unitPriceExGst: 95_000, hotspot: { x: -2.6, y: 0.9, z: -0.5 } },
      { name: "Soft Seating", material: "Foam + fabric", quantity: 8, unitPriceExGst: 6_500, hotspot: { x: 2.0, y: 0.25, z: 0.8 } },
    ],
  },
];

const officeSeeds: DesignSeed[] = [
  {
    title: "Atelier Workspace",
    slug: "atelier-workspace",
    styleTag: "Modern",
    summary: "Open-plan desks with acoustic privacy islands.",
    description: "Commercial package for 12–24 seat floors with modular desks, meeting pods, and reception.",
    basePrice: 12_50_000,
    deliveryDays: 56,
    features: ["Modular desks", "Meeting pods", "Reception set"],
    specs: ["12–24 seats", "Cable trays included"],
    tone: "var(--raised)",
    featured: true,
    furniture: [
      { name: "Bench Desk Module", material: "Laminate + steel", quantity: 6, unitPriceExGst: 85_000, hotspot: { x: 0, y: 0.7, z: 0 } },
      { name: "Task Chair", material: "Mesh", quantity: 12, unitPriceExGst: 18_000, hotspot: { x: 0.5, y: 0.5, z: 0.4 } },
      { name: "Meeting Pod", material: "Acoustic fabric", quantity: 2, unitPriceExGst: 1_80_000, hotspot: { x: -2.5, y: 1.2, z: -1.0 } },
      { name: "Reception Desk", material: "Laminate + accent", quantity: 1, unitPriceExGst: 1_25_000, hotspot: { x: 2.4, y: 0.8, z: -1.5 } },
      { name: "Lounge Set", material: "Fabric", quantity: 1, unitPriceExGst: 95_000, hotspot: { x: 2.0, y: 0.5, z: 1.0 } },
    ],
  },
  {
    title: "Focus Cubes",
    slug: "focus-cubes",
    styleTag: "Minimal",
    summary: "Dense focus seating for hybrid teams.",
    description: "Minimal focus-station package with privacy screens and quiet lounge.",
    basePrice: 9_80_000,
    deliveryDays: 49,
    features: ["Focus desks", "Screens", "Quiet lounge"],
    specs: ["16–20 seats"],
    tone: "#121214",
    furniture: [
      { name: "Focus Desk", material: "Laminate", quantity: 16, unitPriceExGst: 28_000, hotspot: { x: 0, y: 0.7, z: 0 } },
      { name: "Privacy Screen", material: "Felt", quantity: 16, unitPriceExGst: 8_500, hotspot: { x: 0.2, y: 1.0, z: -0.2 } },
      { name: "Task Chair", material: "Mesh", quantity: 16, unitPriceExGst: 16_000, hotspot: { x: 0.5, y: 0.5, z: 0.4 } },
      { name: "Quiet Lounge", material: "Fabric", quantity: 1, unitPriceExGst: 1_10_000, hotspot: { x: -2.4, y: 0.5, z: 1.0 } },
    ],
  },
  {
    title: "Boardroom Luxe",
    slug: "boardroom-luxe",
    styleTag: "Luxury",
    summary: "Boardroom table, credenza, and lounge.",
    description: "Luxury boardroom package with 12–16 seat table, AV credenza, and ante-lounge.",
    basePrice: 14_75_000,
    deliveryDays: 63,
    features: ["Board table", "Executive chairs", "Credenza"],
    specs: ["12–16 seats", "Cable hatches"],
    tone: "#1a1612",
    furniture: [
      { name: "Board Table", material: "Walnut veneer", quantity: 1, unitPriceExGst: 4_80_000, hotspot: { x: 0, y: 0.75, z: 0 } },
      { name: "Executive Chair", material: "Leatherette", quantity: 14, unitPriceExGst: 32_000, hotspot: { x: 0.8, y: 0.55, z: 0.6 } },
      { name: "AV Credenza", material: "Walnut", quantity: 1, unitPriceExGst: 1_45_000, hotspot: { x: -2.6, y: 0.6, z: -1.5 } },
      { name: "Ante Lounge", material: "Fabric", quantity: 1, unitPriceExGst: 1_20_000, hotspot: { x: 2.4, y: 0.5, z: 1.2 } },
    ],
  },
  {
    title: "Reception Orbit",
    slug: "reception-orbit",
    styleTag: "Contemporary",
    summary: "Statement reception and waiting lounge.",
    description: "Front-of-house package with curved reception, waiting lounge, and display console.",
    basePrice: 7_60_000,
    deliveryDays: 49,
    features: ["Curved reception", "Waiting lounge", "Display console"],
    specs: ["Lobby zone 20–40 sq.m"],
    tone: "#16141a",
    furniture: [
      { name: "Curved Reception", material: "Laminate + champagne", quantity: 1, unitPriceExGst: 2_40_000, hotspot: { x: 0, y: 0.8, z: -1.2 } },
      { name: "Waiting Sofa", material: "Fabric", quantity: 2, unitPriceExGst: 85_000, hotspot: { x: -2.2, y: 0.5, z: 1.0 } },
      { name: "Coffee Tables", material: "Stone composite", quantity: 2, unitPriceExGst: 28_000, hotspot: { x: -1.5, y: 0.35, z: 0.8 } },
      { name: "Display Console", material: "Laminate", quantity: 1, unitPriceExGst: 65_000, hotspot: { x: 2.5, y: 0.6, z: -1.0 } },
    ],
  },
  {
    title: "Collab Hub",
    slug: "collab-hub",
    styleTag: "Industrial",
    summary: "Workshop tables and soft collab corners.",
    description: "Industrial-leaning collaboration hub with high tables, stools, and soft corners.",
    basePrice: 8_90_000,
    deliveryDays: 49,
    features: ["High tables", "Stools", "Soft corners"],
    specs: ["Team zones for 20–30"],
    tone: "#141210",
    furniture: [
      { name: "High Table", material: "Plywood + steel", quantity: 4, unitPriceExGst: 55_000, hotspot: { x: 0, y: 0.9, z: 0 } },
      { name: "Bar Stool", material: "Steel + wood", quantity: 16, unitPriceExGst: 9_500, hotspot: { x: 0.6, y: 0.65, z: 0.4 } },
      { name: "Soft Corner", material: "Fabric", quantity: 2, unitPriceExGst: 1_05_000, hotspot: { x: -2.3, y: 0.5, z: 1.1 } },
      { name: "Mobile Whiteboard", material: "Steel", quantity: 3, unitPriceExGst: 22_000, hotspot: { x: 2.5, y: 1.2, z: -0.8 } },
    ],
  },
];

export const mockDesigns: Design[] = [
  ...hotelSeeds.map((seed, i) => buildDesign("hotel-rooms", seed, i)),
  ...cabinSeeds.map((seed, i) => buildDesign("cabins", seed, i)),
  ...hospitalSeeds.map((seed, i) => buildDesign("hospitals", seed, i)),
  ...schoolSeeds.map((seed, i) => buildDesign("schools", seed, i)),
  ...officeSeeds.map((seed, i) => buildDesign("offices", seed, i)),
];
