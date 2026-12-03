import type { Category } from "@/types";

type CategoryHeroProps = {
  category: Category;
};

export function CategoryHero({ category }: CategoryHeroProps) {
  return (
    <section className="relative -mt-16 overflow-hidden md:-mt-20">
      <div
        aria-hidden
        className="absolute inset-0"
        style={{ background: category.atmosphere }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/30" />

      <div className="relative mx-auto flex min-h-[48vh] max-w-7xl flex-col justify-end px-5 pb-12 pt-28 md:min-h-[56vh] md:px-8 md:pb-16 md:pt-36">
        <p className="text-xs uppercase tracking-[0.28em] text-accent">
          Category · {category.designCount} designs
        </p>
        <h1 className="mt-3 max-w-3xl font-display text-[clamp(2.75rem,8vw,5.5rem)] leading-[0.95] tracking-tight text-foreground">
          {category.title}
        </h1>
        <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted md:text-base">
          {category.description}
        </p>
      </div>
    </section>
  );
}
