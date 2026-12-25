"use client";

import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { motion, useReducedMotion } from "framer-motion";
import { Layers, Power, Radio, Rotate3d, Sparkles } from "lucide-react";
import { useWorldStore } from "@/store/useWorldStore";
import { proceduralAudio } from "@/lib/proceduralAudio";
import { createGlassSlabMaterial } from "@/components/canvas/shaders/glassSlabMaterial";
import { ShockwaveShader } from "@/components/canvas/shaders/shockwaveRingMaterial";

const LAYERS = [
  { id: 1, name: "Compose UI", spec: "60fps Native", edge: "#39D0BD" },
  { id: 2, name: "UDF State", spec: "64-bit Paise", edge: "#65CFE5" },
  { id: 3, name: "Room WAL", spec: "<4ms Local", edge: "#D6B56E" },
  { id: 4, name: "SQLCipher", spec: "AES-256 Page", edge: "#79A9ED" },
  { id: 5, name: "StrongBox", spec: "TEE Keystore", edge: "#F0A35D" },
];

const SWARM_DEF = [
  { radius: 1.9, speed: 0.45, phase: 0.0, tilt: 0.35, color: "#39D0BD" },
  { radius: 2.15, speed: -0.34, phase: 1.25, tilt: -0.45, color: "#65CFE5" },
  { radius: 2.35, speed: 0.28, phase: 2.4, tilt: 0.25, color: "#D6B56E" },
  { radius: 1.75, speed: -0.52, phase: 3.15, tilt: 0.6, color: "#79A9ED" },
  { radius: 2.45, speed: 0.24, phase: 4.3, tilt: -0.25, color: "#F0A35D" },
  { radius: 2.0, speed: -0.4, phase: 5.2, tilt: 0.15, color: "#39D0BD" },
];

interface CoreSceneProps {
  exploded: boolean;
  isOffline: boolean;
  focusedLayer: number | null;
  pulseSignal: number;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}

