/**
 * Indian currency helpers.
 * Prices are stored ex-GST; GST (18%) is shown as a breakdown.
 */

const GST_RATE = 0.18;

/** Format a number in Indian grouping, e.g. 1250000 → "12,50,000". */
export function formatIndianNumber(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

/** Format INR with symbol, e.g. ₹12,50,000. */
export function formatINR(amount: number): string {
  return `₹${formatIndianNumber(amount)}`;
}

export type PriceBreakdown = {
  exGst: number;
  gst: number;
  total: number;
  gstRate: number;
  formatted: {
    exGst: string;
    gst: string;
    total: string;
  };
};

/** Build an ex-GST + GST + total breakdown for display. */
export function getPriceBreakdown(exGstAmount: number): PriceBreakdown {
  const gst = Math.round(exGstAmount * GST_RATE);
  const total = exGstAmount + gst;

  return {
    exGst: exGstAmount,
    gst,
    total,
    gstRate: GST_RATE,
    formatted: {
      exGst: formatINR(exGstAmount),
      gst: formatINR(gst),
      total: formatINR(total),
    },
  };
}
