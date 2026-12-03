/** Lightweight placeholder while the R3F bundle hydrates. */
export function HeroSkeleton() {
  return (
    <div
      aria-hidden
      className="absolute inset-0 bg-[#0B0B0C]"
      style={{
        background:
          "radial-gradient(ellipse 70% 55% at 65% 40%, rgba(200,169,106,0.16), transparent 60%), #0B0B0C",
      }}
    >
      <div className="absolute inset-0 animate-pulse bg-gradient-to-t from-background via-transparent to-transparent" />
    </div>
  );
}