const NeuralMonolithScene: React.FC<CoreSceneProps> = ({
  exploded,
  isOffline,
  focusedLayer,
  pulseSignal,
  pointerRef,
}) => {
  const rootRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Group>(null);
  const dieRef = useRef<THREE.Mesh>(null);
  const cloudRingRef = useRef<THREE.Mesh>(null);
  const stackRef = useRef<THREE.Group>(null);
  const nodeRefs = useRef<(THREE.Mesh | null)[]>([]);
  const linesRef = useRef<THREE.LineSegments>(null);
  const shockRef = useRef(0);
  const lastPulseRef = useRef(0);

  const linePositions = useMemo(() => new Float32Array(SWARM_DEF.length * 6), []);

  const slabMaterials = useMemo(
    () =>
      LAYERS.map((l) =>
        createGlassSlabMaterial({
          baseColor: "#0C1524",
          edgeColor: l.edge,
          cipherColor: l.edge,
        })
      ),
    []
  );

  const shockMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: THREE.UniformsUtils.clone(ShockwaveShader.uniforms),
        vertexShader: ShockwaveShader.vertexShader,
        fragmentShader: ShockwaveShader.fragmentShader,
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
      }),
    []
  );

  useEffect(() => {
    return () => {
      slabMaterials.forEach((m) => m.dispose());
      shockMaterial.dispose();
    };
  }, [slabMaterials, shockMaterial]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    if (pulseSignal !== lastPulseRef.current) {
      lastPulseRef.current = pulseSignal;
      shockRef.current = 0.02;
    }

    // Gentle pointer parallax on root rig
    if (rootRef.current) {
      rootRef.current.rotation.y = THREE.MathUtils.damp(
        rootRef.current.rotation.y,
        pointerRef.current.x * 0.45,
        3.5,
        dt
      );
      rootRef.current.rotation.x = THREE.MathUtils.damp(
        rootRef.current.rotation.x,
        pointerRef.current.y * 0.25,
        3.5,
        dt
      );
    }

    // Core morphs cleanly when exploded
    if (coreRef.current) {
      const targetScale = exploded ? 0.52 : 1.0;
      const s = THREE.MathUtils.damp(coreRef.current.scale.x, targetScale, 5, dt);
      coreRef.current.scale.setScalar(s);
      coreRef.current.rotation.y += dt * (isOffline ? 0.4 : 0.24);
      coreRef.current.rotation.x = Math.sin(t * 0.4) * 0.14;
      coreRef.current.visible = s > 0.58 || !exploded;
    }

    if (dieRef.current) {
      dieRef.current.rotation.y -= dt * 0.65;
      dieRef.current.rotation.z += dt * 0.42;
    }

    if (cloudRingRef.current && !isOffline) {
      cloudRingRef.current.rotation.z += dt * 0.35;
    }

    // Orbiting swarm satellites & mesh edges
    for (let i = 0; i < SWARM_DEF.length; i++) {
      const d = SWARM_DEF[i];
      const ang = t * d.speed + d.phase;
      const nx = Math.cos(ang) * d.radius;
      const nz = Math.sin(ang) * d.radius;
      const ny = Math.sin(ang + d.tilt) * 0.6;
      const mesh = nodeRefs.current[i];
      if (mesh) {
        mesh.position.set(nx, ny, nz);
        mesh.rotation.x = t * 0.8 + i;
        mesh.rotation.y = t * 0.6;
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

    // Exploded 5-Layer GLSL Glass Stack
    if (stackRef.current) {
      stackRef.current.visible = exploded;
      if (exploded) {
        stackRef.current.rotation.y = Math.sin(t * 0.28) * 0.28 - 0.35;
        stackRef.current.children.forEach((slab, idx) => {
          const isFocused = focusedLayer === idx + 1;
          const targetY = (2 - idx) * 0.46;
          const targetZ = isFocused ? 0.52 : 0;
          const targetScale = isFocused ? 1.12 : 1.0;
          slab.position.y = THREE.MathUtils.damp(slab.position.y, targetY, 5.5, dt);
          slab.position.z = THREE.MathUtils.damp(slab.position.z, targetZ, 5.5, dt);
          const sc = THREE.MathUtils.damp(slab.scale.x, targetScale, 5.5, dt);
          slab.scale.setScalar(sc);
        });
        slabMaterials.forEach((mat, idx) => {
          mat.uniforms.uTime.value = t;
          const isSweep = idx === 3 || focusedLayer === idx + 1;
          mat.uniforms.uEncryptionSweep.value = isSweep ? ((t * 0.42 + idx * 0.25) % 1.0) : 0;
        });
      }
    }

    // Shockwave expansion
    shockMaterial.uniforms.uColor.value.set(activeColor);
    if (shockRef.current > 0) {
      shockRef.current += dt * 1.15;
      shockMaterial.uniforms.uRadius.value = shockRef.current;
      if (shockRef.current > 0.72) {
        shockRef.current = 0;
        shockMaterial.uniforms.uRadius.value = 0;
      }
    }
  });

  const activeColor = isOffline ? "#F0A35D" : "#39D0BD";

  return (
    <group ref={rootRef}>
      <group ref={coreRef}>
        {/* Translucent Holographic Crystal Icosahedron */}
        <mesh>
          <icosahedronGeometry args={[1.15, 0]} />
          <meshPhysicalMaterial
            color="#0F1D32"
            metalness={0.35}
            roughness={0.12}
            transparent
            opacity={0.3}
            emissive={activeColor}
            emissiveIntensity={0.22}
            clearcoat={1}
            depthWrite={false}
          />
        </mesh>

        {/* Holographic Lattice Shell */}
        <mesh scale={1.06}>
          <icosahedronGeometry args={[1.15, 0]} />
          <meshBasicMaterial color={activeColor} wireframe transparent opacity={0.34} />
        </mesh>

        {/* Inner Sovereign Silicon Die */}
        <mesh ref={dieRef}>
          <octahedronGeometry args={[0.5, 0]} />
          <meshStandardMaterial
            color="#0F172A"
            metalness={0.95}
            roughness={0.15}
            emissive={activeColor}
            emissiveIntensity={isOffline ? 1.85 : 1.05}
          />
        </mesh>

        {/* Inner Sovereign Ring */}
        <mesh rotation={[-Math.PI / 3, -0.22, 0]}>
          <torusGeometry args={[1.58, 0.011, 14, 96]} />
          <meshBasicMaterial
            color={isOffline ? "#F0A35D" : "#39D0BD"}
            transparent
            opacity={isOffline ? 0.9 : 0.45}
          />
        </mesh>

        {/* Outer Cloud Link Ring (stalls & turns crimson when Kill Switch triggered) */}
        <mesh ref={cloudRingRef} rotation={[Math.PI / 2.5, 0.3, 0]}>
          <torusGeometry args={[2.52, 0.011, 14, 96]} />
          <meshBasicMaterial
            color={isOffline ? "#F43F5E" : "#65CFE5"}
            transparent
            opacity={isOffline ? 0.32 : 0.55}
          />
        </mesh>

        {/* Swarm Nodes */}
        {SWARM_DEF.map((n, i) => (
          <mesh
            key={i}
            ref={(el) => {
              nodeRefs.current[i] = el;
            }}
          >
            <octahedronGeometry args={[0.1, 0]} />
            <meshStandardMaterial
              color="#0F172A"
              emissive={isOffline ? "#F0A35D" : n.color}
              emissiveIntensity={1.25}
              metalness={0.85}
              roughness={0.18}
            />
          </mesh>
        ))}

        {/* Dynamic Vector Dependency Lines */}
        <lineSegments ref={linesRef}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={SWARM_DEF.length * 2}
              array={linePositions}
              itemSize={3}
            />
          </bufferGeometry>
          <lineBasicMaterial
            color={activeColor}
            transparent
            opacity={isOffline ? 0.42 : 0.24}
          />
        </lineSegments>
      </group>

      {/* Exploded 5-Layer Holographic Frosted Glass Stack */}
      <group ref={stackRef} visible={false} rotation={[0.38, -0.35, 0]}>
        {slabMaterials.map((mat, idx) => (
          <mesh key={idx} material={mat} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[2.1, 2.1]} />
          </mesh>
        ))}
      </group>

      {/* Shockwave Floor Plane */}
      <mesh position={[0, -1.78, 0]} rotation={[-Math.PI / 2, 0, 0]} material={shockMaterial}>
        <planeGeometry args={[9.5, 9.5]} />
      </mesh>
    </group>
  );
};

