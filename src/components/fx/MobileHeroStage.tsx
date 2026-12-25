"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Box, Orbit, Power, Radio, ScanFace } from "lucide-react";
import { proceduralAudio } from "@/lib/proceduralAudio";
import { useWorldStore } from "@/store/useWorldStore";
import { toast } from "@/components/ds/Toast";

const Orb = dynamic(() => import("@/components/reactbits/Orb"), { ssr: false });

type MobileTab = "id" | "orb" | "core";

const MOBILE_TABS: { id: MobileTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "id", label: "ID", icon: ScanFace },
  { id: "orb", label: "Orb", icon: Orbit },
  { id: "core", label: "Core", icon: Box },
];

interface MobileHeroStageProps {
  traits: string[];
}

/**
 * Touch-first Holographic Mobile OmniCard (< md / phones).
 * Gives mobile visitors the full craziness above the fold:
 * - ID: Portrait with sweeping radar ring, live telemetry & instant Kill-Switch
 * - Orb: Live WebGL2 Quantum Energy Orb you can tap to pulse (dpr=1 for 60fps mobile)
 * - Core: Pure GPU-composited gyroscopic 3D CSS/SVG Sovereign Core with shockwave rings
 */
export const MobileHeroStage: React.FC<MobileHeroStageProps> = ({ traits }) => {
  const shouldReduceMotion = useReducedMotion();
  const { isPlugPulled, isOffline, togglePlug, displayMode } = useWorldStore();
  const [tab, setTab] = useState<MobileTab>("id");
  const [pulseCount, setPulseCount] = useState(0);
  const [burstKey, setBurstKey] = useState(0);

  const disconnected = isPlugPulled || isOffline;
  const accent = disconnected ? "#F0A35D" : "#39D0BD";
  const orbColors = disconnected
    ? ["#F0A35D", "#D6B56E", "#F43F5E"]
    : ["#39D0BD", "#65CFE5", "#79A9ED"];

  const firePulse = () => {
    proceduralAudio.shockwave();
    setPulseCount((c) => c + 1);
    setBurstKey((k) => k + 1);
  };

  return (
    <div className="md:hidden relative w-full rounded-2xl border border-[rgba(145,161,181,0.2)] bg-[#0C1524]/92 backdrop-blur-xl overflow-hidden shadow-[0_20px_54px_-18px_rgba(0,0,0,0.9)] tech-frame specular-edge">
      {/* Top Spectrum Accent Hairline */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] z-20 transition-colors duration-500"
        style={{
          background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
        }}
      />

      {/* Top Mini Control Bar: Mode Switcher + Live Offline Status */}
      <div className="relative z-20 flex items-center justify-between gap-2 px-3 py-2 border-b border-[rgba(145,161,181,0.12)] bg-[#070C15]/70">
        <div className="inline-flex items-center gap-0.5 p-0.5 rounded-full bg-[#0C1524] border border-white/10">
          {MOBILE_TABS.map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  proceduralAudio.tick();
                  setTab(t.id);
                }}
                className={`relative inline-flex items-center gap-1 px-2.5 min-h-[30px] rounded-full text-[9px] font-mono uppercase tracking-wider transition-colors active:scale-95 ${
                  active ? "text-[#070C15] font-bold" : "text-[#91A1B5]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="mobileHeroTabPill"
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 440, damping: 32 }
                    }
                    className="absolute inset-0 rounded-full"
                    style={{ backgroundColor: accent }}
                  />
                )}
                <Icon className="relative z-10 w-2.5 h-2.5" />
                <span className="relative z-10">{t.label}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => {
            const next = !isPlugPulled;
            togglePlug();
            toast.success(
              next ? "Sovereign Offline Mode" : "Cloud Link Restored",
              next ? "Local systems running 100%." : "Spectrum back to teal."
            );
          }}
          className={`inline-flex items-center gap-1 px-2.5 min-h-[30px] rounded-full border text-[9px] font-mono font-bold uppercase tracking-wider active:scale-95 transition-colors ${
            disconnected
              ? "bg-[#F0A35D]/20 border-[#F0A35D]/60 text-[#F0A35D]"
              : "bg-[#0C1524] border-white/15 text-[#91A1B5]"
          }`}
        >
          <Power className="w-2.5 h-2.5" />
          <span>{disconnected ? "OFFLINE" : "SIM"}</span>
        </button>
      </div>

      {/* Stage Body */}
      <div className="relative min-h-[156px]">
        <AnimatePresence mode="wait">
          {tab === "id" && (
            <motion.div
              key="m-id"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="p-3.5 flex flex-col gap-3"
            >
              <div className="flex items-center gap-3.5">
                {/* Portrait with Sweeping Mini Radar Halo */}
                <div className="relative w-[68px] h-[68px] flex-shrink-0 flex items-center justify-center">
                  {!shouldReduceMotion && (
                    <motion.span
                      aria-hidden="true"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                      className="absolute -inset-1 rounded-2xl border border-dashed"
                      style={{ borderColor: `${accent}66` }}
                    />
                  )}
                  <div
                    className="relative w-16 h-16 rounded-xl overflow-hidden border bg-[#070C15]"
                    style={{ borderColor: `${accent}70` }}
                  >
                    <Image
                      src="/assets/vaidik_hero_portrait.jpg"
                      alt="Vaidik Gandhi"
                      fill
                      sizes="64px"
                      className="object-cover object-top"
                      priority
                    />
                    {/* Scanline */}
                    {!shouldReduceMotion && (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-4 animate-scanline-glide"
                        style={{
                          background: `linear-gradient(180deg, transparent, ${accent}55, transparent)`,
                        }}
                      />
                    )}
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-heading text-sm font-bold text-[#F1F5F9] truncate">
                      Vaidik Gandhi
                    </span>
                    <span
                      className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[8px] font-mono uppercase tracking-wider border flex-shrink-0"
                      style={{
                        borderColor: `${accent}55`,
                        color: accent,
                        backgroundColor: `${accent}18`,
                      }}
                    >
                      <span
                        className="w-1 h-1 rounded-full animate-pulse"
                        style={{ backgroundColor: accent }}
                      />
                      <span>{disconnected ? "LOCAL" : "IST"}</span>
                    </span>
                  </div>
                  <div className="mt-1 flex flex-wrap gap-1 text-[9px] font-mono text-[#CBD5E1]">
                    {traits.slice(0, 3).map((trait) => (
                      <span
                        key={trait}
                        className="px-1.5 py-0.5 rounded-md bg-[#132238]/90 border border-[rgba(145,161,181,0.16)]"
                      >
                        {trait}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Compact Mobile Spec Strip */}
              <div className="grid grid-cols-3 gap-1.5 pt-2.5 border-t border-[rgba(145,161,181,0.12)] font-mono text-center">
                {[
                  { k: "MATH", v: "0 DRIFT", c: "#F0A35D" },
                  { k: "POS", v: "240ms", c: "#D6B56E" },
                  { k: "VAULT", v: "AES-256", c: "#79A9ED" },
                ].map((s) => (
                  <div
                    key={s.k}
                    className="py-1.5 px-1 rounded-lg bg-[#070C15]/85 border border-[rgba(145,161,181,0.14)]"
                  >
                    <div className="text-[7px] text-[#687B92] tracking-[0.16em]">{s.k}</div>
                    <div className="text-[10px] font-bold tabular-nums" style={{ color: s.c }}>
                      {s.v}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {tab === "orb" && (
            <motion.button
              key="m-orb"
              type="button"
              onClick={firePulse}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.22 }}
              className="relative w-full h-[176px] flex flex-col items-center justify-center overflow-hidden bg-[#070C15] active:scale-[0.99] transition-transform"
            >
              {displayMode === "experience" && !shouldReduceMotion && (
                <div className="pointer-events-none absolute inset-0">
                  <Orb
                    colors={orbColors}
                    size={0.86}
                    glow={1.15}
                    wobble={0.55}
                    speed={0.8}
                    hoverIntensity={0.65}
                    clickPulse
                    followCursor={false}
                    opacity={0.95}
                    dpr={1}
                  />
                </div>
              )}
              <div className="relative z-10 text-center pointer-events-none">
                <div className="text-[8px] font-mono uppercase tracking-[0.22em] text-[#CBD5E1]/85">
                  Quantum Shader Orb
                </div>
                <div className="font-heading text-xl font-bold text-white drop-shadow-[0_2px_16px_rgba(0,0,0,0.85)]">
                  {disconnected ? "Local 100%" : "Tap to Pulse"}
                </div>
                <div className="text-[9px] font-mono tabular-nums mt-0.5" style={{ color: accent }}>
                  PULSE #{String(pulseCount).padStart(2, "0")}
                </div>
              </div>
            </motion.button>
          )}

          {tab === "core" && (
            <motion.button
              key="m-core"
              type="button"
              onClick={firePulse}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.22 }}
              className="relative w-full h-[176px] flex items-center justify-between px-4 overflow-hidden bg-[radial-gradient(circle_at_35%_50%,rgba(57,208,189,0.14),rgba(7,12,21,0.98)_70%)] active:scale-[0.99] transition-transform"
            >
              {/* Pure GPU-Composited Gyroscopic Sovereign Core (60fps on every phone!) */}
              <div className="relative w-[124px] h-[124px] flex items-center justify-center flex-shrink-0">
                {/* Expanding Shockwave Burst Ring */}
                {burstKey > 0 && !shouldReduceMotion && (
                  <motion.span
                    key={burstKey}
                    initial={{ scale: 0.3, opacity: 0.9 }}
                    animate={{ scale: 1.9, opacity: 0 }}
                    transition={{ duration: 0.65, ease: "easeOut" }}
                    className="pointer-events-none absolute w-16 h-16 rounded-full border-2"
                    style={{ borderColor: accent }}
                  />
                )}
                <motion.span
                  animate={shouldReduceMotion ? undefined : { rotate: disconnected ? 0 : 360 }}
                  transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 rounded-full border"
                  style={{
                    borderColor: disconnected ? "rgba(244,63,94,0.45)" : "rgba(101,207,229,0.42)",
                    borderStyle: "dashed",
                  }}
                />
                <motion.span
                  animate={shouldReduceMotion ? undefined : { rotate: -360 }}
                  transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-3 rounded-full border"
                  style={{
                    borderColor: `${accent}88`,
                    transform: "rotateX(55deg)",
                  }}
                />
                <motion.span
                  animate={shouldReduceMotion ? undefined : { rotate: 360 }}
                  transition={{ duration: 6.5, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-6 rounded-xl border rotate-45"
                  style={{
                    borderColor: accent,
                    backgroundColor: `${accent}1A`,
                    boxShadow: `0 0 24px ${accent}55`,
                  }}
                />
                <span
                  className="relative w-5 h-5 rounded-md rotate-45 shadow-lg"
                  style={{
                    backgroundColor: accent,
                    boxShadow: `0 0 18px ${accent}`,
                  }}
                />
              </div>

              <div className="text-right font-mono space-y-1.5 min-w-0">
                <div className="inline-flex items-center gap-1 text-[9px] uppercase tracking-wider" style={{ color: accent }}>
                  <Radio className="w-3 h-3" />
                  <span>{disconnected ? "CLOUD CUT" : "MESH OK"}</span>
                </div>
                <div className="font-heading text-base font-bold text-[#F1F5F9]">
                  Sovereign Core
                </div>
                <div className="text-[9px] text-[#91A1B5]">
                  Tap core to emit shockwave
                </div>
                <div className="text-[10px] font-bold tabular-nums" style={{ color: accent }}>
                  PULSE #{String(pulseCount).padStart(2, "0")}
                </div>
              </div>
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
