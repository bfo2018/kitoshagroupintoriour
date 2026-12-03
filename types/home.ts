import type { CategorySlug } from "@/types";

export type HowItWorksStep = {
  id: string;
  number: string;
  title: string;
  description: string;
};

export type FeaturedProject = {
  id: string;
  title: string;
  location: string;
  categorySlug: CategorySlug;
  summary: string;
  beforeLabel: string;
  afterLabel: string;
  /** CSS atmosphere tokens used until real imagery is in Sanity. */
  beforeTone: string;
  afterTone: string;
  /** Real before photo — slider only when both before and after exist. */
  beforeImage?: string;
  /** Optional furnished photo for the "after" side. */
  afterImage?: string;
  span: "large" | "medium" | "tall";
};

/** Raw Sanity project projection before defaults are applied. */
export type SanityProjectDoc = Omit<
  FeaturedProject,
  "categorySlug" | "beforeLabel" | "afterLabel" | "beforeTone" | "afterTone" | "span"
> & {
  categorySlug?: CategorySlug | null;
  beforeLabel?: string | null;
  afterLabel?: string | null;
  beforeTone?: string | null;
  afterTone?: string | null;
  span?: FeaturedProject["span"] | null;
};

export type StatCounter = {
  id: string;
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
};

export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
};

export type ClientLogo = {
  id: string;
  name: string;
};
