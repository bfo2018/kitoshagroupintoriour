"use client";

import { Leaf, Waves } from "lucide-react";
import { useEffect, useState } from "react";

import {
  DEFAULT_THEME,
  isThemeId,
  THEME_STORAGE_KEY,
  type ThemeId,
} from "@/lib/themes";
import { cn } from "@/lib/utils";

function readTheme(): ThemeId {
  if (typeof document === "undefined") return DEFAULT_THEME;
  const attr = document.documentElement.getAttribute("data-theme");
  if (isThemeId(attr)) return attr;
  return DEFAULT_THEME;
}

/** Sole client theming control — toggles ivory ↔ teal and persists to localStorage. */
export function ThemeToggle({ className }: { className?: string }) {
  const [theme, setTheme] = useState<ThemeId>(DEFAULT_THEME);

  useEffect(() => {
    setTheme(readTheme());
  }, []);

  function toggle() {
    const next: ThemeId = theme === "ivory" ? "teal" : "ivory";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      /* ignore */
    }
  }

  const isIvory = theme === "ivory";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch theme"
      title={isIvory ? "Switch to Teal" : "Switch to Ivory"}
      className={cn(
        "inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-text transition-colors hover:border-accent hover:bg-raised",
        className,
      )}
    >
      {isIvory ? <Leaf size={18} aria-hidden /> : <Waves size={18} aria-hidden />}
    </button>
  );
}
