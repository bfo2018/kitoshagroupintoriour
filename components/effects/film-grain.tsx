/**
 * Subtle film-grain overlay for the dark luxury aesthetic.
 * Pure CSS — no canvas cost. Pointer-events none so it never blocks UI.
 */
export function FilmGrain() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[60] opacity-[0.045] mix-blend-overlay"
    >
      <div className="film-grain absolute inset-0" />
    </div>
  );
}
