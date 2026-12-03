import { NextResponse } from "next/server";

import { estimateDelivery, furnitureToDeliveryItems } from "@/lib/delivery";
import { getDesignBySlug } from "@/lib/data";
import { getPriceBreakdown } from "@/lib/format";
import {
  createDefaultSelection,
  getSelectionSubtotalExGst,
} from "@/lib/pricing";
import type { CityTier } from "@/data/journey";
import { CATEGORY_JOURNEY } from "@/data/journey";

export const runtime = "nodejs";

/**
 * CSV BOQ download (exceljs deferred until dependency approved).
 * Server-only — never imported from client components.
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const categorySlug = searchParams.get("category") ?? "";
  const designSlug = searchParams.get("design") ?? "";
  const finishId = searchParams.get("finish") ?? "";
  const cityTier = (searchParams.get("tier") as CityTier) || "metro";

  const design = await getDesignBySlug(designSlug, categorySlug);
  if (!design) {
    return NextResponse.json({ error: "Design not found" }, { status: 404 });
  }

  const finish =
    design.finishes.find((f) => f.id === finishId) ?? design.finishes[0];
  const selection = createDefaultSelection(design.furniture);
  const subtotal = getSelectionSubtotalExGst(
    design.furniture,
    selection,
    finish,
  );
  const breakdown = getPriceBreakdown(subtotal);
  const delivery = estimateDelivery(
    furnitureToDeliveryItems(design.furniture, selection),
    design.categorySlug,
    cityTier,
  );
  const payment = CATEGORY_JOURNEY[design.categorySlug].paymentTerms;

  const rows: string[][] = [
    ["Kitosha Interiors — Bill of Quantities"],
    ["Design", design.title],
    ["Finish", finish.name],
    ["City tier", cityTier],
    ["Valid for", "15 days"],
    [],
    ["Item", "Material", "Qty", "Unit (ex-GST)", "Line (ex-GST)"],
  ];

  for (const item of design.furniture) {
    const sel = selection.find((s) => s.id === item.id)!;
    if (!sel.included) continue;
    rows.push([
      item.name,
      item.material,
      String(sel.quantity),
      String(item.unitPriceExGst),
      String(item.unitPriceExGst * sel.quantity),
    ]);
  }

  rows.push(
    [],
    ["Subtotal ex-GST", breakdown.formatted.exGst],
    ["GST 18%", breakdown.formatted.gst],
    ["Total", breakdown.formatted.total],
    [],
    [
      "Delivery after advance (working days)",
      `${delivery.productionDays.min + 4}-${delivery.productionDays.max + 12}`,
    ],
    ["Earliest", delivery.earliestLabel],
    ["Latest", delivery.latestLabel],
    [],
    ["Payment terms (PLACEHOLDER)"],
    ...payment.map((p) => [p.label, `${p.percent}%`, p.when]),
    [],
    [delivery.note],
  );

  const csv = rows
    .map((r) =>
      r.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","),
    )
    .join("\n");

  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="kitosha-boq-${design.slug}.csv"`,
    },
  });
}
