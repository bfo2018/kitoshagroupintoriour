import { notFound } from "next/navigation";

import { PinPlacer } from "@/components/dev/pin-placer";

export const dynamic = "force-dynamic";

/** Dev-only pin helper — 404 in production. */
export default function DevPinsPage() {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }
  return <PinPlacer />;
}
