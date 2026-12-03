import type { CategorySlug } from "@/types";

/**
 * PLACEHOLDER: replace with client-confirmed values.
 * Trust / content pages — no invented certifications or warranty years.
 */

export const HOW_WE_WORK_STEPS = [
  {
    id: "design",
    title: "Design",
    description:
      "Choose a fixed package and finish. We confirm dimensions against your drawings or site survey.",
    imageSlot: "/images/projects/jaipur-after.jpg",
  },
  {
    id: "materials",
    title: "Materials",
    description:
      "Approved laminates, veneers, fabrics and hardware are reserved for your order.",
    imageSlot: "/images/projects/lonavala-after.jpg",
  },
  {
    id: "factory",
    title: "Factory production",
    description:
      "Casegoods, upholstery and modular pieces are manufactured to the locked specification.",
    imageSlot: "/images/projects/bengaluru-after.jpg",
  },
  {
    id: "qc",
    title: "Quality checklist",
    description:
      "PLACEHOLDER: replace with client-confirmed QC checklist steps before dispatch.",
    imageSlot: "/images/projects/pune-after.jpg",
  },
  {
    id: "install",
    title: "Installation",
    description:
      "Delivery, assembly and handover on site — with a clear punch-list closeout.",
    imageSlot: "/images/hd/hotel-suite.jpg",
  },
] as const;

export const WARRANTY_SUPPORT = {
  /** PLACEHOLDER */
  warrantyIntro:
    "PLACEHOLDER: replace with client-confirmed warranty coverage (what is covered, for how long, and exclusions).",
  installation:
    "PLACEHOLDER: replace with client-confirmed installation scope and responsibilities.",
  afterSales:
    "PLACEHOLDER: replace with client-confirmed after-sales / claim process and response times.",
  claimsNote:
    "Warranty and support terms in your quotation supersede this page until client-confirmed copy is published.",
};

export const FAQ_GROUPS = [
  {
    id: "pricing",
    title: "Pricing & GST",
    items: [
      {
        q: "Are prices inclusive of GST?",
        a: "Listed package prices are exclusive of GST. We show an 18% GST line and a total on quotes and the design page.",
      },
      {
        q: "Can I remove items from a package?",
        a: "Yes. On the design page you can exclude items or change quantities; the live subtotal and GST update immediately.",
      },
    ],
  },
  {
    id: "custom",
    title: "Customisation",
    items: [
      {
        q: "Can finishes be changed?",
        a: "Each design includes finish options with clear price multipliers. Deeper customisation is scoped with the sales team.",
      },
      {
        q: "What is the minimum order?",
        a: "PLACEHOLDER: replace with client-confirmed minimum order (keys, rooms, or seats) per category.",
      },
    ],
  },
  {
    id: "delivery",
    title: "Delivery & installation",
    items: [
      {
        q: "Which cities do you deliver to?",
        a: "PLACEHOLDER: replace with client-confirmed delivery cities / serviceable regions.",
      },
      {
        q: "Who handles installation?",
        a: "PLACEHOLDER: replace with client-confirmed installation model (in-house crew vs partners).",
      },
      {
        q: "How do payments work?",
        a: "PLACEHOLDER payment schedule is shown on each design page (e.g. advance / pre-dispatch / handover). Final terms are confirmed in your quotation.",
      },
    ],
  },
] as const;

/** Per-category inclusions shown on category pages. */
export const CATEGORY_INCLUDED: Record<
  CategorySlug,
  { title: string; items: string[] }
> = {
  "hotel-rooms": {
    title: "What's included",
    items: [
      "Bed, wardrobe, desk and seating as listed in the package",
      "Selected finish option",
      "Factory QC before dispatch",
      "PLACEHOLDER: soft furnishings / mattresses — confirm with client",
    ],
  },
  cabins: {
    title: "What's included",
    items: [
      "Sleeping, storage and lounge pieces listed in the package",
      "Selected finish option",
      "Factory QC before dispatch",
      "PLACEHOLDER: outdoor / deck pieces — confirm with client",
    ],
  },
  hospitals: {
    title: "What's included",
    items: [
      "Clinical furniture listed in the package",
      "Selected finish option suitable for care environments",
      "Factory QC before dispatch",
      "PLACEHOLDER: medical gas / equipment interfaces — confirm with client",
    ],
  },
  schools: {
    title: "What's included",
    items: [
      "Desks, storage and teaching furniture listed in the package",
      "Selected finish option",
      "Factory QC before dispatch",
      "PLACEHOLDER: AV / soft seating add-ons — confirm with client",
    ],
  },
  offices: {
    title: "What's included",
    items: [
      "Workstations, storage and meeting pieces listed in the package",
      "Selected finish option",
      "Factory QC before dispatch",
      "PLACEHOLDER: IT / power modules — confirm with client",
    ],
  },
};

export type ProjectCaseStudy = {
  slug: string;
  title: string;
  location: string;
  categorySlug: CategorySlug;
  scale: string;
  /** PLACEHOLDER days until client confirms */
  daysTaken: string;
  summary: string;
  quote: string;
  items: string[];
  afterImage: string;
  beforeImage?: string;
};

export const PROJECT_CASE_STUDIES: ProjectCaseStudy[] = [
  {
    slug: "noir-suites-jaipur",
    title: "Noir Suites · Jaipur",
    location: "Rajasthan",
    categorySlug: "hotel-rooms",
    scale: "48 keys",
    daysTaken: "PLACEHOLDER: confirm days taken with client",
    summary: "Boutique keys refreshed with a champagne-metal hotel package.",
    quote: "PLACEHOLDER: replace with a client-approved testimonial quote.",
    items: ["King platform beds", "Wardrobe walls", "Lounge seating", "Desks"],
    afterImage: "/images/projects/jaipur-after.jpg",
  },
  {
    slug: "cedar-cabins-lonavala",
    title: "Cedar Cabins · Lonavala",
    location: "Maharashtra",
    categorySlug: "cabins",
    scale: "12 cabins",
    daysTaken: "PLACEHOLDER: confirm days taken with client",
    summary: "Resort cabins with warm timber packages.",
    quote: "PLACEHOLDER: replace with a client-approved testimonial quote.",
    items: ["Beds", "Storage", "Lounge", "Dining"],
    afterImage: "/images/projects/lonavala-after.jpg",
  },
  {
    slug: "care-wing-pune",
    title: "Care Wing · Pune",
    location: "Maharashtra",
    categorySlug: "hospitals",
    scale: "One nursing wing",
    daysTaken: "PLACEHOLDER: confirm days taken with client",
    summary: "Patient rooms designed for hygiene and calm.",
    quote: "PLACEHOLDER: replace with a client-approved testimonial quote.",
    items: ["Patient beds", "Bedside units", "Visitor seating"],
    afterImage: "/images/projects/pune-after.jpg",
  },
  {
    slug: "atelier-hq-bengaluru",
    title: "Atelier HQ · Bengaluru",
    location: "Karnataka",
    categorySlug: "offices",
    scale: "90 seats",
    daysTaken: "PLACEHOLDER: confirm days taken with client",
    summary: "Open-plan floor for a product studio.",
    quote: "PLACEHOLDER: replace with a client-approved testimonial quote.",
    items: ["Workstations", "Meeting tables", "Storage", "Soft seating"],
    afterImage: "/images/projects/bengaluru-after.jpg",
  },
];
