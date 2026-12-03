"use client";

import dynamic from "next/dynamic";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import type { Design, FinishOption } from "@/types";

const QuotePdfButtonInner = dynamic(
  () =>
    import("@/components/design/quote-pdf").then((mod) => mod.QuotePdfButton),
  { ssr: false },
);

type Props = {
  design: Design;
  finish: FinishOption;
};

/** Load @react-pdf only after the user asks for a PDF. */
export function QuotePdfButtonLazy(props: Props) {
  const [load, setLoad] = useState(false);

  if (!load) {
    return (
      <Button
        type="button"
        variant="secondary"
        className="w-full"
        onClick={() => setLoad(true)}
      >
        Get Quote PDF
      </Button>
    );
  }

  return <QuotePdfButtonInner {...props} autoGenerate />;
}
