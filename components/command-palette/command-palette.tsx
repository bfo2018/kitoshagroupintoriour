"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

import type { CatalogueEntry } from "@/lib/ai/catalogue-context";
import { FOOTER_LINKS } from "@/lib/constants";

type Hit = {
  href: string;
  label: string;
  group: string;
};

type CommandPaletteProps = {
  initiallyOpen?: boolean;
};

export default function CommandPalette({
  initiallyOpen = false,
}: CommandPaletteProps) {
  const [open, setOpen] = useState(initiallyOpen);
  const [query, setQuery] = useState("");
  const [catalogue, setCatalogue] = useState<CatalogueEntry[]>([]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((value) => !value);
      }
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!open || catalogue.length) return;
    void fetch("/api/catalogue")
      .then((res) => res.json())
      .then((data: { designs?: CatalogueEntry[] }) => {
        setCatalogue(data.designs ?? []);
      })
      .catch(() => undefined);
  }, [open, catalogue.length]);

  const hits = useMemo(() => {
    const q = query.trim().toLowerCase();
    const base: Hit[] = [
      ...FOOTER_LINKS.explore.map((link) => ({
        href: link.href,
        label: link.label,
        group: "Categories",
      })),
      ...catalogue.map((design) => ({
        href: design.path,
        label: `${design.title} · ${design.basePriceFormatted}`,
        group: "Designs",
      })),
      {
        href: "/#start-project",
        label: "Get a Quote / Talk to Team",
        group: "Actions",
      },
    ];
    if (!q) return base.slice(0, 12);
    return base
      .filter((hit) => hit.label.toLowerCase().includes(q))
      .slice(0, 12);
  }, [catalogue, query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-start justify-center bg-bg/70 px-4 pt-[15vh] backdrop-blur-sm"
      role="dialog"
      aria-label="Command palette"
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-border bg-card shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <input
          autoFocus
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search categories, designs, actions…"
          className="w-full border-b border-border bg-transparent px-4 py-3 text-sm text-text outline-none placeholder:text-muted"
        />
        <ul className="max-h-80 overflow-y-auto py-2">
          {hits.length === 0 && (
            <li className="px-4 py-3 text-sm text-muted">No matches</li>
          )}
          {hits.map((hit) => (
            <li key={`${hit.group}-${hit.href}-${hit.label}`}>
              <Link
                href={hit.href}
                className="flex items-center justify-between px-4 py-2.5 text-sm text-text hover:bg-card"
                onClick={() => setOpen(false)}
              >
                <span>{hit.label}</span>
                <span className="text-[10px] uppercase tracking-[0.14em] text-muted">
                  {hit.group}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="border-t border-border px-4 py-2 text-[10px] text-muted">
          Esc to close · Enter via click
        </p>
      </div>
    </div>
  );
}
