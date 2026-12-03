"use client";

import { useEffect, useState } from "react";

/** True after the page is interactive — requestIdleCallback with timeout fallback. */
export function useIdleReady(timeoutMs = 1800): boolean {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const go = () => {
      if (!cancelled) setReady(true);
    };

    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(go, { timeout: timeoutMs });
      return () => {
        cancelled = true;
        window.cancelIdleCallback?.(id);
      };
    }

    const timer = window.setTimeout(go, Math.min(timeoutMs, 1200));
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [timeoutMs]);

  return ready;
}
