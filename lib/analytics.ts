/** Lightweight GA4 event helpers — no-ops until gtag is present. */

export type AnalyticsEvent =
  | "view_design"
  | "pin_click"
  | "item_toggle"
  | "qty_change"
  | "tier_change"
  | "quote_open"
  | "quote_submit"
  | "boq_download"
  | "pdf_download"
  | "site_visit_submit";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent(
  event: AnalyticsEvent,
  params?: Record<string, string | number | boolean | undefined>,
) {
  if (typeof window === "undefined") return;
  window.gtag?.("event", event, params);
}
