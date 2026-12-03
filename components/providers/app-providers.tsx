"use client";

import type { ReactNode } from "react";

import { CustomCursor } from "@/components/effects/custom-cursor";
import { FilmGrain } from "@/components/effects/film-grain";
import { PageTransition } from "@/components/effects/page-transition";
import { LenisProvider } from "@/components/providers/lenis-provider";

type AppProvidersProps = {
  children: ReactNode;
};

/** Client-side shell: smooth scroll, cursor, grain, page transitions. */
export function AppProviders({ children }: AppProvidersProps) {
  return (
    <LenisProvider>
      <CustomCursor />
      <FilmGrain />
      <PageTransition>{children}</PageTransition>
    </LenisProvider>
  );
}
