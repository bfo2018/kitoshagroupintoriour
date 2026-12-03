"use client";

import {
  Document,
  Page,
  StyleSheet,
  Text,
  View,
  pdf,
} from "@react-pdf/renderer";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { SITE } from "@/lib/constants";
import { formatINR, getPriceBreakdown } from "@/lib/format";
import { getLivePackagePrice } from "@/lib/pricing";
import { THEMES } from "@/lib/themes";
import type { Design, FinishOption } from "@/types";

const ivory = THEMES.ivory;

const styles = StyleSheet.create({
  page: {
    padding: 40,
    fontSize: 11,
    fontFamily: "Helvetica",
    color: ivory.text,
  },
  brand: { fontSize: 18, marginBottom: 4, color: ivory.price },
  title: { fontSize: 16, marginTop: 16, marginBottom: 6 },
  muted: { color: ivory.muted, marginBottom: 2 },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 4,
    borderBottomWidth: 1,
    borderBottomColor: ivory.border,
  },
  total: { marginTop: 16, fontSize: 13 },
});

function QuoteDocument({
  design,
  finish,
}: {
  design: Design;
  finish: FinishOption;
}) {
  const exGst = getLivePackagePrice(design, finish);
  const breakdown = getPriceBreakdown(exGst);

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <Text style={styles.brand}>{SITE.name}</Text>
        <Text style={styles.muted}>Quotation · Prices ex-GST</Text>
        <Text style={styles.title}>{design.title}</Text>
        <Text style={styles.muted}>
          Category: {design.categorySlug} · Style: {design.styleTag}
        </Text>
        <Text style={styles.muted}>Finish: {finish.name}</Text>
        <Text style={styles.muted}>Delivery: {design.deliveryTimeline}</Text>

        <Text style={[styles.title, { marginTop: 24 }]}>Furniture</Text>
        {design.furniture.map((item) => (
          <View key={item.id} style={styles.row}>
            <Text>
              {item.name} × {item.quantity}
            </Text>
            <Text>{formatINR(item.unitPriceExGst * item.quantity)}</Text>
          </View>
        ))}

        <Text style={styles.total}>
          Package ({finish.name}): {breakdown.formatted.exGst} ex-GST
        </Text>
        <Text style={styles.muted}>
          GST @ 18%: {breakdown.formatted.gst}
        </Text>
        <Text style={styles.total}>
          Total incl. GST: {breakdown.formatted.total}
        </Text>
        <Text style={[styles.muted, { marginTop: 24 }]}>
          This is an indicative quotation. Final commercial terms will be
          confirmed by the Kitosha sales team.
        </Text>
      </Page>
    </Document>
  );
}

type QuotePdfButtonProps = {
  design: Design;
  finish: FinishOption;
  /** When true, start generating as soon as the lazy chunk mounts. */
  autoGenerate?: boolean;
};

export function QuotePdfButton({
  design,
  finish,
  autoGenerate = false,
}: QuotePdfButtonProps) {
  const [busy, setBusy] = useState(false);

  const download = async () => {
    setBusy(true);
    try {
      const blob = await pdf(
        <QuoteDocument design={design} finish={finish} />,
      ).toBlob();
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = `kitosha-${design.slug}-quote.pdf`;
      anchor.click();
      URL.revokeObjectURL(url);
    } finally {
      setBusy(false);
    }
  };

  useEffect(() => {
    if (!autoGenerate) return;
    void download();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- one-shot on mount
  }, [autoGenerate]);

  return (
    <Button
      type="button"
      variant="secondary"
      className="w-full"
      onClick={download}
      disabled={busy}
      data-cursor="magnetic"
    >
      {busy ? "Preparing PDF…" : "Get Quote PDF"}
    </Button>
  );
}
