"use client";

import Link from "next/link";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type MagneticButtonProps = {
  children: ReactNode;
  href?: string;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
};

/** Accent CTA button. */
export function MagneticButton({
  children,
  href,
  className,
  onClick,
  type = "button",
}: MagneticButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center rounded-full bg-accent px-7 py-3 text-sm font-medium text-accent-ink transition-colors hover:bg-accent/90",
    className,
  );

  if (href) {
    return (
      <Link
        href={href}
        prefetch={href.startsWith("/#") ? false : undefined}
        className={classes}
        onClick={onClick}
      >
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
