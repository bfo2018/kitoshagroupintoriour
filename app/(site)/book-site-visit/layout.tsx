import type { Metadata } from "next";

import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Book a site visit",
  description: `Schedule a site visit with ${SITE.name}.`,
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
