"use client";

import dynamic from "next/dynamic";

import { Button } from "@/components/ui/button";
import type { Design, FinishOption } from "@/types";

const QuotePdfButtonInner = dynamic(
  () =>
    import("@/components/design/quote-pdf").then((mod) => mod.QuotePdfButton),
  {
    ssr: false,
    loading: () => (
      <Button type="button" variant="secondary" className="w-full" disabled>
        Get Quote PDF
      </Button>
    ),
  },
);

type Props = {
  design: Design;
  finish: FinishOption;
};

/** Lazy wrapper so react-pdf stays out of the initial design-page chunk. */
export function QuotePdfButtonLazy(props: Props) {
  return <QuotePdfButtonInner {...props} />;
}
