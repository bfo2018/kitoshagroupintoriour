import { JOURNEY_STEPS_META } from "@/data/journey";
import type { DeliveryStep } from "@/lib/delivery";
import { cn } from "@/lib/utils";

import { JourneyScene } from "./journey-scenes";

type OrderJourneyProps = {
  title?: string;
  subtitle?: string;
  /** When provided, shows per-step day ranges from the estimate. */
  steps?: DeliveryStep[];
  compact?: boolean;
  className?: string;
};

/**
 * Soft wave road — stays near vertical center so cards can alternate
 * above / below without colliding (viewBox 1200×480).
 */
const ROAD_PATH =
  "M 30 240 C 100 240 130 188 200 188 S 300 292 370 292 S 470 188 540 188 S 640 292 710 292 S 810 188 880 188 S 980 292 1050 292 S 1130 240 1170 240";

type StopLayout = {
  x: number;
  pinY: number;
  lane: "above" | "below";
};

/** Evenly spaced pins on the wave; cards alternate outside the road. */
const STOP_LAYOUT: StopLayout[] = [
  { x: 7.5, pinY: 43, lane: "above" },
  { x: 20, pinY: 57.5, lane: "below" },
  { x: 32.5, pinY: 43, lane: "above" },
  { x: 45, pinY: 57.5, lane: "below" },
  { x: 57.5, pinY: 43, lane: "above" },
  { x: 70, pinY: 57.5, lane: "below" },
  { x: 82.5, pinY: 43, lane: "above" },
  { x: 94, pinY: 52, lane: "below" },
];

/**
 * Order journey as a road map — winding path, animated stops, traveling truck.
 * Includes a dedicated installation stop after delivery.
 */
