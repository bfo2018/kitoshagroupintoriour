import {
  CATEGORY_JOURNEY,
  type CityTier,
  type LeadTimeGroup,
} from "@/data/journey";
import type { CategorySlug, FurnitureItem } from "@/types";

export type DeliveryItemInput = {
  id: string;
  name: string;
  quantity: number;
  leadTimeDays?: { min: number; max: number };
  leadTimeGroup?: LeadTimeGroup;
};

export type DeliveryStep = {
  id: string;
  title: string;
  description: string;
  days: { min: number; max: number };
};

export type DeliveryEstimate = {
  productionDays: { min: number; max: number };
  totalDays: { min: number; max: number };
  earliestDate: Date;
  latestDate: Date;
  earliestLabel: string;
  latestLabel: string;
  slowestItem: { id: string; name: string; days: { min: number; max: number } } | null;
  steps: DeliveryStep[];
  cityTier: CityTier;
  note: string;
};

const NOTE =
  "Timelines are estimates and are confirmed in your quotation.";

/** Skip Sundays when advancing working days. */
export function addWorkingDays(start: Date, workingDays: number): Date {
  const result = new Date(start);
  let remaining = Math.max(0, Math.round(workingDays));
  while (remaining > 0) {
    result.setDate(result.getDate() + 1);
    if (result.getDay() !== 0) remaining -= 1;
  }
  return result;
}

export function formatDateEnIN(date: Date): string {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

function itemLead(item: DeliveryItemInput): { min: number; max: number } {
  if (item.leadTimeDays) return item.leadTimeDays;
  return { min: 14, max: 28 };
}

export function estimateDelivery(
  selectedItems: DeliveryItemInput[],
  category: CategorySlug,
  cityTier: CityTier,
  startDate: Date = new Date(),
): DeliveryEstimate {
  const config = CATEGORY_JOURNEY[category];
  const included = selectedItems.filter((i) => i.quantity > 0);

  let productionDays = { min: 0, max: 0 };
  let slowestItem: DeliveryEstimate["slowestItem"] = null;

  for (const item of included) {
    const lead = itemLead(item);
    if (!slowestItem || lead.max > slowestItem.days.max) {
      slowestItem = { id: item.id, name: item.name, days: lead };
    }
    productionDays = {
      min: Math.max(productionDays.min, lead.min),
      max: Math.max(productionDays.max, lead.max),
    };
  }

  if (included.length === 0) {
    productionDays = { min: 14, max: 21 };
  }

  const units = included.reduce((sum, i) => sum + i.quantity, 0);
  const installDays = {
    min: Math.max(1, Math.ceil(units * config.installDaysPerUnit * 0.85)),
    max: Math.max(1, Math.ceil(units * config.installDaysPerUnit)),
  };
  const transit = config.transitDays[cityTier];
  const qc = config.qualityCheckDays;

  // Choose / finalise / advance are commercial steps (not factory calendar)
  const choose = { min: 1, max: 3 };
  const finalise = { min: 2, max: 5 };
  const advance = { min: 1, max: 2 };

  const steps: DeliveryStep[] = [
    {
      id: "choose",
      title: "Choose design",
      description: "Pick a package that fits your space and budget.",
      days: choose,
    },
    {
      id: "finalise",
      title: "Finalise & quote",
      description: "Lock finishes, quantities and receive a GST-ready quote.",
      days: finalise,
    },
    {
      id: "advance",
      title: "Advance payment",
      description: "Confirm the order with the scheduled advance.",
      days: advance,
    },
    {
      id: "production",
      title: "Factory production",
      description: "Casegoods, upholstery and modular pieces are built.",
      days: productionDays,
    },
    {
      id: "qc",
      title: "Quality check",
      description: "Factory QC against the approved checklist.",
      days: qc,
    },
    {
      id: "dispatch",
      title: "Dispatch",
      description: "Packed and handed to the transit partner.",
      days: { min: 1, max: 1 },
    },
    {
      id: "delivery",
      title: "Delivery",
      description: "Furniture arrives at your site, ready for install.",
      days: transit,
    },
    {
      id: "install",
      title: "Installation",
      description: "On-site installation, finishing and handover.",
      days: installDays,
    },
  ];

  // Calendar estimate after advance: production + QC + transit + install
  const afterAdvanceMin =
    productionDays.min + qc.min + 1 + transit.min + installDays.min;
  const afterAdvanceMax =
    productionDays.max + qc.max + 1 + transit.max + installDays.max;

  const totalDays = {
    min: choose.min + finalise.min + advance.min + afterAdvanceMin,
    max: choose.max + finalise.max + advance.max + afterAdvanceMax,
  };

  const earliestDate = addWorkingDays(startDate, afterAdvanceMin);
  const latestDate = addWorkingDays(startDate, afterAdvanceMax);

  return {
    productionDays,
    totalDays,
    earliestDate,
    latestDate,
    earliestLabel: formatDateEnIN(earliestDate),
    latestLabel: formatDateEnIN(latestDate),
    slowestItem,
    steps,
    cityTier,
    note: NOTE,
  };
}

export function furnitureToDeliveryItems(
  furniture: FurnitureItem[],
  selection: Array<{ id: string; included: boolean; quantity: number }>,
): DeliveryItemInput[] {
  const byId = new Map(selection.map((s) => [s.id, s]));
  const out: DeliveryItemInput[] = [];
  for (const item of furniture) {
    const sel = byId.get(item.id);
    if (!sel?.included) continue;
    out.push({
      id: item.id,
      name: item.name,
      quantity: sel.quantity,
      leadTimeDays: item.leadTimeDays,
    });
  }
  return out;
}
