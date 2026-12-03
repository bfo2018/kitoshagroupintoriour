"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { ThemeToggle } from "@/components/theme/theme-toggle";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { NAV_LINKS, SITE } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  /** Semi-opaque bar + blur so logo/links stay AA-readable over hero photos. */
  const solid = scrolled || open;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 text-text transition-[background,backdrop-filter,border-color,box-shadow] duration-200",
        solid
          ? "border-b border-border bg-bg/90 shadow-sm backdrop-blur-xl"
          : "border-b border-border/60 bg-bg/75 backdrop-blur-md",
      )}
    >
      <nav
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:h-20 md:px-8"
        aria-label="Primary"
      >
        <Link
          href="/"
          prefetch={false}
          className="group relative z-10 font-display text-xl tracking-tight md:text-2xl"
        >
          <span className="text-text">Kitosha</span>
          <span className="ml-1.5 text-muted transition-colors group-hover:text-text">
            Interiors
          </span>
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => {
            const active =
              pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  prefetch={link.href.startsWith("/#") ? false : undefined}
                  className={cn(
                    "relative text-sm tracking-wide transition-colors duration-150",
                    active ? "text-text" : "text-muted hover:text-text",
                  )}
                >
                  {link.label}
                  {active && (
                    <span className="absolute -bottom-1 left-0 h-px w-full bg-accent" />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />
          <MagneticButton
            href="/#start-project"
            className="text-xs uppercase tracking-[0.14em]"
          >
            Enquire
          </MagneticButton>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            className="relative z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-text transition-colors duration-150 hover:border-accent"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {open && (
        <div
          id="mobile-nav"
          className="border-t border-border bg-bg px-5 pb-8 pt-4 text-text md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  prefetch={link.href.startsWith("/#") ? false : undefined}
                  className="block rounded-lg px-3 py-3 font-display text-2xl text-text"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-6 px-3">
            <MagneticButton
              href="/#start-project"
              className="w-full justify-center"
            >
              Send enquiry
            </MagneticButton>
            <p className="mt-4 text-xs text-muted">{SITE.tagline}</p>
          </div>
        </div>
      )}
    </header>
  );
}
