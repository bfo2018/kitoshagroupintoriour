"use client";

import { ContactShadows } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense, useEffect, useMemo, useRef, type RefObject } from "react";
import type { PerspectiveCamera as ThreePerspectiveCamera } from "three";
import * as THREE from "three";

import { HeroRoom } from "@/components/home/hero-room";

type HeroSceneProps = {
  reduceMotion?: boolean;
};

function OrbitCamera({
  mouse,
  reduceMotion,
}: {
  mouse: RefObject<{ x: number; y: number }>;
  reduceMotion: boolean;
}) {
  const angle = useRef(0.35);

  useFrame((state, delta) => {
    if (!reduceMotion) {
      angle.current += delta * 0.08;
    }

    const radius = 5.6;
    const height = 2.15;
    const parallaxX = reduceMotion ? 0 : mouse.current.x * 0.45;
    const parallaxY = reduceMotion ? 0 : mouse.current.y * 0.25;

    const x = Math.sin(angle.current) * radius + parallaxX;
    const z = Math.cos(angle.current) * radius;
    const y = height + parallaxY;

    const camera = state.camera as ThreePerspectiveCamera;
    camera.position.lerp(new THREE.Vector3(x, y, z), 0.05);
    camera.lookAt(0, 0.6, -0.4);
  });

  return null;
}

function SceneContent({
  mouse,
  reduceMotion,
}: {
  mouse: RefObject<{ x: number; y: number }>;
  reduceMotion: boolean;
}) {
  return (
    <>
      <color attach="background" args={["#0B0B0C"]} />
      <fog attach="fog" args={["#0B0B0C", 6, 16]} />

      <ambientLight intensity={0.4} color="#f5f2ec" />
      <hemisphereLight
        args={["#f5f2ec", "#1a1410", 0.55]}
      />
      <directionalLight
        position={[4, 6, 2]}
        intensity={1.15}
        color="#f0e6d2"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <directionalLight
        position={[-3, 3, -2]}
        intensity={0.4}
        color="#b87333"
      />

      <OrbitCamera mouse={mouse} reduceMotion={reduceMotion} />
      <HeroRoom mouse={mouse} reduceMotion={reduceMotion} />

      <ContactShadows
        position={[0, -0.84, 0]}
        opacity={0.45}
        scale={12}
        blur={2.5}
        far={4}
        color="#000000"
      />
    </>
  );
}

export default function HeroScene({ reduceMotion = false }: HeroSceneProps) {
  const mouse = useRef({ x: 0, y: 0 });
  const dpr = useMemo<[number, number]>(() => [1, 1.5], []);

  useEffect(() => {
    if (reduceMotion) return;

    const onMove = (event: MouseEvent) => {
      mouse.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(event.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [reduceMotion]);

  return (
    <Canvas
      className="h-full w-full"
      dpr={dpr}
      gl={{
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
      }}
      camera={{ position: [4.2, 2.2, 5.2], fov: 38, near: 0.1, far: 40 }}
      shadows
    >
      <Suspense fallback={null}>
        <SceneContent mouse={mouse} reduceMotion={reduceMotion} />
      </Suspense>
    </Canvas>
  );
}
