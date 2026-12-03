"use client";

import { useEffect, useId, useState } from "react";

import type { Model3D } from "@/types";

type ArViewerProps = {
  model: Model3D;
  title: string;
};

type ArStatus = "not-presenting" | "session-started" | "object-placed" | "failed";

type ModelViewerNode = HTMLElement & {
  canActivateAR?: boolean;
};

/**
 * Google model-viewer with WebXR / Scene Viewer / Quick Look.
 * Client-only — AR button is most useful on mobile.
 */
export default function ArViewer({ model, title }: ArViewerProps) {
  const reactId = useId().replace(/:/g, "");
  const elementId = `ar-viewer-${reactId}`;
  const [ready, setReady] = useState(false);
  const [arSupported, setArSupported] = useState(false);
  const [status, setStatus] = useState<ArStatus>("not-presenting");
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    let cancelled = false;
    void import("@google/model-viewer").then(() => {
      if (!cancelled) setReady(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const mobile = window.matchMedia(
      "(max-width: 768px), (pointer: coarse)",
    ).matches;
    setIsMobile(mobile);
  }, []);

  useEffect(() => {
    if (!ready) return;
    const node = document.getElementById(elementId) as ModelViewerNode | null;
    if (!node) return;

    const syncSupport = () => {
      setArSupported(Boolean(node.canActivateAR));
    };

    const onStatus = (event: Event) => {
      const detail = (event as CustomEvent<{ status: ArStatus }>).detail;
      if (detail?.status) setStatus(detail.status);
    };

    syncSupport();
    node.addEventListener("load", syncSupport);
    node.addEventListener("ar-status", onStatus);

    return () => {
      node.removeEventListener("load", syncSupport);
      node.removeEventListener("ar-status", onStatus);
    };
  }, [ready, model.url, elementId]);

  if (!ready) {
    return (
      <div className="flex h-full min-h-[28rem] items-center justify-center text-sm text-muted">
        Loading AR viewer…
      </div>
    );
  }

  return (
    <div className="relative h-full min-h-[28rem] w-full">
      <model-viewer
        id={elementId}
        src={model.url}
        ios-src={model.iosSrc}
        poster={model.poster}
        alt={`AR preview of ${title}`}
        ar
        ar-modes="webxr scene-viewer quick-look"
        ar-scale="fixed"
        ar-placement="floor"
        xr-environment
        camera-controls
        touch-action="pan-y"
        shadow-intensity="1"
        exposure="1"
        environment-image="neutral"
        style={{
          width: "100%",
          height: "100%",
          minHeight: "28rem",
          background: "#0B0B0C",
        }}
      >
        <button
          slot="ar-button"
          type="button"
          className="absolute bottom-4 left-1/2 z-10 -translate-x-1/2 rounded-full bg-accent px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-background shadow-lg"
        >
          {isMobile ? "View in your space" : "Launch AR"}
        </button>
      </model-viewer>

      <div className="pointer-events-none absolute left-3 top-3 space-y-1">
        <p className="rounded-full bg-background/70 px-3 py-1 text-[10px] uppercase tracking-[0.14em] text-muted backdrop-blur-md">
          WebXR · Scene Viewer · Quick Look
        </p>
        {!arSupported && (
          <p className="rounded-full bg-background/70 px-3 py-1 text-[10px] text-copper backdrop-blur-md">
            AR needs a compatible mobile browser
          </p>
        )}
        {status === "object-placed" && (
          <p className="rounded-full bg-accent/20 px-3 py-1 text-[10px] text-accent backdrop-blur-md">
            Placed in your space
          </p>
        )}
      </div>
    </div>
  );
}
