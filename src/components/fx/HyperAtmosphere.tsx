"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useReducedMotion } from "framer-motion";
import { useWorldStore } from "@/store/useWorldStore";

// Lazy-load heavy WebGL2 shaders client-side only for instant SSR & zero hydration issues
const SplashCursor = dynamic(() => import("@/components/reactbits/SplashCursor"), { ssr: false });
const LightRays = dynamic(() => import("@/components/reactbits/LightRays"), { ssr: false });
const Beams = dynamic(() => import("@/components/reactbits/Beams"), { ssr: false });
const Aurora = dynamic(() => import("@/components/reactbits/Aurora"), { ssr: false });

/**
 * HyperAtmosphere: Master WebGL2 atmospheric layer & Navier-Stokes fluid trail.
 * Reacts live to:
 * - displayMode ("experience" vs "fast")
 * - backdropMode ("rays" | "beams" | "aurora" | "topo")
 * - fluidCursorEnabled
 * - isPlugPulled / isOffline (shifts shader spectrum from cloud teal to sovereign amber)
 */
export const HyperAtmosphere: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const { displayMode, backdropMode, fluidCursorEnabled, isPlugPulled, isOffline } =
    useWorldStore();
  const [isDesktop, setIsDesktop] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const mq = window.matchMedia("(min-width: 1024px) and (pointer: fine)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  if (!mounted || shouldReduceMotion || displayMode === "fast") return null;

  const isDisconnected = isPlugPulled || isOffline;
  const primaryColor = isDisconnected ? "#F0A35D" : "#39D0BD";
  const secondaryColor = isDisconnected ? "#D6B56E" : "#65CFE5";
  const tertiaryColor = isDisconnected ? "#F43F5E" : "#79A9ED";

  return (
    <>
      {/* Lightweight GPU-Composited Mobile Ambient Horizon Glow */}
      {!isDesktop && (
        <div
          aria-hidden="true"
          className="fixed inset-x-0 top-0 h-[55vh] pointer-events-none z-[1] transition-all duration-700"
          style={{
            background: isDisconnected
              ? "radial-gradient(ellipse 95% 60% at 50% -10%, rgba(240, 163, 93, 0.22), rgba(214, 181, 110, 0.08) 48%, transparent 78%)"
              : "radial-gradient(ellipse 95% 60% at 50% -10%, rgba(57, 208, 189, 0.18), rgba(101, 207, 229, 0.07) 48%, transparent 78%)",
          }}
        />
      )}

      {/* Live WebGL2 Ambient Shader Backdrop */}
      {isDesktop && backdropMode !== "topo" && (
        <div
          aria-hidden="true"
          className="fixed inset-0 pointer-events-none z-[1] overflow-hidden transition-opacity duration-700"
        >
          {backdropMode === "rays" && (
            <LightRays
              raysOrigin="top-center"
              raysColor={primaryColor}
              raysSpeed={0.85}
              lightSpread={0.85}
              rayLength={1.7}
              rayDensity={0.9}
              glow={0.55}
              haze={0.28}
              intensity={0.75}
              fadeDistance={1.0}
              followMouse
              mouseInfluence={0.18}
              clickPulse
              opacity={0.42}
              maxDevicePixelRatio={1.5}
              className="w-full h-full"
            />
          )}

          {backdropMode === "beams" && (
            <Beams
              color={primaryColor}
              beamWidth={2.4}
              rotation={-22}
              speed={1.35}
              waveLength={1.15}
              depth={0.9}
              sharpness={0.62}
              twist={0.28}
              glow={0.85}
              brightness={0.92}
              mouseInteraction
              mouseStrength={0.35}
              opacity={0.36}
              dpr={1.25}
              className="w-full h-full"
            />
          )}

          {backdropMode === "aurora" && (
            <Aurora
              colorStops={[primaryColor, secondaryColor, tertiaryColor]}
              amplitude={1.1}
              blend={0.62}
              speed={0.55}
              height={0.52}
              scale={1.0}
              glow={0.72}
              brightness={0.9}
              layers={2}
              direction="top"
              mouseInteraction
              opacity={0.34}
              dpr={1.25}
              className="w-full h-full"
            />
          )}
        </div>
      )}

      {/* Interactive Navier-Stokes WebGL Fluid Dynamics Cursor Trail */}
      {isDesktop && fluidCursorEnabled && (
        <SplashCursor
          colors={
            isDisconnected
              ? ["#F0A35D", "#D6B56E", "#F43F5E"]
              : ["#39D0BD", "#65CFE5", "#79A9ED"]
          }
          rainbow={false}
          intensity={0.42}
          size={0.2}
          force={4800}
          swirl={28}
          trail={0.94}
          shading={0.45}
          glow={0.35}
          quality="low"
          clickSplash
          intro={false}
          zIndex={3}
        />
      )}
    </>
  );
};
