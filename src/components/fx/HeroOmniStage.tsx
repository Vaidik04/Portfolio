"use client";

import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Box, Orbit, ScanFace, Sparkles } from "lucide-react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { PortraitTelemetryFrame } from "@/components/graphics/PortraitTelemetryFrame";
import CircularText from "@/components/reactbits/CircularText";
import { proceduralAudio } from "@/lib/proceduralAudio";
import { useWorldStore } from "@/store/useWorldStore";

const Orb = dynamic(() => import("@/components/reactbits/Orb"), { ssr: false });

export type HeroStageMode = "portrait" | "orb" | "core";

interface HeroOmniStageProps {
  traits: string[];
  onOpenPalette: () => void;
}

const STAGE_TABS: { id: HeroStageMode; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "portrait", label: "ID", icon: ScanFace },
  { id: "orb", label: "Orb", icon: Orbit },
  { id: "core", label: "3D Core", icon: Box },
];

const HERO_CORE_SATS = [
  { r: 1.55, speed: 0.65, phase: 0.0, tilt: 0.35, color: "#39D0BD" },
  { r: 1.85, speed: -0.42, phase: 1.6, tilt: -0.5, color: "#65CFE5" },
  { r: 2.08, speed: 0.32, phase: 3.1, tilt: 0.25, color: "#D6B56E" },
  { r: 1.72, speed: -0.55, phase: 4.5, tilt: 0.6, color: "#F0A35D" },
];

