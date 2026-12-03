"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef, type RefObject } from "react";
import type { Group, Mesh } from "three";
import * as THREE from "three";

type HeroRoomProps = {
  mouse: RefObject<{ x: number; y: number }>;
  reduceMotion: boolean;
};

/**
 * Stylised furnished hotel room built from primitives —
 * no external GLB required for the marketing hero.
 */
export function HeroRoom({ mouse, reduceMotion }: HeroRoomProps) {
  const roomRef = useRef<Group>(null);
  const lampGlow = useRef<Mesh>(null);

  const materials = useMemo(
    () => ({
      wall: new THREE.MeshStandardMaterial({
        color: "#1a1816",
        roughness: 0.92,
        metalness: 0.05,
      }),
      floor: new THREE.MeshStandardMaterial({
        color: "#2a241e",
        roughness: 0.65,
        metalness: 0.15,
      }),
      wood: new THREE.MeshStandardMaterial({
        color: "#3d3228",
        roughness: 0.55,
        metalness: 0.1,
      }),
      linen: new THREE.MeshStandardMaterial({
        color: "#d9d0c2",
        roughness: 0.9,
        metalness: 0,
      }),
      accent: new THREE.MeshStandardMaterial({
        color: "#c8a96a",
        roughness: 0.35,
        metalness: 0.65,
      }),
      copper: new THREE.MeshStandardMaterial({
        color: "#b87333",
        roughness: 0.4,
        metalness: 0.7,
      }),
      glass: new THREE.MeshStandardMaterial({
        color: "#8ab4c8",
        roughness: 0.1,
        metalness: 0.2,
        transparent: true,
        opacity: 0.35,
      }),
      dark: new THREE.MeshStandardMaterial({
        color: "#121110",
        roughness: 0.8,
        metalness: 0.2,
      }),
    }),
    [],
  );

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const group = roomRef.current;
    if (!group) return;

    const targetX = reduceMotion ? 0 : mouse.current.x * 0.12;
    const targetY = reduceMotion ? 0 : mouse.current.y * 0.08;

    group.rotation.y = THREE.MathUtils.lerp(group.rotation.y, targetX, 0.04);
    group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, targetY, 0.04);

    if (lampGlow.current && !reduceMotion) {
      const pulse = 0.55 + Math.sin(t * 1.4) * 0.08;
      lampGlow.current.scale.setScalar(pulse);
    }
  });

  return (
    <group ref={roomRef} position={[0, -0.85, 0]}>
      {/* Floor */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0, 0]}
        receiveShadow
        material={materials.floor}
      >
        <planeGeometry args={[8, 7]} />
      </mesh>

      {/* Back wall */}
      <mesh position={[0, 1.6, -3.2]} receiveShadow material={materials.wall}>
        <boxGeometry args={[8, 3.2, 0.12]} />
      </mesh>

      {/* Left wall */}
      <mesh
        position={[-4, 1.6, 0]}
        rotation={[0, Math.PI / 2, 0]}
        receiveShadow
        material={materials.wall}
      >
        <boxGeometry args={[7, 3.2, 0.12]} />
      </mesh>

      {/* Window recess */}
      <mesh position={[2.2, 1.7, -3.12]} material={materials.dark}>
        <boxGeometry args={[2.4, 1.8, 0.08]} />
      </mesh>
      <mesh position={[2.2, 1.7, -3.05]} material={materials.glass}>
        <planeGeometry args={[2.1, 1.5]} />
      </mesh>
      {/* Window light wash */}
      <pointLight
        position={[2.2, 1.7, -2.6]}
        intensity={18}
        distance={8}
        color="#f0e6d2"
      />

      {/* Platform bed */}
      <mesh position={[-0.9, 0.28, -1.4]} castShadow material={materials.wood}>
        <boxGeometry args={[2.4, 0.28, 2.1]} />
      </mesh>
      <mesh position={[-0.9, 0.52, -1.4]} castShadow material={materials.linen}>
        <boxGeometry args={[2.25, 0.22, 1.95]} />
      </mesh>
      {/* Pillows */}
      <mesh position={[-1.45, 0.72, -2.05]} castShadow material={materials.linen}>
        <boxGeometry args={[0.7, 0.18, 0.35]} />
      </mesh>
      <mesh position={[-0.55, 0.72, -2.05]} castShadow material={materials.linen}>
        <boxGeometry args={[0.7, 0.18, 0.35]} />
      </mesh>
      {/* Headboard */}
      <mesh position={[-0.9, 1.05, -2.35]} castShadow material={materials.dark}>
        <boxGeometry args={[2.5, 1.1, 0.1]} />
      </mesh>
      <mesh position={[-0.9, 1.05, -2.28]} material={materials.accent}>
        <boxGeometry args={[2.2, 0.04, 0.02]} />
      </mesh>

      {/* Nightstands */}
      <mesh position={[-2.35, 0.32, -2.0]} castShadow material={materials.wood}>
        <boxGeometry args={[0.55, 0.5, 0.45]} />
      </mesh>
      <mesh position={[0.55, 0.32, -2.0]} castShadow material={materials.wood}>
        <boxGeometry args={[0.55, 0.5, 0.45]} />
      </mesh>

      {/* Floor lamp */}
      <mesh position={[1.1, 0.7, -0.2]} castShadow material={materials.copper}>
        <cylinderGeometry args={[0.03, 0.04, 1.4, 12]} />
      </mesh>
      <mesh position={[1.1, 1.45, -0.2]} material={materials.linen}>
        <cylinderGeometry args={[0.22, 0.28, 0.35, 16]} />
      </mesh>
      <mesh ref={lampGlow} position={[1.1, 1.45, -0.2]}>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshBasicMaterial color="#c8a96a" transparent opacity={0.35} />
      </mesh>
      <pointLight
        position={[1.1, 1.4, -0.2]}
        intensity={6}
        distance={5}
        color="#c8a96a"
      />

      {/* Desk + chair */}
      <mesh position={[2.6, 0.55, 0.6]} castShadow material={materials.wood}>
        <boxGeometry args={[1.4, 0.06, 0.65]} />
      </mesh>
      <mesh position={[2.05, 0.28, 0.6]} castShadow material={materials.wood}>
        <boxGeometry args={[0.06, 0.5, 0.06]} />
      </mesh>
      <mesh position={[3.15, 0.28, 0.6]} castShadow material={materials.wood}>
        <boxGeometry args={[0.06, 0.5, 0.06]} />
      </mesh>
      <mesh position={[2.6, 0.28, 0.95]} castShadow material={materials.dark}>
        <boxGeometry args={[0.45, 0.45, 0.45]} />
      </mesh>

      {/* Lounge sofa */}
      <mesh position={[-2.4, 0.35, 1.3]} castShadow material={materials.linen}>
        <boxGeometry args={[1.6, 0.4, 0.7]} />
      </mesh>
      <mesh position={[-2.4, 0.7, 1.55]} castShadow material={materials.linen}>
        <boxGeometry args={[1.6, 0.45, 0.18]} />
      </mesh>
      <mesh position={[-2.4, 0.22, 0.85]} castShadow material={materials.accent}>
        <boxGeometry args={[0.7, 0.08, 0.7]} />
      </mesh>

      {/* Rug */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[-0.6, 0.02, 0.4]}
        material={materials.dark}
      >
        <planeGeometry args={[3.2, 2.2]} />
      </mesh>
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[-0.6, 0.025, 0.4]}
        material={materials.copper}
      >
        <ringGeometry args={[0.9, 0.95, 48]} />
      </mesh>
    </group>
  );
}
