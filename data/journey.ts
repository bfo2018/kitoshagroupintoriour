import type { CategorySlug } from "@/types";

/**
 * PLACEHOLDER: replace with client-confirmed values.
 * Lead times, payment terms, warranty and support copy — do not invent claims.
 */

export type LeadTimeGroup =
  | "casegoods"
  | "upholstery"
  | "modular"
  | "boughtOut";

export type CityTier = "metro" | "tier2" | "other";

export type PaymentTerm = {
  label: string;
  percent: number;
  when: string;
};

export type CategoryJourneyConfig = {
  qualityCheckDays: { min: number; max: number };
  installDaysPerUnit: number;
  transitDays: Record<CityTier, { min: number; max: number }>;
  /** PLACEHOLDER: replace with client-confirmed payment schedule */
  paymentTerms: PaymentTerm[];
  /** PLACEHOLDER: replace with client-confirmed warranty text */
  warrantyText: string;
  /** PLACEHOLDER: replace with client-confirmed support text */
  supportText: string;
};

/** Default lead-time group → typical factory days (PLACEHOLDER). */
export const LEAD_TIME_GROUP_DEFAULTS: Record<
  LeadTimeGroup,
  { min: number; max: number }
> = {
  casegoods: { min: 18, max: 28 },
  upholstery: { min: 21, max: 32 },
  modular: { min: 14, max: 24 },
  boughtOut: { min: 7, max: 14 },
};

const DEFAULT_PAYMENT: PaymentTerm[] = [
  {
    label: "Advance",
    percent: 50,
    when: "On order confirmation",
  },
  {
    label: "Pre-dispatch",
    percent: 40,
    when: "Before dispatch",
  },
  {
    label: "Handover",
    percent: 10,
    when: "After installation",
  },
];

function journey(
  overrides: Partial<CategoryJourneyConfig> = {},
): CategoryJourneyConfig {
  return {
    qualityCheckDays: { min: 2, max: 4 },
    installDaysPerUnit: 0.15,
    transitDays: {
      metro: { min: 2, max: 4 },
      tier2: { min: 4, max: 7 },
      other: { min: 6, max: 10 },
    },
    paymentTerms: DEFAULT_PAYMENT,
    warrantyText:
      "PLACEHOLDER: replace with client-confirmed warranty coverage.",
    supportText:
      "PLACEHOLDER: replace with client-confirmed after-sales support process.",
    ...overrides,
  };
}

export const CATEGORY_JOURNEY: Record<CategorySlug, CategoryJourneyConfig> = {
  "hotel-rooms": journey({
    installDaysPerUnit: 0.2,
    qualityCheckDays: { min: 3, max: 5 },
  }),
  cabins: journey({
    installDaysPerUnit: 0.35,
    transitDays: {
      metro: { min: 3, max: 5 },
      tier2: { min: 5, max: 8 },
      other: { min: 7, max: 12 },
    },
  }),
  hospitals: journey({
    qualityCheckDays: { min: 3, max: 5 },
    installDaysPerUnit: 0.25,
  }),
  schools: journey({
    installDaysPerUnit: 0.12,
  }),
  offices: journey({
    installDaysPerUnit: 0.1,
    qualityCheckDays: { min: 2, max: 3 },
  }),
};

export const JOURNEY_STEPS_META = [
  {
    id: "choose",
    title: "Choose design",
    description: "Pick a package that fits your space and budget.",
  },
  {
    id: "finalise",
    title: "Finalise & quote",
    description: "Lock finishes, quantities and receive a GST-ready quote.",
  },
  {
    id: "advance",
    title: "Advance payment",
    description: "Confirm the order with the scheduled advance.",
  },
  {
    id: "production",
    title: "Factory production",
    description: "Casegoods, upholstery and modular pieces are built.",
  },
  {
    id: "qc",
    title: "Quality check",
    description: "Factory QC against the approved checklist.",
  },
  {
    id: "dispatch",
    title: "Dispatch",
    description: "Packed and handed to the transit partner.",
  },
  {
    id: "delivery",
    title: "Delivery",
    description: "Furniture arrives at your site, ready for install.",
  },
  {
    id: "install",
    title: "Installation",
    description: "On-site installation, finishing and handover.",
  },
] as const;
