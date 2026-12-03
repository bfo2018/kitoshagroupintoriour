"use client";

import { Html } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef, useState } from "react";
import type { Group } from "three";
import * as THREE from "three";

import { formatINR } from "@/lib/format";
import type { FinishOption, FurnitureItem } from "@/types";

type DesignRoomProps = {
  furniture: FurnitureItem[];
  finish: FinishOption;
  reduceMotion?: boolean;
  activeHotspotId?: string | null;
  onHotspotSelect?: (id: string | null) => void;
};

export function DesignRoom({
  furniture,
  finish,
  reduceMotion,
  activeHotspotId,
  onHotspotSelect,
}: DesignRoomProps) {
  const group = useRef<Group>(null);
  const angle = useRef(0.4);

  const materials = useMemo(() => {
    const wood = new THREE.MeshStandardMaterial({
      color: finish.hex,
      roughness: finish.type === "colour" ? 0.45 : 0.55,
      metalness: finish.type === "colour" ? 0.35 : 0.12,
    });
    return {
      wall: new THREE.MeshStandardMaterial({
        color: "#1a1816",
        roughness: 0.92,
      }),
      floor: new THREE.MeshStandardMaterial({
        color: "#2a241e",
        roughness: 0.65,
        metalness: 0.12,
      }),
      wood,
      linen: new THREE.MeshStandardMaterial({
        color: "#d9d0c2",
        roughness: 0.9,
      }),
      accent: new THREE.MeshStandardMaterial({
        color: "#c8a96a",
        roughness: 0.35,
        metalness: 0.65,
      }),
      dark: new THREE.MeshStandardMaterial({
        color: "#121110",
        roughness: 0.8,
      }),
    };
  }, [finish.hex, finish.type]);

  useFrame((_, delta) => {
    if (!group.current || reduceMotion) return;
    angle.current += delta * 0.12;
    group.current.rotation.y = Math.sin(angle.current) * 0.18;
  });

  return (
    <group ref={group} position={[0, -0.9, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow material={materials.floor}>
        <planeGeometry args={[8, 7]} />
      </mesh>
      <mesh position={[0, 1.6, -3.2]} receiveShadow material={materials.wall}>
        <boxGeometry args={[8, 3.2, 0.12]} />
      </mesh>
      <mesh
        position={[-4, 1.6, 0]}
        rotation={[0, Math.PI / 2, 0]}
        receiveShadow
        material={materials.wall}
      >
        <boxGeometry args={[7, 3.2, 0.12]} />
      </mesh>

      {/* Primary furniture silhouettes — recolored by finish */}
      <mesh position={[-0.9, 0.28, -1.4]} castShadow material={materials.wood}>
        <boxGeometry args={[2.4, 0.28, 2.1]} />
      </mesh>
      <mesh position={[-0.9, 0.52, -1.4]} castShadow material={materials.linen}>
        <boxGeometry args={[2.25, 0.22, 1.95]} />
      </mesh>
      <mesh position={[-0.9, 1.05, -2.35]} castShadow material={materials.dark}>
        <boxGeometry args={[2.5, 1.1, 0.1]} />
      </mesh>
      <mesh position={[-2.4, 0.35, 1.3]} castShadow material={materials.linen}>
        <boxGeometry args={[1.6, 0.4, 0.7]} />
      </mesh>
      <mesh position={[2.6, 0.55, 0.6]} castShadow material={materials.wood}>
        <boxGeometry args={[1.4, 0.06, 0.65]} />
      </mesh>
      <mesh position={[-2.8, 1.2, -0.2]} castShadow material={materials.wood}>
        <boxGeometry args={[0.6, 2.2, 1.8]} />
      </mesh>
      <mesh position={[1.1, 0.7, -0.2]} castShadow material={materials.accent}>
        <cylinderGeometry args={[0.03, 0.04, 1.4, 12]} />
      </mesh>

      <pointLight position={[2.2, 1.7, -2.4]} intensity={14} distance={8} color="#f0e6d2" />
      <pointLight position={[1.1, 1.4, -0.2]} intensity={5} distance={5} color={finish.hex} />

      {furniture
        .filter((item) => item.hotspot)
        .map((item) => (
          <Hotspot
            key={item.id}
            item={item}
            active={activeHotspotId === item.id}
            onSelect={onHotspotSelect}
          />
        ))}
    </group>
  );
}

function Hotspot({
  item,
  active,
  onSelect,
}: {
  item: FurnitureItem;
  active: boolean;
  onSelect?: (id: string | null) => void;
}) {
  const [hovered, setHovered] = useState(false);
  const hotspot = item.hotspot!;

  return (
    <group position={[hotspot.x, hotspot.y, hotspot.z]}>
      <mesh
        onClick={(e) => {
          e.stopPropagation();
          onSelect?.(active ? null : item.id);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = "";
        }}
      >
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshBasicMaterial
          color={active || hovered ? "#C8A96A" : "#F5F2EC"}
          transparent
          opacity={0.9}
        />
      </mesh>
      {(active || hovered) && (
        <Html distanceFactor={8} position={[0, 0.28, 0]} center>
          <div className="pointer-events-none w-48 rounded-xl border border-white/10 bg-background/90 p-3 text-left shadow-xl backdrop-blur-md">
            <p className="text-xs font-medium text-foreground">{item.name}</p>
            <p className="mt-0.5 text-[10px] text-muted">{item.material}</p>
            <p className="mt-1 text-[10px] uppercase tracking-[0.12em] text-accent">
              {formatINR(item.unitPriceExGst)} × {item.quantity}
            </p>
          </div>
        </Html>
      )}
    </group>
  );
}
