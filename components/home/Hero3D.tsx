"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  useEffect,
  useRef,
  useState,
  type MutableRefObject,
} from "react";
import type { PerspectiveCamera } from "three";
import * as THREE from "three";

import { RoomModel } from "@/components/home/room-model";
import {
  readThemeSceneColors,
  subscribeThemeChange,
  THEME_SCENE_FALLBACK,
  type ThemeSceneColors,
} from "@/lib/theme-colors";

type Hero3DProps = {
  onFirstFrame?: () => void;
  visible: boolean;
  /** Optional GLB path for a future asset swap. */
  modelSrc?: string;
};

function CameraRig({
  mouse,
  reduceMotion,
}: {
  mouse: MutableRefObject<{ x: number; y: number }>;
  reduceMotion: boolean;
}) {
  const t = useRef(0);
  const base = useRef(new THREE.Vector3(4.2, 2.15, 5.1));

  useFrame((state, delta) => {
    if (reduceMotion) return;
    t.current += delta * 0.15;
    const cam = state.camera as PerspectiveCamera;
    const driftX = Math.sin(t.current) * 0.35;
    const driftY = Math.cos(t.current * 0.8) * 0.12;
    const parallaxX = mouse.current.x * 0.35;
    const parallaxY = mouse.current.y * 0.2;
    cam.position.lerp(
      new THREE.Vector3(
        base.current.x + driftX + parallaxX,
        base.current.y + driftY + parallaxY,
        base.current.z,
      ),
      0.05,
    );
    cam.lookAt(0, 0.55, -0.35);
    state.invalidate();
  });

  return null;
}

function FirstFrameSignal({ onFirstFrame }: { onFirstFrame?: () => void }) {
  const fired = useRef(false);
  const { invalidate } = useThree();

  useEffect(() => {
    invalidate();
  }, [invalidate]);

  useFrame(() => {
    if (fired.current) return;
    fired.current = true;
    onFirstFrame?.();
  });

  return null;
}

function ThemeSceneSync({ colors }: { colors: ThemeSceneColors }) {
  const { gl, scene, invalidate } = useThree();

  useEffect(() => {
    gl.setClearColor(colors.bg);
    scene.background = new THREE.Color(colors.bg);
    invalidate();
  }, [colors.bg, gl, scene, invalidate]);

  return (
    <>
      <color attach="background" args={[colors.bg]} />
      <ambientLight intensity={0.55} color={colors.card} />
      <hemisphereLight args={[colors.bg, colors.raised, 0.45]} />
      <directionalLight
        position={[4, 6, 2]}
        intensity={1.05}
        color={colors.card}
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <directionalLight
        position={[-3, 3, -1]}
        intensity={0.25}
        color={colors.accent}
      />
    </>
  );
}

/**
 * Home-hero-only R3F canvas. Must not be imported by any other route.
 * Scene colours follow the active theme CSS variables.
 */
export default function Hero3D({
  onFirstFrame,
  visible,
  modelSrc,
}: Hero3DProps) {
  const mouse = useRef({ x: 0, y: 0 });
  const [mounted, setMounted] = useState(visible);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [colors, setColors] = useState<ThemeSceneColors>(THEME_SCENE_FALLBACK);

  useEffect(() => {
    if (visible) setMounted(true);
  }, [visible]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const sync = () => setColors(readThemeSceneColors());
    sync();
    return subscribeThemeChange(sync);
  }, []);

  useEffect(() => {
    const onMove = (event: MouseEvent) => {
      mouse.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(event.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  if (!mounted) return null;

  return (
    <div
      className="absolute inset-0"
      style={{
        opacity: visible ? 1 : 0,
        pointerEvents: visible ? "auto" : "none",
        transition: "opacity 400ms ease",
      }}
      aria-hidden={!visible}
    >
      <Canvas
        frameloop="demand"
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          powerPreference: "high-performance",
          alpha: false,
        }}
        camera={{ position: [4.2, 2.15, 5.1], fov: 38, near: 0.1, far: 40 }}
        shadows
        onCreated={({ gl }) => {
          gl.setClearColor(readThemeSceneColors().bg);
        }}
      >
        <ThemeSceneSync colors={colors} />
        <CameraRig mouse={mouse} reduceMotion={reduceMotion} />
        <RoomModel src={modelSrc} />
        <FirstFrameSignal onFirstFrame={onFirstFrame} />
      </Canvas>
    </div>
  );
}
