"use client";

import type { ReactNode } from "react";

import { FilmGrain } from "@/components/effects/film-grain";

type AppProvidersProps = {
  children: ReactNode;
};

/** Lightweight site shell — no Lenis / Framer / global 3D. */
export function AppProviders({ children }: AppProvidersProps) {
  return (
    <>
      <FilmGrain />
      {children}
    </>
  );
}
