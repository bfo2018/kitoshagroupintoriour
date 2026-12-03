"use client";

import { useEffect, useState } from "react";

function hasWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      canvas.getContext("webgl") || canvas.getContext("experimental-webgl"),
    );
  } catch {
    return false;
  }
}

/**
 * Gate heavy 3D. Returns false when the device is unlikely to stay smooth.
 * Matches: narrow + low memory, Save-Data, reduced motion, low cores, no WebGL.
 */
export function useCanRun3D(): boolean | null {
  const [canRun, setCanRun] = useState<boolean | null>(null);

  useEffect(() => {
    const nav = navigator as Navigator & {
      deviceMemory?: number;
      connection?: { saveData?: boolean };
    };

    const width = window.innerWidth;
    const memory = nav.deviceMemory ?? 8;
    const saveData = Boolean(nav.connection?.saveData);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cores = nav.hardwareConcurrency ?? 8;
    const webgl = hasWebGL();

    const blocked =
      (width < 768 && memory < 4) ||
      saveData ||
      reduced ||
      cores < 4 ||
      !webgl;

    setCanRun(!blocked);
  }, []);

  return canRun;
}