export function OrderJourney({
  title = "From selection to your doorstep",
  subtitle = "Follow the road from first conversation to furniture installed — clear steps, clear timelines.",
  steps,
  compact = false,
  className,
}: OrderJourneyProps) {
  const rows =
    steps ??
    JOURNEY_STEPS_META.map((s) => ({
      id: s.id,
      title: s.title,
      description: s.description,
      days: undefined as { min: number; max: number } | undefined,
    }));

  return (
    <section
      className={cn(
        "relative overflow-hidden",
        compact ? "py-16 md:py-20" : "py-20 md:py-28",
        className,
      )}
      aria-labelledby="order-journey-heading"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          background:
            "radial-gradient(ellipse 80% 55% at 50% 55%, color-mix(in oklab, var(--accent) 12%, transparent), transparent 72%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="max-w-xl">
          <p className="text-xs uppercase tracking-[0.24em] text-muted">
            Journey
          </p>
          <h2
            id="order-journey-heading"
            className="mt-3 font-display text-3xl tracking-tight text-text md:text-4xl"
          >
            {title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">
            {subtitle}
          </p>
        </div>

        {/* ——— Desktop / tablet: winding road ——— */}
        <div className="relative mt-8 hidden md:mt-10 md:block">
          <div className="relative mx-auto aspect-[1200/480] w-full max-w-6xl">
            <svg
              className="absolute inset-0 h-full w-full"
              viewBox="0 0 1200 480"
              preserveAspectRatio="none"
              aria-hidden
            >
              <defs>
                <linearGradient
                  id="journey-road-fill"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor="var(--border)" />
                  <stop
                    offset="40%"
                    stopColor="var(--accent)"
                    stopOpacity="0.7"
                  />
                  <stop
                    offset="100%"
                    stopColor="var(--price)"
                    stopOpacity="0.55"
                  />
                </linearGradient>
              </defs>

              <path
                d={ROAD_PATH}
                fill="none"
                stroke="var(--text)"
                strokeWidth="36"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.06"
                transform="translate(0 5)"
              />
              <path
                d={ROAD_PATH}
                fill="none"
                stroke="var(--card)"
                strokeWidth="32"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d={ROAD_PATH}
                fill="none"
                stroke="url(#journey-road-fill)"
                strokeWidth="26"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d={ROAD_PATH}
                fill="none"
                stroke="var(--bg)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray="12 16"
                className="journey-road-dash"
                opacity="0.9"
              />

              {/* Start */}
              <g transform="translate(30 240)">
                <circle r="10" fill="var(--accent)" />
                <circle
                  r="17"
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="1.5"
                  opacity="0.35"
                  className="journey-road-pin"
                />
                <path
                  d="M5 -20h14l-2.5 6 2.5 6H5z"
                  fill="var(--accent)"
                />
                <path d="M5 -20v24" stroke="var(--text)" strokeWidth="2" />
              </g>

              {/* Finish */}
              <g transform="translate(1170 240)">
                <circle r="10" fill="var(--price)" />
                <circle
                  r="17"
                  fill="none"
                  stroke="var(--price)"
                  strokeWidth="1.5"
                  opacity="0.35"
                  className="journey-road-pin"
                />
                <path d="M5 -20h14l-2.5 6 2.5 6H5z" fill="var(--price)" />
                <path d="M5 -20v24" stroke="var(--text)" strokeWidth="2" />
              </g>

              {/* Truck on the road */}
              <g>
                <animateMotion
                  dur="16s"
                  repeatCount="indefinite"
                  path={ROAD_PATH}
                  rotate="auto"
                />
                <g transform="translate(-18,-12)">
                  <rect
                    x="0"
                    y="1"
                    width="20"
                    height="13"
                    rx="2.5"
                    fill="var(--accent)"
                  />
                  <path
                    d="M20 3h10l5 8H20z"
                    fill="var(--text)"
                    opacity="0.9"
                  />
                  <rect
                    x="24"
                    y="5"
                    width="5"
                    height="4"
                    rx="0.8"
                    fill="var(--card)"
                    opacity="0.75"
                  />
                  <circle cx="7" cy="15" r="3.2" fill="var(--bg)" />
                  <circle cx="24" cy="15" r="3.2" fill="var(--bg)" />
                  <circle cx="7" cy="15" r="1.3" fill="var(--muted)" />
                  <circle cx="24" cy="15" r="1.3" fill="var(--muted)" />
                </g>
              </g>
            </svg>

            <ol className="absolute inset-0 list-none">
              {rows.map((step, index) => {
                const layout = STOP_LAYOUT[index] ?? STOP_LAYOUT[0];
                const above = layout.lane === "above";

                return (
                  <li
                    key={step.id}
                    className="absolute w-[112px] lg:w-[128px]"
                    style={{
                      left: `${layout.x}%`,
                      top: `${layout.pinY}%`,
                      transform: "translate(-50%, -50%)",
                    }}
                  >
                    <div
                      className={cn(
                        "flex items-center",
                        above ? "flex-col-reverse" : "flex-col",
                      )}
                    >
                      <span
                        aria-hidden
                        className="journey-road-pin relative z-10 h-3.5 w-3.5 shrink-0 rounded-full border-2 border-bg bg-accent shadow-[0_0_0_5px_color-mix(in_oklab,var(--accent)_22%,transparent)]"
                      />
                      <span
                        aria-hidden
                        className="h-5 w-px shrink-0 bg-accent/50 lg:h-6"
                      />
                      <article className="group w-full overflow-hidden rounded-2xl border border-border bg-card/95 shadow-[0_14px_36px_-18px_color-mix(in_oklab,var(--text)_40%,transparent)] backdrop-blur-sm transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-accent">
                        <div className="relative aspect-[5/3] overflow-hidden border-b border-border">
                          <JourneyScene
                            id={step.id}
                            className="h-full w-full"
                          />
                          <span className="absolute left-1.5 top-1.5 rounded-full bg-bg/85 px-1.5 py-0.5 text-[9px] uppercase tracking-[0.14em] text-muted backdrop-blur-sm lg:px-2 lg:text-[10px]">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                        </div>
                        <div className="px-2 py-2 text-center lg:px-2.5 lg:py-2.5">
                          <h3 className="font-display text-[13px] leading-snug text-text lg:text-sm">
                            {step.title}
                          </h3>
                          <p className="mt-0.5 line-clamp-2 text-[10px] leading-relaxed text-muted lg:text-[11px]">
                            {step.description}
                          </p>
                          {"days" in step && step.days && (
                            <p className="mt-1 text-[10px] text-price lg:text-[11px]">
                              {step.days.min}–{step.days.max} working days
                            </p>
                          )}
                        </div>
                      </article>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>

          <p className="mt-1 text-center text-[11px] uppercase tracking-[0.2em] text-muted">
            Selection → factory → doorstep
          </p>
        </div>

        {/* ——— Mobile: vertical road ——— */}
        <ol className="relative mt-10 space-y-0 md:hidden">
          <span
            aria-hidden
            className="absolute bottom-6 left-[19px] top-6 w-[6px] rounded-full bg-card"
          />
          <span
            aria-hidden
            className="journey-road-dash absolute bottom-6 left-[21px] top-6 w-[2px] rounded-full"
            style={{
              backgroundImage:
                "repeating-linear-gradient(to bottom, var(--bg) 0 7px, transparent 7px 15px)",
              backgroundColor:
                "color-mix(in oklab, var(--accent) 55%, transparent)",
            }}
          />

          {rows.map((step, index) => (
            <li key={step.id} className="relative flex gap-4 pb-8 last:pb-2">
              <div className="relative z-10 flex w-10 shrink-0 justify-center pt-8">
                <span className="journey-road-pin flex h-5 w-5 items-center justify-center rounded-full border-2 border-bg bg-accent text-[9px] font-medium text-accent-ink shadow-[0_0_0_4px_color-mix(in_oklab,var(--accent)_22%,transparent)]">
                  {index + 1}
                </span>
              </div>

              <article className="min-w-0 flex-1 overflow-hidden rounded-2xl border border-border bg-card">
                <div className="relative aspect-[8/4] overflow-hidden border-b border-border">
                  <JourneyScene id={step.id} className="h-full w-full" />
                </div>
                <div className="p-3.5">
                  <h3 className="font-display text-base text-text">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    {step.description}
                  </p>
                  {"days" in step && step.days && (
                    <p className="mt-2 text-xs text-price">
                      {step.days.min}–{step.days.max} working days
                    </p>
                  )}
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
