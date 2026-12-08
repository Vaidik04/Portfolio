"use client";

import React, { useMemo, useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const NODE_COUNT = 84;

function InstancedNodes({ scrollFactor }: { scrollFactor: number }) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const nodes = useMemo(() => {
    const items: { x: number; y: number; z: number; phase: number; speed: number; scale: number }[] = [];
    for (let i = 0; i < NODE_COUNT; i++) {
      const col = i % 12;
      const row = Math.floor(i / 12);
      items.push({
        x: (col - 5.5) * 1.45 + ((i * 17) % 5) * 0.12,
        y: (row - 3) * 1.25 + ((i * 13) % 4) * 0.1,
        z: -((i * 23) % 7) * 0.45,
        phase: i * 0.42,
        speed: 0.35 + (i % 5) * 0.08,
        scale: 0.032 + (i % 3) * 0.012,
      });
    }
    return items;
  }, []);

  useFrame(({ clock, pointer }) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const t = clock.getElapsedTime();

    for (let i = 0; i < NODE_COUNT; i++) {
      const n = nodes[i];
      const wave = Math.sin(t * n.speed + n.phase) * 0.16;
      dummy.position.set(
        n.x + pointer.x * 0.45,
        n.y + wave + pointer.y * 0.35 + scrollFactor * 1.4,
        n.z
      );
      dummy.scale.setScalar(n.scale * (1 + Math.sin(t + n.phase) * 0.18));
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, NODE_COUNT]}>
      <icosahedronGeometry args={[1, 0]} />
      <meshBasicMaterial color="#6C7CFF" transparent opacity={0.45} />
    </instancedMesh>
  );
}

export const Hero3DField: React.FC<{ scrollProgress?: number }> = ({ scrollProgress = 0 }) => {
  const [webglOk, setWebglOk] = useState(true);

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
      if (!gl) setWebglOk(false);
    } catch {
      setWebglOk(false);
    }
  }, []);

  if (!webglOk) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 opacity-75">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 7.5], fov: 48 }}
        gl={{ antialias: false, alpha: true, powerPreference: "low-power" }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener("webglcontextlost", () => setWebglOk(false));
        }}
      >
        <InstancedNodes scrollFactor={scrollProgress} />
      </Canvas>
    </div>
  );
};
