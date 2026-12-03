"use client";

import Image from "next/image";
import { useMemo, useState } from "react";

import { mockDesigns } from "@/lib/data/mock-data";

export function PinPlacer() {
  const designs = useMemo(() => mockDesigns.slice(0, 12), []);
  const [designId, setDesignId] = useState(designs[0]?._id ?? "");
  const design = designs.find((d) => d._id === designId) ?? designs[0];
  const [imageIndex, setImageIndex] = useState(0);
  const [lastPin, setLastPin] = useState<{ x: number; y: number } | null>(null);

  const slides = design
    ? [
        design.heroImage,
        ...design.gallery.filter((g) => g.url !== design.heroImage.url),
      ].filter((s) => s.url)
    : [];
  const active = slides[imageIndex] ?? design?.heroImage;

  function onClick(event: React.MouseEvent<HTMLButtonElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const x =
      Math.round(((event.clientX - rect.left) / rect.width) * 1000) / 10;
    const y =
      Math.round(((event.clientY - rect.top) / rect.height) * 1000) / 10;
    setLastPin({ x, y });
  }

  const snippet = lastPin
    ? JSON.stringify(
        { pin: { imageIndex, x: lastPin.x, y: lastPin.y } },
        null,
        2,
      )
    : null;

  return (
    <main className="min-h-dvh bg-bg px-4 py-10 text-text md:px-8">
      <div className="mx-auto max-w-5xl">
        <p className="text-xs uppercase tracking-[0.2em] text-muted">
          Development
        </p>
        <h1 className="mt-2 font-display text-4xl tracking-tight">
          Pin placer
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-muted">
          Click the image to capture x/y percentages for furniture pins.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <label className="text-sm text-muted">
            Design{" "}
            <select
              className="ml-2 rounded-lg border border-border bg-card px-3 py-2 text-text"
              value={designId}
              onChange={(e) => {
                setDesignId(e.target.value);
                setImageIndex(0);
                setLastPin(null);
              }}
            >
              {designs.map((d) => (
                <option key={d._id} value={d._id}>
                  {d.title}
                </option>
              ))}
            </select>
          </label>
          <label className="text-sm text-muted">
            Image{" "}
            <select
              className="ml-2 rounded-lg border border-border bg-card px-3 py-2 text-text"
              value={imageIndex}
              onChange={(e) => {
                setImageIndex(Number(e.target.value));
                setLastPin(null);
              }}
            >
              {slides.map((_, i) => (
                <option key={i} value={i}>
                  {i === 0 ? "Hero" : `Gallery ${i}`}
                </option>
              ))}
            </select>
          </label>
        </div>

        <button
          type="button"
          onClick={onClick}
          className="img-frame relative mt-6 aspect-[16/10] w-full cursor-crosshair"
        >
          {active?.url && (
            <Image
              src={active.url}
              alt=""
              fill
              sizes="1000px"
              className="object-cover"
            />
          )}
          {lastPin && (
            <span
              className="absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent ring-2 ring-accent-ink"
              style={{ left: `${lastPin.x}%`, top: `${lastPin.y}%` }}
            />
          )}
        </button>

        {snippet && (
          <div className="mt-6 rounded-xl border border-border bg-card p-4">
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs uppercase tracking-[0.14em] text-muted">
                Copyable pin JSON · {lastPin?.x}%, {lastPin?.y}%
              </p>
              <button
                type="button"
                className="rounded-full bg-accent px-3 py-1.5 text-xs font-medium text-accent-ink"
                onClick={() => navigator.clipboard.writeText(snippet)}
              >
                Copy
              </button>
            </div>
            <pre className="mt-3 overflow-x-auto text-sm text-text">{snippet}</pre>
          </div>
        )}
      </div>
    </main>
  );
}
