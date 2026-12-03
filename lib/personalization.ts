import type { Category, CategorySlug } from "@/types";

export const INTEREST_STORAGE_KEY = "kitosha:category-interest";
export const UTM_STORAGE_KEY = "kitosha:utm";

export type InterestMap = Partial<Record<CategorySlug, number>>;

const REFERRER_HINTS: Array<{ match: RegExp; slug: CategorySlug }> = [
  { match: /hotel|hospitality|resort|booking/i, slug: "hotel-rooms" },
  { match: /cabin|glamping|cottage|eco.?stay/i, slug: "cabins" },
  { match: /hospital|clinic|healthcare|medical/i, slug: "hospitals" },
  { match: /school|college|university|education|campus/i, slug: "schools" },
  { match: /office|workspace|commercial|cowork|saas/i, slug: "offices" },
];

const UTM_HINTS: Array<{ match: RegExp; slug: CategorySlug }> = [
  { match: /hotel|hospitality/i, slug: "hotel-rooms" },
  { match: /cabin|resort/i, slug: "cabins" },
  { match: /hospital|health|care/i, slug: "hospitals" },
  { match: /school|edu/i, slug: "schools" },
  { match: /office|work|b2b/i, slug: "offices" },
];

export function isCategorySlug(value: string): value is CategorySlug {
  return (
    value === "hotel-rooms" ||
    value === "cabins" ||
    value === "hospitals" ||
    value === "schools" ||
    value === "offices"
  );
}

export function readInterest(): InterestMap {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(INTEREST_STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as InterestMap;
  } catch {
    return {};
  }
}

export function trackCategoryInterest(slug: CategorySlug, weight = 1) {
  if (typeof window === "undefined") return;
  const current = readInterest();
  current[slug] = (current[slug] ?? 0) + weight;
  window.localStorage.setItem(INTEREST_STORAGE_KEY, JSON.stringify(current));
}

export function captureUtmFromSearch(search: string) {
  if (typeof window === "undefined") return;
  const params = new URLSearchParams(search);
  const payload = {
    source: params.get("utm_source") || "",
    medium: params.get("utm_medium") || "",
    campaign: params.get("utm_campaign") || "",
    content: params.get("utm_content") || "",
    term: params.get("utm_term") || "",
  };
  if (Object.values(payload).some(Boolean)) {
    window.localStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(payload));
  }
}

export function readStoredUtm(): Record<string, string> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(UTM_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Record<string, string>) : {};
  } catch {
    return {};
  }
}

function slugFromText(text: string): CategorySlug | null {
  for (const hint of [...UTM_HINTS, ...REFERRER_HINTS]) {
    if (hint.match.test(text)) return hint.slug;
  }
  return null;
}

function topInterest(interest: InterestMap): CategorySlug | null {
  const entries = Object.entries(interest) as Array<[CategorySlug, number]>;
  if (!entries.length) return null;
  entries.sort((a, b) => b[1] - a[1]);
  return entries[0]?.[0] ?? null;
}

/**
 * Resolve the preferred category for a personalised hero.
 * Priority: explicit UTM content/campaign → referrer → prior clicks.
 */
export function resolvePreferredCategory(
  categories: Category[],
  options?: {
    search?: string;
    referrer?: string;
    interest?: InterestMap;
  },
): Category | null {
  if (!categories.length) return null;

  const search = options?.search ?? "";
  const params = new URLSearchParams(search);
  const storedUtm = readStoredUtm();
  const utmBlob = [
    params.get("utm_campaign"),
    params.get("utm_content"),
    params.get("utm_term"),
    params.get("utm_source"),
    storedUtm.campaign,
    storedUtm.content,
    storedUtm.term,
    storedUtm.source,
  ]
    .filter(Boolean)
    .join(" ");

  const fromUtm = slugFromText(utmBlob);
  if (fromUtm) {
    return categories.find((c) => c.slug === fromUtm) ?? null;
  }

  const fromReferrer = slugFromText(options?.referrer || "");
  if (fromReferrer) {
    return categories.find((c) => c.slug === fromReferrer) ?? null;
  }

  const interest = options?.interest ?? readInterest();
  const fromClicks = topInterest(interest);
  if (fromClicks) {
    return categories.find((c) => c.slug === fromClicks) ?? null;
  }

  return null;
}
