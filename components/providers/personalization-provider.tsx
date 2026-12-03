"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import {
  captureUtmFromSearch,
  readInterest,
  resolvePreferredCategory,
  trackCategoryInterest,
} from "@/lib/personalization";
import type { Category, CategorySlug } from "@/types";

type PersonalizationContextValue = {
  preferredCategory: Category | null;
  trackInterest: (slug: CategorySlug, weight?: number) => void;
};

const PersonalizationContext =
  createContext<PersonalizationContextValue | null>(null);

export function usePersonalization() {
  const ctx = useContext(PersonalizationContext);
  if (!ctx) {
    return {
      preferredCategory: null,
      trackInterest: () => undefined,
    } satisfies PersonalizationContextValue;
  }
  return ctx;
}

type PersonalizationProviderProps = {
  categories: Category[];
  children: ReactNode;
};

export function PersonalizationProvider({
  categories,
  children,
}: PersonalizationProviderProps) {
  const [preferredCategory, setPreferredCategory] = useState<Category | null>(
    null,
  );
  const [interestVersion, setInterestVersion] = useState(0);

  useEffect(() => {
    captureUtmFromSearch(window.location.search);
    const interest = readInterest();
    setPreferredCategory(
      resolvePreferredCategory(categories, {
        search: window.location.search,
        referrer: document.referrer,
        interest,
      }),
    );
  }, [categories, interestVersion]);

  const value = useMemo<PersonalizationContextValue>(
    () => ({
      preferredCategory,
      trackInterest: (slug, weight = 1) => {
        trackCategoryInterest(slug, weight);
        setInterestVersion((v) => v + 1);
      },
    }),
    [preferredCategory],
  );

  return (
    <PersonalizationContext.Provider value={value}>
      {children}
    </PersonalizationContext.Provider>
  );
}
