"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import Link from "next/link";
import {
  type MouseEvent,
  type ReactNode,
  useCallback,
  useRef,
} from "react";

import { cn } from "@/lib/utils";

type MagneticButtonProps = {
  children: ReactNode;
  href?: string;
  className?: string;
  strength?: number;
  onClick?: () => void;
  type?: "button" | "submit";
};

/**
 * Soft magnetic pull toward the cursor.
 * Disabled when prefers-reduced-motion is set.
 */
export function MagneticButton({
  children,
  href,
  className,
  strength = 0.35,
  onClick,
  type = "button",
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 280, damping: 22, mass: 0.6 });
  const springY = useSpring(y, { stiffness: 280, damping: 22, mass: 0.6 });

  const reset = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  const onMove = useCallback(
    (event: MouseEvent<HTMLDivElement>) => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }
      const node = ref.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const offsetX = event.clientX - (rect.left + rect.width / 2);
      const offsetY = event.clientY - (rect.top + rect.height / 2);
      x.set(offsetX * strength);
      y.set(offsetY * strength);
    },
    [strength, x, y],
  );

  const classes = cn(
    "inline-flex items-center justify-center rounded-full bg-accent px-7 py-3 text-sm font-medium text-background transition-colors hover:bg-accent/90",
    className,
  );

  const content = href ? (
    <Link
      href={href}
      className={classes}
      data-cursor="magnetic"
      onClick={onClick}
    >
      {children}
    </Link>
  ) : (
    <button type={type} onClick={onClick} className={classes} data-cursor="magnetic">
      {children}
    </button>
  );

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseMove={onMove}
      onMouseLeave={reset}
      className="inline-block will-change-transform"
    >
      {content}
    </motion.div>
  );
}
