"use client";

import { Html, useGLTF } from "@react-three/drei";
import { useEffect, useMemo, useState } from "react";
import * as THREE from "three";
import Link from "next/link";

import {
  readThemeSceneColors,
  subscribeThemeChange,
  THEME_SCENE_FALLBACK,
  type ThemeSceneColors,
} from "@/lib/theme-colors";

type RoomModelProps = {
  /** Optional GLB — when provided, replaces the primitive room. */
  src?: string;
};

const PRICE_TAGS = [
  { label: "Wardrobe from ₹42,000", position: [-2.55, 1.35, -0.2] as const },
  { label: "Bed from ₹1,25,000", position: [-0.6, 0.95, -1.1] as const },
  { label: "Desk from ₹48,000", position: [2.35, 0.95, 0.55] as const },
  { label: "Lounge from ₹72,000", position: [-2.1, 0.75, 1.2] as const },
] as const;

function PriceTag({
  label,
  position,
}: {
  label: string;
  position: readonly [number, number, number];
}) {
  return (
    <Html position={position} distanceFactor={8} center occlude={false}>
      <Link
        href="/hotel/room"
        className="pin-pulse pointer-events-auto whitespace-nowrap rounded-full bg-accent px-3 py-1 text-[10px] font-medium tracking-wide text-accent-ink shadow-sm transition hover:bg-accent/90"
      >
        {label}
      </Link>
    </Html>
  );
}

function GlbRoom({ src }: { src: string }) {
  const { scene } = useGLTF(src, true, true);
  const cloned = useMemo(() => scene.clone(true), [scene]);
  return <primitive object={cloned} />;
}

function useThemeColors(): ThemeSceneColors {
  const [colors, setColors] = useState<ThemeSceneColors>(THEME_SCENE_FALLBACK);

  useEffect(() => {
    const sync = () => setColors(readThemeSceneColors());
    sync();
    return subscribeThemeChange(sync);
  }, []);

  return colors;
}

/** Low-poly hotel room — materials rebuild when the active theme changes. */
export function RoomModel({ src }: RoomModelProps) {
  const colors = useThemeColors();

  const mats = useMemo(() => {
    const wood = new THREE.MeshStandardMaterial({
      color: colors.price,
      roughness: 0.72,
      metalness: 0.05,
    });
    const linen = new THREE.MeshStandardMaterial({
      color: colors.card,
      roughness: 0.9,
    });
    const wall = new THREE.MeshStandardMaterial({
      color: colors.bg,
      roughness: 0.95,
    });
    const floor = new THREE.MeshStandardMaterial({
      color: colors.raised,
      roughness: 0.7,
    });
    const accent = new THREE.MeshStandardMaterial({
      color: colors.accent,
      roughness: 0.45,
      metalness: 0.15,
    });
    const dark = new THREE.MeshStandardMaterial({
      color: colors.text,
      roughness: 0.8,
    });
    return { wood, linen, wall, floor, accent, dark, lamp: colors.accent };
  }, [colors]);

  const geos = useMemo(
    () => ({
      box: new THREE.BoxGeometry(1, 1, 1),
      plane: new THREE.PlaneGeometry(1, 1),
      cyl: new THREE.CylinderGeometry(0.03, 0.04, 1, 10),
    }),
    [],
  );

  if (src) {
    return (
      <group>
        <GlbRoom src={src} />
        {PRICE_TAGS.map((tag) => (
          <PriceTag key={tag.label} {...tag} />
        ))}
      </group>
    );
  }

  return (
    <group position={[0, -0.85, 0]}>
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        scale={[7.5, 6.5, 1]}
        material={mats.floor}
        geometry={geos.plane}
        receiveShadow
      />
      <mesh
        position={[0, 1.5, -3]}
        scale={[7.5, 3, 0.1]}
        material={mats.wall}
        geometry={geos.box}
        receiveShadow
      />
      <mesh
        position={[-3.7, 1.5, 0]}
        rotation={[0, Math.PI / 2, 0]}
        scale={[6.5, 3, 0.1]}
        material={mats.wall}
        geometry={geos.box}
        receiveShadow
      />
      <mesh
        position={[2.1, 1.65, -2.92]}
        scale={[2.1, 1.5, 0.04]}
        material={mats.accent}
        geometry={geos.box}
      />
      <pointLight
        position={[2.1, 1.65, -2.4]}
        intensity={10}
        distance={7}
        color={mats.lamp}
      />

      <mesh
        position={[-0.8, 0.28, -1.3]}
        scale={[2.3, 0.28, 2]}
        material={mats.wood}
        geometry={geos.box}
        castShadow
      />
      <mesh
        position={[-0.8, 0.5, -1.3]}
        scale={[2.15, 0.2, 1.85]}
        material={mats.linen}
        geometry={geos.box}
        castShadow
      />
      <mesh
        position={[-0.8, 1.0, -2.2]}
        scale={[2.4, 1.0, 0.1]}
        material={mats.dark}
        geometry={geos.box}
        castShadow
      />

      <mesh
        position={[-2.15, 0.3, -1.9]}
        scale={[0.5, 0.45, 0.4]}
        material={mats.wood}
        geometry={geos.box}
        castShadow
      />
      <mesh
        position={[0.55, 0.3, -1.9]}
        scale={[0.5, 0.45, 0.4]}
        material={mats.wood}
        geometry={geos.box}
        castShadow
      />
      <mesh
        position={[-2.15, 0.75, -1.9]}
        scale={[1, 0.7, 1]}
        material={mats.accent}
        geometry={geos.cyl}
        castShadow
      />
      <mesh
        position={[0.55, 0.75, -1.9]}
        scale={[1, 0.7, 1]}
        material={mats.accent}
        geometry={geos.cyl}
        castShadow
      />
      <pointLight
        position={[-2.15, 1.1, -1.9]}
        intensity={3.5}
        distance={4}
        color={mats.lamp}
      />

      <mesh
        position={[-2.9, 1.15, -0.2]}
        scale={[0.55, 2.2, 1.6]}
        material={mats.wood}
        geometry={geos.box}
        castShadow
      />

      <mesh
        position={[2.4, 0.55, 0.55]}
        scale={[1.3, 0.06, 0.6]}
        material={mats.wood}
        geometry={geos.box}
        castShadow
      />
      <mesh
        position={[2.4, 0.28, 0.85]}
        scale={[0.4, 0.45, 0.4]}
        material={mats.dark}
        geometry={geos.box}
        castShadow
      />

      <mesh
        position={[-2.2, 0.35, 1.25]}
        scale={[1.5, 0.35, 0.65]}
        material={mats.linen}
        geometry={geos.box}
        castShadow
      />
      <mesh
        position={[-2.2, 0.65, 1.45]}
        scale={[1.5, 0.4, 0.16]}
        material={mats.linen}
        geometry={geos.box}
        castShadow
      />

      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[-0.5, 0.02, 0.35]}
        scale={[3, 2, 1]}
        material={mats.accent}
        geometry={geos.plane}
      />

      {PRICE_TAGS.map((tag) => (
        <PriceTag key={tag.label} {...tag} />
      ))}
    </group>
  );
}
