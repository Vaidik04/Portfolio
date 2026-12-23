"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Command } from "lucide-react";
import TiltedCard from "@/components/reactbits/TiltedCard";
import { proceduralAudio } from "@/lib/proceduralAudio";

interface PortraitTelemetryFrameProps {
  traits: string[];
  onOpenPalette: () => void;
}

const COMPASS_TICKS = Array.from({ length: 36 }, (_, i) => i * 10);

/**
 * Aerospace-grade Orbital Telemetry Portrait Monolith.
 * Features counter-rotating SVG vernier rings, a sweeping radar sector,
 * subtle optical scanline sheen, live azimuth readout, and 3D tilt physics.
 */
export const PortraitTelemetryFrame: React.FC<PortraitTelemetryFrameProps> = ({
  traits,
  onOpenPalette,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [azimuth, setAzimuth] = useState(232);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const id = setInterval(() => {
      setAzimuth((prev) => (prev + 1) % 360);
    }, 900);
    return () => clearInterval(id);
  }, [shouldReduceMotion]);

  return (
    <div className="relative flex items-center justify-end w-[390px] h-[450px]">
      {/* Orbital Precision Vernier & Radar Sweep Rings */}
      {!shouldReduceMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-12 flex items-center justify-center"
        >
          {/* Outer Vernier Tick Ring (Clockwise) */}
          <motion.svg
            viewBox="0 0 480 480"
            animate={{ rotate: 360 }}
            transition={{ duration: 64, repeat: Infinity, ease: "linear" }}
            className="w-[476px] h-[476px] opacity-55"
          >
            <circle
              cx="240"
              cy="240"
              r="228"
              fill="none"
              stroke="rgba(57, 208, 189, 0.2)"
              strokeWidth="1"
              strokeDasharray="4 10"
            />
            {COMPASS_TICKS.map((deg) => {
              const isMajor = deg % 90 === 0;
              const isMid = deg % 30 === 0;
              const r1 = isMajor ? 210 : isMid ? 216 : 221;
              const r2 = 228;
              const rad = (deg * Math.PI) / 180;
              const x1 = 240 + r1 * Math.cos(rad);
              const y1 = 240 + r1 * Math.sin(rad);
              const x2 = 240 + r2 * Math.cos(rad);
              const y2 = 240 + r2 * Math.sin(rad);
              return (
                <line
                  key={deg}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={isMajor ? "#39D0BD" : "rgba(145, 161, 181, 0.28)"}
                  strokeWidth={isMajor ? "1.5" : "0.8"}
                />
              );
            })}
            {/* Orbiting Telemetry Satellites */}
            <circle cx="468" cy="240" r="3.2" fill="#39D0BD" />
            <circle cx="12" cy="240" r="2.2" fill="#65CFE5" />
          </motion.svg>

          {/* Inner Dashed Orbit Ring (Counter-Clockwise) */}
          <motion.svg
            viewBox="0 0 420 420"
            animate={{ rotate: -360 }}
            transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
            className="absolute w-[420px] h-[420px] opacity-40"
          >
            <circle
              cx="210"
              cy="210"
              r="192"
              fill="none"
              stroke="#65CFE5"
              strokeOpacity="0.26"
              strokeWidth="1"
              strokeDasharray="24 14 4 14"
            />
            <circle cx="210" cy="18" r="2.6" fill="#F0A35D" />
          </motion.svg>

          {/* Soft Conic Radar Sweep Halo */}
          <div
            className="absolute w-[420px] h-[420px] rounded-full animate-radar-spin opacity-30"
            style={{
              background:
                "conic-gradient(from 0deg, transparent 0deg, transparent 295deg, rgba(57, 208, 189, 0.16) 352deg, rgba(101, 207, 229, 0.42) 360deg)",
              WebkitMaskImage:
                "radial-gradient(circle, transparent 62%, #000 63%, #000 72%, transparent 73%)",
              maskImage:
                "radial-gradient(circle, transparent 62%, #000 63%, #000 72%, transparent 73%)",
            }}
          />
        </div>
      )}

      {/* Floating External Azimuth Chip (Top-Right) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-3 -right-3 z-30 px-2.5 py-1 rounded-full bg-[#070C15]/95 border border-[#39D0BD]/35 text-[9px] font-mono text-[#39D0BD] tabular-nums shadow-[0_8px_20px_rgba(0,0,0,0.65)] animate-float-gentle"
      >
        AZ {String(azimuth).padStart(3, "0")}° · LOCK
      </div>

      {/* Main 3D Tilted Portrait Monolith */}
      <TiltedCard
        containerHeight={450}
        containerWidth={390}
        imageHeight={450}
        imageWidth={390}
        rotateAmplitude={7}
        scaleOnHover={1.018}
        glare={0.18}
        showTooltip={false}
        radius={16}
        className="relative z-10 w-[390px] h-[450px] rounded-2xl border border-[rgba(145,161,181,0.2)] bg-[#070C15] overflow-hidden shadow-[0_32px_84px_-28px_rgba(0,0,0,0.95),0_0_0_1px_rgba(57,208,189,0.08)]"
      >
        <div
          data-cursor="PORTRAIT"
          className="relative w-[390px] h-[450px] bg-[#0C1524] tech-frame specular-edge"
        >
          <Image
            src="/assets/vaidik_hero_portrait.jpg"
            alt="Vaidik Gandhi studio portrait"
            fill
            sizes="390px"
            className="object-cover object-top"
            priority
          />

          {/* Subtle Optical Scanline Sheen */}
          {!shouldReduceMotion && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-20 z-10 animate-scanline-glide"
              style={{
                background:
                  "linear-gradient(180deg, transparent 0%, rgba(57, 208, 189, 0.14) 52%, rgba(101, 207, 229, 0.28) 98%, transparent 100%)",
              }}
            />
          )}

          {/* Subtle Blueprint Vignette Fade */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[50%] z-10 bg-gradient-to-t from-[#070C15] via-[#070C15]/72 to-transparent"
          />

          {/* Top Corner Micro-Badges */}
          <div className="absolute top-3.5 inset-x-3.5 z-20 flex items-center justify-between gap-2 text-[10px] font-mono">
            <span className="px-2.5 py-1 rounded-full obsidian-glass text-[#F1F5F9]/90 tracking-wider border border-white/10">
              01 // BHOPAL, IN
            </span>
            <button
              type="button"
              data-cursor="SEARCH"
              onClick={() => {
                proceduralAudio.tick();
                onOpenPalette();
              }}
              className="px-2.5 py-1 rounded-full obsidian-glass text-[#F1F5F9]/85 hover:text-[#39D0BD] border border-white/10 hover:border-[#39D0BD]/40 transition-colors inline-flex items-center gap-1 cursor-pointer"
            >
              <Command className="w-2.5 h-2.5" />
              <span>K</span>
            </button>
          </div>

          {/* Inset Bottom Glass Identity Strip */}
          <div className="absolute bottom-3.5 inset-x-3.5 z-20">
            <div className="p-3.5 rounded-xl obsidian-glass-strong border border-[rgba(145,161,181,0.18)]">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div className="font-heading font-bold text-sm text-[#F1F5F9] leading-tight">
                    Vaidik Gandhi
                  </div>
                  <div className="text-[10px] font-mono text-[#91A1B5] mt-0.5">
                    Still early · Building with intent
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-[#39D0BD]/15 border border-[#39D0BD]/35 text-[9px] font-mono text-[#39D0BD] uppercase tracking-wider inline-flex items-center gap-1.5">
                  <span className="relative flex h-1.5 w-1.5">
                    {!shouldReduceMotion && (
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#39D0BD] opacity-75" />
                    )}
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#39D0BD]" />
                  </span>
                  <span>IST</span>
                </span>
              </div>

              <div className="mt-2.5 pt-2.5 border-t border-white/[0.08] flex flex-wrap gap-1.5 text-[10px] font-mono text-[#CBD5E1]">
                {traits.map((trait) => (
                  <span
                    key={trait}
                    className="px-2 py-0.5 rounded bg-[#132238]/80 border border-[rgba(145,161,181,0.16)]"
                  >
                    {trait}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </TiltedCard>
    </div>
  );
};
