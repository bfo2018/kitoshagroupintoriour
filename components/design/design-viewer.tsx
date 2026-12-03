"use client";

import { ContactShadows, OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { useReducedMotion } from "framer-motion";
import dynamic from "next/dynamic";
import { Suspense, useMemo, useState } from "react";

import { DesignRoom } from "@/components/design/design-room";
import { Button } from "@/components/ui/button";
import { resolveModelUrl } from "@/lib/demo-model";
import { cn } from "@/lib/utils";
import type { Design, FinishOption, Model3D } from "@/types";

const ArViewer = dynamic(() => import("@/components/design/ar-viewer"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full items-center justify-center text-sm text-muted">
      Loading AR…
    </div>
  ),
});

export type ViewerMode = "3d" | "gallery" | "ar";

type DesignViewerProps = {
  design: Design;
  finish: FinishOption;
  mode?: ViewerMode;
  onModeChange?: (mode: ViewerMode) => void;
  activeHotspotId?: string | null;
  onHotspotSelect?: (id: string | null) => void;
  className?: string;
};

export function DesignViewer({
  design,
  finish,
  mode: controlledMode,
  onModeChange,
  activeHotspotId,
  onHotspotSelect,
  className,
}: DesignViewerProps) {
  const reduce = useReducedMotion() ?? false;
  const arModel: Model3D = {
    url: resolveModelUrl(design.model?.url),
    poster: design.model?.poster,
    iosSrc: design.model?.iosSrc,
  };
  const usingDemoModel = !design.model?.url;
  const [uncontrolledMode, setUncontrolledMode] = useState<ViewerMode>("3d");
  const mode = controlledMode ?? uncontrolledMode;
  const setMode = onModeChange ?? setUncontrolledMode;
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [internalHotspot, setInternalHotspot] = useState<string | null>(null);
  const hotspotId = activeHotspotId ?? internalHotspot;
  const setHotspot = onHotspotSelect ?? setInternalHotspot;
  const dpr = useMemo<[number, number]>(() => [1, 1.5], []);

  const gallery = [
    design.heroImage,
    ...design.gallery.filter((g) => g.url !== design.heroImage.url),
  ];

  return (
    <div className={cn("flex h-full min-h-[28rem] flex-col", className)}>
      <div className="mb-3 flex flex-wrap gap-2">
        <ModeChip active={mode === "3d"} onClick={() => setMode("3d")}>
          3D view
        </ModeChip>
        <ModeChip active={mode === "gallery"} onClick={() => setMode("gallery")}>
          Gallery
        </ModeChip>
        <ModeChip
          active={mode === "ar"}
          onClick={() => setMode("ar")}
          title={
            usingDemoModel
              ? "Demo GLB for WebXR testing — replace with Sanity upload"
              : "View in AR"
          }
        >
          View in AR
        </ModeChip>
      </div>

      <div className="relative flex-1 overflow-hidden rounded-2xl border border-white/8 bg-[#0B0B0C]">
        {mode === "3d" && (
          <>
            {reduce ? (
              <GalleryFallback
                design={design}
                index={0}
                atmosphere
                finishHex={finish.hex}
              />
            ) : (
              <Canvas
                className="h-full min-h-[28rem] w-full"
                dpr={dpr}
                shadows
                camera={{ position: [4.4, 2.3, 5.4], fov: 38 }}
                gl={{ antialias: true, powerPreference: "high-performance" }}
              >
                <color attach="background" args={["#0B0B0C"]} />
                <fog attach="fog" args={["#0B0B0C", 7, 16]} />
                <ambientLight intensity={0.4} />
                <hemisphereLight args={["#f5f2ec", "#1a1410", 0.5]} />
                <directionalLight
                  position={[4, 6, 2]}
                  intensity={1.1}
                  castShadow
                  shadow-mapSize={[1024, 1024]}
                />
                <Suspense fallback={null}>
                  <DesignRoom
                    furniture={design.furniture}
                    finish={finish}
                    reduceMotion={false}
                    activeHotspotId={hotspotId}
                    onHotspotSelect={setHotspot}
                  />
                  <ContactShadows
                    position={[0, -0.89, 0]}
                    opacity={0.4}
                    scale={12}
                    blur={2.4}
                    far={4}
                  />
                </Suspense>
                <OrbitControls
                  enablePan={false}
                  minPolarAngle={0.8}
                  maxPolarAngle={1.45}
                  minDistance={4}
                  maxDistance={8}
                  autoRotate={!reduce}
                  autoRotateSpeed={0.4}
                />
              </Canvas>
            )}
            <p className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-background/60 px-3 py-1 text-[10px] uppercase tracking-[0.14em] text-muted backdrop-blur-md">
              Tap hotspots · drag to orbit
            </p>
          </>
        )}

        {mode === "gallery" && (
          <div className="flex h-full min-h-[28rem] flex-col">
            <GalleryFallback
              design={design}
              index={galleryIndex}
              finishHex={finish.hex}
            />
            <div className="flex gap-2 overflow-x-auto border-t border-white/5 p-3">
              {gallery.map((image, index) => (
                <button
                  key={`${image.url}-${index}`}
                  type="button"
                  onClick={() => setGalleryIndex(index)}
                  className={cn(
                    "h-14 w-20 shrink-0 overflow-hidden rounded-lg border",
                    galleryIndex === index
                      ? "border-accent"
                      : "border-white/10",
                  )}
                  style={{
                    background: `linear-gradient(145deg, ${finish.hex}55, #141416)`,
                  }}
                  aria-label={`Gallery image ${index + 1}`}
                />
              ))}
            </div>
          </div>
        )}

        {mode === "ar" && (
          <div className="relative h-full min-h-[28rem]">
            <ArViewer model={arModel} title={design.title} />
            {usingDemoModel && (
              <p className="pointer-events-none absolute bottom-16 left-1/2 z-10 w-[min(90%,20rem)] -translate-x-1/2 rounded-full bg-background/75 px-3 py-1.5 text-center text-[10px] text-muted backdrop-blur-md">
                Demo model for WebXR testing · upload a GLB in Sanity for the real package
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function ModeChip({
  children,
  active,
  onClick,
  disabled,
  title,
}: {
  children: React.ReactNode;
  active: boolean;
  onClick: () => void;
  disabled?: boolean;
  title?: string;
}) {
  return (
    <Button
      type="button"
      size="sm"
      variant={active ? "default" : "secondary"}
      onClick={onClick}
      disabled={disabled}
      title={title}
      className="text-xs"
    >
      {children}
    </Button>
  );
}

function GalleryFallback({
  design,
  index,
  atmosphere,
  finishHex,
}: {
  design: Design;
  index: number;
  atmosphere?: boolean;
  finishHex: string;
}) {
  return (
    <div
      className="relative flex min-h-[28rem] flex-1 items-end p-6"
      style={{
        background: atmosphere
          ? `radial-gradient(ellipse at 65% 35%, ${finishHex}55, transparent 55%), linear-gradient(160deg, #1a1612, #0B0B0C)`
          : `linear-gradient(145deg, ${finishHex}44, #141416 55%, #0B0B0C)`,
      }}
    >
      <div>
        <p className="text-xs uppercase tracking-[0.18em] text-accent">
          {design.styleTag}
        </p>
        <p className="mt-1 font-display text-2xl text-foreground">
          {design.title}
        </p>
        <p className="mt-1 text-xs text-muted">Preview {index + 1}</p>
      </div>
    </div>
  );
}