/**
 * Dedicated Interactive 3D Sovereign Compute Core showcase section.
 */
export const InteractiveMonolithStage: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const { isPlugPulled, isOffline, togglePlug, displayMode } = useWorldStore();
  const [exploded, setExploded] = useState(false);
  const [focusedLayer, setFocusedLayer] = useState<number | null>(2);
  const [pulseCount, setPulseCount] = useState(0);
  const [hasError, setHasError] = useState(false);
  const [inView, setInView] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [mobileWebGL, setMobileWebGL] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      (entries) => setInView(entries.some((e) => e.isIntersecting)),
      { rootMargin: "120px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const disconnected = isPlugPulled || isOffline;

  const firePulse = () => {
    proceduralAudio.shockwave();
    setPulseCount((c) => c + 1);
  };

  if (displayMode === "fast" || shouldReduceMotion) return null;

  return (
    <section
      ref={sectionRef}
      id="monolith-core"
      aria-label="Interactive 3D Sovereign Compute Core"
      className="relative py-8 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-[1280px] 2xl:max-w-[1440px] mx-auto w-full z-10 pointer-events-auto border-t border-[rgba(145,161,181,0.12)]"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative rounded-3xl border border-[rgba(145,161,181,0.2)] bg-[#0C1524]/85 backdrop-blur-xl overflow-hidden tech-frame specular-edge"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left: Interactive Telemetry & Controls */}
          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6 border-b lg:border-b-0 lg:border-r border-[rgba(145,161,181,0.14)]">
            <div>
              <div className="inline-flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.2em] text-[#39D0BD] mb-2">
                <Rotate3d className="w-3.5 h-3.5" />
                <span>03 // WebGL Compute Core</span>
              </div>
              <h2 className="swiss-heading font-heading font-bold text-[#F1F5F9]">
                Sovereign Compute Monolith.
              </h2>
              <p className="mt-3 text-xs sm:text-sm text-[#91A1B5] font-sans leading-relaxed">
                Click the 3D core to fire a floor shockwave shader, explode the 5-layer GLSL glass architecture stack, or sever the cloud ring to prove offline continuity.
              </p>
            </div>

            {/* Interactive Controls */}
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  data-cursor={exploded ? "ASSEMBLE" : "EXPLODE"}
                  onClick={() => {
                    proceduralAudio.shockwave();
                    setExploded((e) => !e);
                  }}
                  className={`py-2.5 px-3 rounded-xl border font-mono text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                    exploded
                      ? "bg-[#39D0BD] border-[#39D0BD] text-[#070C15]"
                      : "bg-[#070C15] border-[rgba(145,161,181,0.22)] hover:border-[#39D0BD]/60 text-[#F1F5F9]"
                  }`}
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span>{exploded ? "Assemble Core" : "Explode Stack"}</span>
                </button>

                <button
                  type="button"
                  data-cursor="PULSE"
                  onClick={firePulse}
                  className="py-2.5 px-3 rounded-xl border bg-[#070C15] border-[rgba(145,161,181,0.22)] hover:border-[#65CFE5]/60 text-[#F1F5F9] font-mono text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <Radio className="w-3.5 h-3.5 text-[#65CFE5]" />
                  <span>Fire Shockwave</span>
                </button>
              </div>

              <button
                type="button"
                data-cursor={disconnected ? "RECONNECT" : "CUT CLOUD"}
                onClick={() => {
                  togglePlug();
                  firePulse();
                }}
                className={`w-full py-2.5 px-4 rounded-xl border font-mono text-xs font-bold uppercase tracking-wider flex items-center justify-between transition-all cursor-pointer ${
                  disconnected
                    ? "bg-[#F0A35D]/20 border-[#F0A35D]/70 text-[#F0A35D]"
                    : "bg-[#070C15] border-[#F43F5E]/35 hover:border-[#F43F5E]/70 text-[#F1F5F9] hover:text-[#F43F5E]"
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <Power className="w-3.5 h-3.5" />
                  <span>{disconnected ? "Cloud Severed — Restore" : "Pull the Plug (Test Offline)"}</span>
                </span>
                <span className="text-[10px]">
                  {disconnected ? "LOCAL OK" : "LIVE"}
                </span>
              </button>

              {/* Layer Selector Pills when exploded */}
              <div className="pt-2 flex flex-wrap gap-1.5">
                {LAYERS.map((layer) => {
                  const active = focusedLayer === layer.id && exploded;
                  return (
                    <button
                      key={layer.id}
                      type="button"
                      onClick={() => {
                        proceduralAudio.tick();
                        if (!exploded) setExploded(true);
                        setFocusedLayer(layer.id);
                      }}
                      className={`px-2.5 py-1 rounded-md border text-[10px] font-mono transition-all cursor-pointer ${
                        active
                          ? "bg-[#132238] text-[#F1F5F9]"
                          : "bg-[#070C15] border-[rgba(145,161,181,0.16)] text-[#91A1B5] hover:text-[#F1F5F9]"
                      }`}
                      style={active ? { borderColor: layer.edge, color: layer.edge } : undefined}
                    >
                      L{layer.id} · {layer.name}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Live 3D WebGL Canvas */}
          <div
            onMouseMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              pointerRef.current.x = ((e.clientX - r.left) / r.width - 0.5) * 2;
              pointerRef.current.y = ((e.clientY - r.top) / r.height - 0.5) * 2;
            }}
            onMouseLeave={() => {
              pointerRef.current.x = 0;
              pointerRef.current.y = 0;
            }}
            onClick={firePulse}
            data-cursor="PULSE CORE"
            className="lg:col-span-7 relative min-h-[340px] sm:min-h-[430px] bg-[radial-gradient(ellipse_at_center,rgba(57,208,189,0.08),rgba(7,12,21,0.98)_72%)] cursor-pointer overflow-hidden"
          >
            {/* Corner Telemetry Overlays */}
            <div className="pointer-events-none absolute top-4 left-4 z-10 flex items-center gap-2 text-[10px] font-mono">
              <span className="px-2.5 py-1 rounded-full bg-[#070C15]/85 border border-white/15 text-[#F1F5F9] inline-flex items-center gap-1.5">
                <Sparkles className="w-3 h-3 text-[#39D0BD]" />
                <span>{exploded ? "5-Layer GLSL Stack" : "Refractive Icosahedron"}</span>
              </span>
            </div>
            <div className="pointer-events-none absolute top-4 right-4 z-10 text-[10px] font-mono">
              <span
                className={`px-2.5 py-1 rounded-full bg-[#070C15]/85 border inline-flex items-center gap-1.5 ${
                  disconnected
                    ? "border-[#F0A35D]/55 text-[#F0A35D]"
                    : "border-[#39D0BD]/40 text-[#39D0BD]"
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    disconnected ? "bg-[#F0A35D] animate-ping" : "bg-[#39D0BD]"
                  }`}
                />
                <span>{disconnected ? "CLOUD STALLED · LOCAL 100%" : "MESH SYNCED"}</span>
              </span>
            </div>

            {isMobile && !mobileWebGL ? (
              <div
                className="w-full h-full min-h-[340px] p-5 flex flex-col justify-between gap-4 bg-[radial-gradient(ellipse_at_center,rgba(57,208,189,0.12),rgba(7,12,21,0.98)_74%)]"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex flex-col gap-2 my-auto pt-8">
                  {LAYERS.map((layer, idx) => {
                    const isFocused = focusedLayer === layer.id && exploded;
                    const offset = exploded ? (idx - 2) * 2 : 0;
                    return (
                      <motion.button
                        key={layer.id}
                        type="button"
                        onClick={() => {
                          proceduralAudio.tick();
                          setExploded(true);
                          setFocusedLayer(layer.id);
                        }}
                        animate={{
                          y: exploded ? offset * 2.5 : 0,
                          scale: isFocused ? 1.03 : 1,
                        }}
                        transition={{ type: "spring", stiffness: 360, damping: 28 }}
                        className="w-full px-3.5 py-2.5 rounded-xl border bg-[#0C1524]/95 flex items-center justify-between text-left active:scale-[0.98]"
                        style={{
                          borderColor: isFocused ? layer.edge : "rgba(145,161,181,0.2)",
                          boxShadow: isFocused ? `0 0 22px -6px ${layer.edge}` : "none",
                        }}
                      >
                        <div className="flex items-center gap-2.5 font-mono">
                          <span
                            className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-[#070C15]"
                            style={{ color: layer.edge }}
                          >
                            L{layer.id}
                          </span>
                          <span className="text-xs font-semibold text-[#F1F5F9]">
                            {layer.name}
                          </span>
                        </div>
                        <span className="text-[10px] font-mono text-[#91A1B5]">
                          {layer.spec}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    proceduralAudio.shockwave();
                    setMobileWebGL(true);
                  }}
                  className="w-full py-2.5 px-4 rounded-xl bg-[#132238] border border-[#39D0BD]/55 text-[#39D0BD] font-mono text-xs font-bold uppercase tracking-wider active:scale-[0.98]"
                >
                  Launch Live 3D WebGL Core
                </button>
              </div>
            ) : !hasError ? (
              <Canvas
                frameloop={inView ? "always" : "demand"}
                camera={{ position: [0, 0.35, 7.25], fov: 38 }}
                dpr={isMobile ? [1, 1.25] : [1, 1.75]}
                gl={{
                  antialias: !isMobile,
                  alpha: true,
                  powerPreference: "high-performance",
                  toneMapping: THREE.ACESFilmicToneMapping,
                }}
                onError={() => setHasError(true)}
              >
                <ambientLight intensity={0.45} />
                <directionalLight position={[5, 6, 5]} intensity={1.8} color="#F1F5F9" />
                <pointLight
                  position={[-4, -2, 3]}
                  intensity={2.4}
                  color={disconnected ? "#F0A35D" : "#39D0BD"}
                />
                <pointLight position={[4, 2, -2]} intensity={1.5} color="#65CFE5" />
                <Suspense fallback={null}>
                  <NeuralMonolithScene
                    exploded={exploded}
                    isOffline={disconnected}
                    focusedLayer={focusedLayer}
                    pulseSignal={pulseCount}
                    pointerRef={pointerRef}
                  />
                </Suspense>
              </Canvas>
            ) : (
              <div className="w-full h-full flex items-center justify-center text-xs font-mono text-[#91A1B5]">
                WebGL context unavailable — use Explode controls to inspect architecture.
              </div>
            )}

            {(!isMobile || mobileWebGL) && (
              <div className="pointer-events-none absolute bottom-4 inset-x-4 flex items-center justify-between text-[10px] font-mono text-[#687B92]">
                <span>Move pointer to orbit · Click to emit shockwave</span>
                <span className="tabular-nums text-[#91A1B5]">
                  PULSE #{String(pulseCount).padStart(2, "0")}
                </span>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </section>
  );
};