const HeroThreeCore: React.FC<{
  offline: boolean;
  pulseCount: number;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}> = ({ offline, pulseCount, pointerRef }) => {
  const groupRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const ringOuterRef = useRef<THREE.Mesh>(null);
  const satRefs = useRef<(THREE.Mesh | null)[]>([]);
  const pulseRef = useRef(0);
  const lastPulseRef = useRef(0);

  const linePositions = useMemo(() => new Float32Array(HERO_CORE_SATS.length * 6), []);
  const linesRef = useRef<THREE.LineSegments>(null);

  const accent = offline ? "#F0A35D" : "#39D0BD";

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    if (pulseCount !== lastPulseRef.current) {
      lastPulseRef.current = pulseCount;
      pulseRef.current = 1.0;
    }
    if (pulseRef.current > 0) {
      pulseRef.current = Math.max(0, pulseRef.current - dt * 2.2);
    }

    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.damp(
        groupRef.current.rotation.y,
        pointerRef.current.x * 0.65 + t * 0.22,
        4,
        dt
      );
      groupRef.current.rotation.x = THREE.MathUtils.damp(
        groupRef.current.rotation.x,
        pointerRef.current.y * 0.35 + Math.sin(t * 0.4) * 0.1,
        4,
        dt
      );
      const bump = 1 + pulseRef.current * 0.16;
      groupRef.current.scale.setScalar(
        THREE.MathUtils.damp(groupRef.current.scale.x, bump, 8, dt)
      );
    }

    if (innerRef.current) {
      innerRef.current.rotation.y -= dt * 0.9;
      innerRef.current.rotation.z += dt * 0.55;
    }

    if (ringOuterRef.current && !offline) {
      ringOuterRef.current.rotation.z += dt * 0.45;
    }

    for (let i = 0; i < HERO_CORE_SATS.length; i++) {
      const s = HERO_CORE_SATS[i];
      const ang = t * s.speed + s.phase;
      const nx = Math.cos(ang) * s.r;
      const nz = Math.sin(ang) * s.r;
      const ny = Math.sin(ang + s.tilt) * 0.55;
      const m = satRefs.current[i];
      if (m) {
        m.position.set(nx, ny, nz);
        m.rotation.x = t + i;
      }
      const bi = i * 6;
      linePositions[bi] = 0;
      linePositions[bi + 1] = 0;
      linePositions[bi + 2] = 0;
      linePositions[bi + 3] = nx;
      linePositions[bi + 4] = ny;
      linePositions[bi + 5] = nz;
    }

    if (linesRef.current) {
      (linesRef.current.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Translucent Holographic Crystal Icosahedron */}
      <mesh>
        <icosahedronGeometry args={[1.05, 0]} />
        <meshPhysicalMaterial
          color="#0F1D32"
          metalness={0.35}
          roughness={0.12}
          transparent
          opacity={0.32}
          emissive={accent}
          emissiveIntensity={0.22}
          clearcoat={1}
          depthWrite={false}
        />
      </mesh>
      {/* Wireframe Lattice */}
      <mesh scale={1.08}>
        <icosahedronGeometry args={[1.05, 0]} />
        <meshBasicMaterial color={accent} wireframe transparent opacity={0.42} />
      </mesh>
      {/* Inner Silicon Die */}
      <mesh ref={innerRef}>
        <octahedronGeometry args={[0.45, 0]} />
        <meshStandardMaterial
          color="#0F172A"
          metalness={0.95}
          roughness={0.14}
          emissive={accent}
          emissiveIntensity={1.6 + pulseRef.current * 1.4}
        />
      </mesh>
      {/* Inner Sovereign Ring */}
      <mesh rotation={[-Math.PI / 3.1, -0.25, 0]}>
        <torusGeometry args={[1.45, 0.012, 12, 80]} />
        <meshBasicMaterial color={accent} transparent opacity={offline ? 0.95 : 0.55} />
      </mesh>
      {/* Outer Cloud Ring */}
      <mesh ref={ringOuterRef} rotation={[Math.PI / 2.4, 0.3, 0]}>
        <torusGeometry args={[2.18, 0.012, 12, 88]} />
        <meshBasicMaterial
          color={offline ? "#F43F5E" : "#65CFE5"}
          transparent
          opacity={offline ? 0.35 : 0.55}
        />
      </mesh>
      {/* Orbiting Satellites */}
      {HERO_CORE_SATS.map((s, i) => (
        <mesh
          key={i}
          ref={(el) => {
            satRefs.current[i] = el;
          }}
        >
          <octahedronGeometry args={[0.095, 0]} />
          <meshStandardMaterial
            color="#0F172A"
            emissive={offline ? "#F0A35D" : s.color}
            emissiveIntensity={1.5}
          />
        </mesh>
      ))}
      <lineSegments ref={linesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={HERO_CORE_SATS.length * 2}
            array={linePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial color={accent} transparent opacity={0.32} />
      </lineSegments>
    </group>
  );
};

/**
 * HeroOmniStage: 3-Mode interactive Hero Centerpiece.
 * Switch live above the fold between:
 * 1) Holographic Aerospace Portrait Monolith + orbiting CircularText ring + WebGL2 Orb aura
 * 2) Full Interactive WebGL2 Quantum Energy Orb with telemetry readouts
 * 3) Live Embedded Three.js Sovereign 3D Compute Core
 */
export const HeroOmniStage: React.FC<HeroOmniStageProps> = ({
  traits,
  onOpenPalette,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const { isPlugPulled, isOffline, displayMode } = useWorldStore();
  const [mode, setMode] = useState<HeroStageMode>("portrait");
  const [pulseCount, setPulseCount] = useState(0);
  const [glError, setGlError] = useState(false);
  const pointerRef = useRef({ x: 0, y: 0 });
  const disconnected = isPlugPulled || isOffline;

  const orbColors = disconnected
    ? ["#F0A35D", "#D6B56E", "#F43F5E"]
    : ["#39D0BD", "#65CFE5", "#79A9ED"];

  const accent = disconnected ? "#F0A35D" : "#39D0BD";

  useEffect(() => {
    if (displayMode === "fast" && mode !== "portrait") {
      setMode("portrait");
    }
  }, [displayMode, mode]);

  return (
    <div className="relative flex flex-col items-end w-[410px]">
      {/* Top Floating Mode Switcher Pill */}
      <div className="relative z-30 mb-3 inline-flex items-center gap-1 p-1 rounded-full obsidian-glass-strong border border-[rgba(145,161,181,0.22)] shadow-[0_12px_32px_-8px_rgba(0,0,0,0.85)]">
        {STAGE_TABS.map((tab) => {
          const Icon = tab.icon;
          const active = mode === tab.id;
          const disabled = tab.id !== "portrait" && displayMode === "fast";
          return (
            <button
              key={tab.id}
              type="button"
              disabled={disabled}
              data-cursor={tab.label.toUpperCase()}
              onClick={() => {
                proceduralAudio.tick();
                setMode(tab.id);
              }}
              className={`relative inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                active ? "text-[#070C15] font-bold" : "text-[#91A1B5] hover:text-[#F1F5F9]"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="heroStageTabPill"
                  transition={
                    shouldReduceMotion
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 440, damping: 30 }
                  }
                  className="absolute inset-0 rounded-full"
                  style={{
                    backgroundColor: accent,
                    boxShadow: `0 0 18px -4px ${accent}`,
                  }}
                />
              )}
              <Icon className="relative z-10 w-3 h-3" />
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Main 390x450 Holographic Stage Viewport */}
      <div className="relative w-[390px] h-[450px]">
        {/* Ambient WebGL2 Orb Aura Halo Behind Portrait Mode */}
        {!shouldReduceMotion && displayMode === "experience" && mode === "portrait" && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-24 z-0 opacity-45"
          >
            <Orb
              colors={orbColors}
              size={0.78}
              glow={0.95}
              wobble={0.35}
              speed={0.45}
              followCursor={false}
              opacity={0.72}
              dpr={1}
            />
          </div>
        )}

        {/* Draggable Orbiting CircularText Telemetry Ring (Top-Left Corner Satellite) */}
        {!shouldReduceMotion && mode === "portrait" && (
          <div className="hidden xl:block absolute -top-12 -left-16 z-30 pointer-events-auto">
            <CircularText
              text="SYSTEMS · APPLIED AI · OFFLINE-FIRST · "
              spinDuration={24}
              onHover="speedUp"
              size={112}
              fontSize={8}
              fontWeight={700}
              letterSpacing={2}
              color={accent}
              ring
              ringColor={disconnected ? "rgba(240,163,93,0.22)" : "rgba(57,208,189,0.24)"}
              draggable
            >
              <div className="w-8 h-8 rounded-full bg-[#070C15]/95 border border-white/15 flex items-center justify-center shadow-lg">
                <Sparkles className="w-3.5 h-3.5" style={{ color: accent }} />
              </div>
            </CircularText>
          </div>
        )}

        {/* Floating Spec Telemetry Satellites (Left Edge of Stage) */}
        {mode === "portrait" && (
          <div className="hidden xl:flex flex-col gap-2 absolute top-1/2 -translate-y-1/2 -left-[74px] z-30 pointer-events-none">
            {[
              { label: "PAISE MATH", val: "0 DRIFT", color: "#F0A35D" },
              { label: "ESC/POS", val: "240ms", color: "#D6B56E" },
              { label: "VAULT", val: "AES-256", color: "#79A9ED" },
            ].map((chip, idx) => (
              <motion.div
                key={chip.label}
                initial={shouldReduceMotion ? false : { opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.35 + idx * 0.1, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="px-2.5 py-1.5 rounded-xl bg-[#070C15]/92 border border-[rgba(145,161,181,0.2)] backdrop-blur-md shadow-[0_12px_28px_-8px_rgba(0,0,0,0.9)]"
              >
                <div className="text-[7px] font-mono tracking-[0.18em] text-[#687B92]">
                  {chip.label}
                </div>
                <div
                  className="text-[10px] font-mono font-bold tabular-nums leading-tight"
                  style={{ color: chip.color }}
                >
                  {chip.val}
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Animated Stage Switcher */}
        <AnimatePresence mode="wait">
          {mode === "portrait" && (
            <motion.div
              key="stage-portrait"
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96, rotateY: -8 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, rotateY: 8 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10"
            >
              <PortraitTelemetryFrame traits={traits} onOpenPalette={onOpenPalette} />
            </motion.div>
          )}

          {mode === "orb" && (
            <motion.div
              key="stage-orb"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => {
                proceduralAudio.shockwave();
                setPulseCount((c) => c + 1);
              }}
              data-cursor="PULSE ORB"
              className="relative z-10 w-[390px] h-[450px] rounded-2xl border border-[rgba(145,161,181,0.22)] bg-[#070C15]/92 overflow-hidden tech-frame specular-edge shadow-[0_32px_84px_-28px_rgba(0,0,0,0.95)] cursor-pointer flex flex-col justify-between"
            >
              {/* Full-Stage Interactive WebGL2 Energy Orb */}
              <div className="absolute inset-0">
                <Orb
                  colors={orbColors}
                  size={0.78}
                  glow={1.1}
                  wobble={0.5}
                  highlight={1.0}
                  speed={0.75}
                  hoverIntensity={0.85}
                  rotateOnHover
                  followCursor
                  clickPulse
                  opacity={0.96}
                  dpr={1.5}
                />
              </div>

              <div className="relative z-10 p-4 flex items-center justify-between text-[10px] font-mono">
                <span className="px-2.5 py-1 rounded-full bg-[#070C15]/80 border border-white/15 text-[#F1F5F9]">
                  WEBGL2 // QUANTUM ORB
                </span>
                <span
                  className="px-2.5 py-1 rounded-full bg-[#070C15]/80 border"
                  style={{ borderColor: `${accent}66`, color: accent }}
                >
                  {disconnected ? "OFFLINE" : "LIVE"}
                </span>
              </div>

              {/* Center Focal Metric */}
              <div className="pointer-events-none relative z-10 text-center px-6">
                <div className="text-[10px] font-mono uppercase tracking-[0.26em] text-[#CBD5E1]/80">
                  Sovereign Core
                </div>
                <div className="mt-1 font-heading text-3xl font-bold text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.8)]">
                  {disconnected ? "Local 100%" : "Synced"}
                </div>
                <div className="mt-1 text-[10px] font-mono text-[#91A1B5]">
                  Hover to distort · Click to pulse
                </div>
              </div>

              <div className="relative z-10 p-4 flex items-center justify-between text-[10px] font-mono text-[#91A1B5]">
                <span>64-BIT · SQLCIPHER · TEE</span>
                <span className="tabular-nums" style={{ color: accent }}>
                  PULSE #{String(pulseCount).padStart(2, "0")}
                </span>
              </div>
            </motion.div>
          )}

          {mode === "core" && (
            <motion.div
              key="stage-core"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              onMouseMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                pointerRef.current.x = ((e.clientX - r.left) / r.width - 0.5) * 2;
                pointerRef.current.y = ((e.clientY - r.top) / r.height - 0.5) * 2;
              }}
              onMouseLeave={() => {
                pointerRef.current.x = 0;
                pointerRef.current.y = 0;
              }}
              onClick={() => {
                proceduralAudio.shockwave();
                setPulseCount((c) => c + 1);
              }}
              data-cursor="ORBIT & PULSE"
              className="relative z-10 w-[390px] h-[450px] rounded-2xl border border-[rgba(145,161,181,0.22)] bg-[radial-gradient(ellipse_at_center,rgba(57,208,189,0.12),rgba(7,12,21,0.98)_72%)] overflow-hidden tech-frame specular-edge shadow-[0_32px_84px_-28px_rgba(0,0,0,0.95)] cursor-pointer flex flex-col justify-between"
            >
              <div className="absolute inset-0">
                {!glError ? (
                  <Canvas
                    camera={{ position: [0, 0.25, 6.6], fov: 40 }}
                    dpr={[1, 1.5]}
                    gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
                    onError={() => setGlError(true)}
                  >
                    <ambientLight intensity={0.5} />
                    <directionalLight position={[4, 5, 5]} intensity={1.9} color="#F1F5F9" />
                    <pointLight position={[-4, -2, 3]} intensity={2.6} color={accent} />
                    <pointLight position={[3, 2, -2]} intensity={1.6} color="#65CFE5" />
                    <Suspense fallback={null}>
                      <HeroThreeCore
                        offline={disconnected}
                        pulseCount={pulseCount}
                        pointerRef={pointerRef}
                      />
                    </Suspense>
                  </Canvas>
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-xs font-mono text-[#91A1B5]">
                    WebGL unavailable
                  </div>
                )}
              </div>

              <div className="pointer-events-none relative z-10 p-4 flex items-center justify-between text-[10px] font-mono">
                <span className="px-2.5 py-1 rounded-full bg-[#070C15]/80 border border-white/15 text-[#F1F5F9]">
                  THREE.JS // 3D CORE
                </span>
                <span
                  className="px-2.5 py-1 rounded-full bg-[#070C15]/80 border"
                  style={{ borderColor: `${accent}66`, color: accent }}
                >
                  {disconnected ? "CLOUD STALLED" : "MESH OK"}
                </span>
              </div>

              <div className="pointer-events-none relative z-10 p-4 flex items-center justify-between text-[10px] font-mono text-[#91A1B5]">
                <span>Move to orbit · Click to pulse</span>
                <span className="tabular-nums" style={{ color: accent }}>
                  PULSE #{String(pulseCount).padStart(2, "0")}
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
