"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  ChevronDown,
  Command,
  Droplets,
  Layers,
  Power,
  SlidersHorizontal,
  Sparkles,
  Sun,
  Terminal,
  Volume2,
  VolumeX,
  Waves,
  Zap,
} from "lucide-react";
import { useWorldStore, type BackdropMode } from "@/store/useWorldStore";
import { proceduralAudio } from "@/lib/proceduralAudio";
import { toast } from "@/components/ds/Toast";

const BACKDROP_OPTIONS: { id: BackdropMode; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "rays", label: "Rays", icon: Sun },
  { id: "beams", label: "Beams", icon: Layers },
  { id: "aurora", label: "Aurora", icon: Waves },
  { id: "topo", label: "Topo", icon: Activity },
];

/**
 * Floating VisionOS-grade Spatial FX Deck & Live Telemetry HUD.
 * Gives visitors instant live control over WebGL2 shaders, fluid ink physics,
 * Sovereign Offline Kill-Switch ("Pull the Plug"), audio visualizer & CLI.
 */
export const SpatialFXDeck: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const {
    displayMode,
    toggleDisplayMode,
    backdropMode,
    setBackdropMode,
    fluidCursorEnabled,
    toggleFluidCursor,
    fxDeckOpen,
    toggleFxDeck,
    setFxDeckOpen,
    isPlugPulled,
    togglePlug,
    soundEnabled,
    toggleSound,
    setPaletteOpen,
    openTerminal,
    achievements,
  } = useWorldStore();

  const [fps, setFps] = useState(60);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    let frames = 0;
    let last = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      frames += 1;
      const elapsed = now - last;
      if (elapsed >= 800) {
        setFps(Math.min(120, Math.round((frames * 1000) / elapsed)));
        frames = 0;
        last = now;
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  if (!mounted) return null;

  const handlePullPlug = () => {
    const nextOffline = !isPlugPulled;
    togglePlug();
    if (nextOffline) {
      toast.success(
        "Cloud link severed — Sovereign Offline",
        "Zero-latency local mode active. Core systems unaffected."
      );
    } else {
      toast.success("Cloud link restored", "Back to hybrid telemetry mode.");
    }
  };

  return (
    <>
    {/* Mobile Floating FX Pill & Slide-Up Control Sheet (< md) */}
    <div className="md:hidden fixed bottom-[calc(5.1rem+env(safe-area-inset-bottom))] right-3.5 z-40 flex flex-col items-end gap-2 pointer-events-auto select-none">
      <AnimatePresence>
        {fxDeckOpen && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="w-[276px] max-w-[calc(100vw-28px)] rounded-2xl obsidian-glass-strong border border-[rgba(145,161,181,0.26)] p-3.5 shadow-[0_24px_60px_rgba(0,0,0,0.92)] tech-frame"
          >
            <div className="flex items-center justify-between pb-2.5 border-b border-[rgba(145,161,181,0.14)]">
              <div className="flex items-center gap-2">
                <span
                  className={`w-2 h-2 rounded-full ${
                    isPlugPulled ? "bg-[#F0A35D] animate-pulse" : "bg-[#39D0BD]"
                  }`}
                />
                <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#F1F5F9] font-bold">
                  Mobile FX Lab
                </span>
              </div>
              <button
                type="button"
                onClick={() => setFxDeckOpen(false)}
                className="p-1 text-[#91A1B5] hover:text-[#F1F5F9]"
                aria-label="Close Mobile FX Lab"
              >
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-1.5 my-2.5 text-[10px] font-mono">
              <div className="px-2 py-1.5 rounded-lg bg-[#070C15]/90 border border-[rgba(145,161,181,0.14)] text-center">
                <div className="text-[8px] text-[#687B92]">FPS</div>
                <div className="text-xs font-bold text-[#39D0BD] tabular-nums">{fps}</div>
              </div>
              <div className="px-2 py-1.5 rounded-lg bg-[#070C15]/90 border border-[rgba(145,161,181,0.14)] text-center">
                <div className="text-[8px] text-[#687B92]">MODE</div>
                <div className="text-xs font-bold text-[#F1F5F9] uppercase">
                  {displayMode === "experience" ? "3D" : "2D"}
                </div>
              </div>
              <div className="px-2 py-1.5 rounded-lg bg-[#070C15]/90 border border-[rgba(145,161,181,0.14)] text-center">
                <div className="text-[8px] text-[#687B92]">BADGE</div>
                <div className="text-xs font-bold text-[#D6B56E] tabular-nums">
                  {achievements.length}/3
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handlePullPlug}
              className={`w-full py-2.5 px-3 rounded-xl border font-mono text-[10px] font-bold uppercase tracking-wider flex items-center justify-between mb-2 active:scale-[0.98] transition-all ${
                isPlugPulled
                  ? "bg-[#F0A35D]/20 border-[#F0A35D]/70 text-[#F0A35D]"
                  : "bg-[#070C15] border-[rgba(244,63,94,0.4)] text-[#F1F5F9]"
              }`}
            >
              <span className="inline-flex items-center gap-1.5">
                <Power className="w-3.5 h-3.5" />
                <span>{isPlugPulled ? "Restore Cloud" : "Pull the Plug"}</span>
              </span>
              <span className="text-[9px] opacity-80">{isPlugPulled ? "OFF" : "SIM"}</span>
            </button>

            <div className="grid grid-cols-2 gap-1.5 mb-2 text-[10px] font-mono">
              <button
                type="button"
                onClick={toggleDisplayMode}
                className="py-2 rounded-lg bg-[#070C15] border border-[rgba(145,161,181,0.18)] text-[#65CFE5] flex items-center justify-center gap-1.5 active:scale-95"
              >
                {displayMode === "experience" ? (
                  <Sparkles className="w-3 h-3" />
                ) : (
                  <Zap className="w-3 h-3" />
                )}
                <span>{displayMode === "experience" ? "Hyper FX" : "Fast 2D"}</span>
              </button>
              <button
                type="button"
                onClick={toggleSound}
                className="py-2 rounded-lg bg-[#070C15] border border-[rgba(145,161,181,0.18)] text-[#91A1B5] flex items-center justify-center gap-1.5 active:scale-95"
              >
                {soundEnabled ? (
                  <Volume2 className="w-3 h-3 text-[#39D0BD]" />
                ) : (
                  <VolumeX className="w-3 h-3" />
                )}
                <span>{soundEnabled ? "Sound" : "Muted"}</span>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-1.5 text-[10px] font-mono">
              <button
                type="button"
                onClick={() => {
                  proceduralAudio.tick();
                  setFxDeckOpen(false);
                  setPaletteOpen(true);
                }}
                className="py-2 rounded-lg bg-[#132238] border border-[rgba(145,161,181,0.2)] text-[#F1F5F9] flex items-center justify-center gap-1.5 active:scale-95"
              >
                <Command className="w-3 h-3 text-[#39D0BD]" />
                <span>Search</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  proceduralAudio.tick();
                  setFxDeckOpen(false);
                  openTerminal();
                }}
                className="py-2 rounded-lg bg-[#132238] border border-[rgba(145,161,181,0.2)] text-[#65CFE5] flex items-center justify-center gap-1.5 active:scale-95"
              >
                <Terminal className="w-3 h-3" />
                <span>CLI</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={toggleFxDeck}
        aria-label="Open Mobile FX Lab"
        className={`inline-flex items-center gap-1.5 px-3 min-h-[38px] rounded-full obsidian-glass-strong border shadow-[0_10px_28px_rgba(0,0,0,0.85)] text-[10px] font-mono font-bold uppercase tracking-wider active:scale-95 transition-all ${
          isPlugPulled
            ? "border-[#F0A35D]/70 text-[#F0A35D]"
            : "border-[#39D0BD]/45 text-[#F1F5F9]"
        }`}
      >
        <SlidersHorizontal
          className={`w-3.5 h-3.5 ${isPlugPulled ? "text-[#F0A35D]" : "text-[#39D0BD]"}`}
        />
        <span>FX</span>
        <span className="tabular-nums text-[9px] text-[#39D0BD]">{fps}</span>
      </button>
    </div>

    <div className="hidden md:flex fixed bottom-5 left-5 z-40 flex-col items-start gap-2.5 pointer-events-auto select-none">
      {/* Expanded Control Panel */}
      <AnimatePresence>
        {fxDeckOpen && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="w-[316px] rounded-2xl obsidian-glass-strong border border-[rgba(145,161,181,0.24)] p-4 shadow-[0_28px_72px_-16px_rgba(0,0,0,0.92)] tech-frame"
          >
            {/* Header */}
            <div className="flex items-center justify-between pb-3 border-b border-[rgba(145,161,181,0.14)]">
              <div className="flex items-center gap-2">
                <span
                  className={`w-2 h-2 rounded-full ${
                    isPlugPulled
                      ? "bg-[#F0A35D] shadow-[0_0_10px_#F0A35D] animate-pulse"
                      : "bg-[#39D0BD] shadow-[0_0_10px_#39D0BD]"
                  }`}
                />
                <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#F1F5F9] font-bold">
                  FX &amp; Telemetry Deck
                </span>
              </div>
              <button
                type="button"
                onClick={() => setFxDeckOpen(false)}
                className="p-1 rounded-md text-[#91A1B5] hover:text-[#F1F5F9] hover:bg-white/[0.06] cursor-pointer"
                aria-label="Collapse FX Deck"
              >
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Live FPS & Achievements Bar */}
            <div className="grid grid-cols-3 gap-2 my-3 text-[10px] font-mono">
              <div className="px-2.5 py-2 rounded-lg bg-[#070C15]/90 border border-[rgba(145,161,181,0.14)]">
                <div className="text-[#687B92] uppercase">FPS</div>
                <div className="text-sm font-bold text-[#39D0BD] tabular-nums">{fps}</div>
              </div>
              <div className="px-2.5 py-2 rounded-lg bg-[#070C15]/90 border border-[rgba(145,161,181,0.14)]">
                <div className="text-[#687B92] uppercase">Mode</div>
                <div className="text-sm font-bold text-[#F1F5F9] uppercase">
                  {displayMode === "experience" ? "3D FX" : "2D"}
                </div>
              </div>
              <div className="px-2.5 py-2 rounded-lg bg-[#070C15]/90 border border-[rgba(145,161,181,0.14)]">
                <div className="text-[#687B92] uppercase">Badges</div>
                <div className="text-sm font-bold text-[#D6B56E] tabular-nums">
                  {achievements.length}/3
                </div>
              </div>
            </div>

            {/* WebGL2 Shader Backdrop Switcher */}
            <div className="space-y-2 mb-3">
              <div className="text-[9px] font-mono uppercase tracking-[0.16em] text-[#91A1B5]">
                WebGL2 Atmosphere
              </div>
              <div className="grid grid-cols-4 gap-1.5">
                {BACKDROP_OPTIONS.map((opt) => {
                  const Icon = opt.icon;
                  const active = backdropMode === opt.id && displayMode === "experience";
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        if (displayMode === "fast") toggleDisplayMode();
                        setBackdropMode(opt.id);
                      }}
                      className={`flex flex-col items-center gap-1 py-2 px-1 rounded-lg border text-[10px] font-mono transition-all cursor-pointer ${
                        active
                          ? "bg-[#132238] border-[#39D0BD]/70 text-[#39D0BD] shadow-[0_0_16px_-6px_rgba(57,208,189,0.5)]"
                          : "bg-[#070C15]/80 border-[rgba(145,161,181,0.14)] text-[#91A1B5] hover:text-[#F1F5F9] hover:border-[rgba(145,161,181,0.3)]"
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Interactive Toggles */}
            <div className="grid grid-cols-2 gap-2 mb-3">
              <button
                type="button"
                onClick={toggleFluidCursor}
                className={`flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-lg border text-[10px] font-mono transition-colors cursor-pointer ${
                  fluidCursorEnabled && displayMode === "experience"
                    ? "bg-[#39D0BD]/15 border-[#39D0BD]/55 text-[#39D0BD]"
                    : "bg-[#070C15]/80 border-[rgba(145,161,181,0.14)] text-[#91A1B5] hover:text-[#F1F5F9]"
                }`}
              >
                <Droplets className="w-3.5 h-3.5" />
                <span>Fluid Ink</span>
              </button>

              <button
                type="button"
                onClick={toggleDisplayMode}
                className={`flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-lg border text-[10px] font-mono transition-colors cursor-pointer ${
                  displayMode === "experience"
                    ? "bg-[#65CFE5]/15 border-[#65CFE5]/50 text-[#65CFE5]"
                    : "bg-[#070C15]/80 border-[rgba(145,161,181,0.14)] text-[#91A1B5] hover:text-[#F1F5F9]"
                }`}
              >
                {displayMode === "experience" ? (
                  <Sparkles className="w-3.5 h-3.5" />
                ) : (
                  <Zap className="w-3.5 h-3.5" />
                )}
                <span>{displayMode === "experience" ? "Hyper 3D" : "Fast 2D"}</span>
              </button>
            </div>

            {/* Sovereign Kill Switch ("Pull the Plug") */}
            <button
              type="button"
              data-cursor={isPlugPulled ? "RECONNECT" : "KILL CLOUD"}
              onClick={handlePullPlug}
              className={`w-full py-2.5 px-3 rounded-xl border font-mono text-[11px] font-bold uppercase tracking-wider flex items-center justify-between transition-all cursor-pointer ${
                isPlugPulled
                  ? "bg-[#F0A35D]/20 border-[#F0A35D]/70 text-[#F0A35D] shadow-[0_0_24px_-8px_rgba(240,163,93,0.65)]"
                  : "bg-[#070C15] border-[rgba(244,63,94,0.35)] hover:border-[#F43F5E]/75 text-[#F1F5F9] hover:text-[#F43F5E]"
              }`}
            >
              <span className="inline-flex items-center gap-2">
                <Power className="w-3.5 h-3.5" />
                <span>{isPlugPulled ? "Restore Cloud Link" : "Pull the Plug"}</span>
              </span>
              <span className="text-[9px] opacity-80">
                {isPlugPulled ? "OFFLINE" : "SIM"}
              </span>
            </button>

            {/* Quick Action Strip */}
            <div className="mt-3 pt-3 border-t border-[rgba(145,161,181,0.12)] flex items-center justify-between gap-2 text-[10px] font-mono">
              <button
                type="button"
                onClick={toggleSound}
                className="inline-flex items-center gap-1.5 text-[#91A1B5] hover:text-[#39D0BD] cursor-pointer"
              >
                {soundEnabled ? <Volume2 className="w-3.5 h-3.5 text-[#39D0BD]" /> : <VolumeX className="w-3.5 h-3.5" />}
                <span>{soundEnabled ? "Audio On" : "Muted"}</span>
              </button>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    proceduralAudio.tick();
                    setPaletteOpen(true);
                  }}
                  className="inline-flex items-center gap-1 px-2 py-1 rounded bg-[#070C15] border border-[rgba(145,161,181,0.18)] hover:border-[#39D0BD]/50 text-[#91A1B5] hover:text-[#F1F5F9] cursor-pointer"
                >
                  <Command className="w-2.5 h-2.5" />
                  <span>K</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    proceduralAudio.tick();
                    openTerminal();
                  }}
                  className="inline-flex items-center gap-1 px-2 py-1 rounded bg-[#070C15] border border-[rgba(145,161,181,0.18)] hover:border-[#65CFE5]/50 text-[#91A1B5] hover:text-[#65CFE5] cursor-pointer"
                >
                  <Terminal className="w-2.5 h-2.5" />
                  <span>`</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Compact Floating Trigger Pill */}
      <div className="flex items-center gap-1.5 p-1.5 rounded-full obsidian-glass-strong border border-[rgba(145,161,181,0.24)] shadow-[0_12px_36px_-8px_rgba(0,0,0,0.85)]">
        <button
          type="button"
          data-cursor="FX DECK"
          onClick={toggleFxDeck}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full hover:bg-white/[0.06] text-[10px] font-mono text-[#F1F5F9] transition-colors cursor-pointer"
        >
          <SlidersHorizontal
            className={`w-3.5 h-3.5 ${isPlugPulled ? "text-[#F0A35D]" : "text-[#39D0BD]"}`}
          />
          <span className="uppercase tracking-wider font-semibold">FX Lab</span>
          <span className="w-px h-3 bg-white/15" />
          <span className="tabular-nums text-[#39D0BD] font-bold">{fps}</span>
          <span className="text-[#687B92]">fps</span>
        </button>

        {/* Direct Instant Audio Spectrum Indicator */}
        {soundEnabled && !shouldReduceMotion && (
          <div className="flex items-end gap-[2px] h-3.5 px-1.5" aria-hidden="true">
            {[0, 1, 2, 3].map((i) => (
              <motion.span
                key={i}
                animate={{ height: ["28%", "95%", "40%", "80%", "28%"] }}
                transition={{
                  duration: 0.9 + i * 0.17,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="w-[2px] rounded-full bg-[#39D0BD]"
              />
            ))}
          </div>
        )}

        {/* Instant Kill-Switch Quick Button */}
        <button
          type="button"
          data-cursor={isPlugPulled ? "RESTORE" : "OFFLINE"}
          onClick={handlePullPlug}
          title={isPlugPulled ? "Restore Cloud Link" : "Simulate Cloud Outage (Pull the Plug)"}
          className={`w-7 h-7 rounded-full flex items-center justify-center border transition-all cursor-pointer ${
            isPlugPulled
              ? "bg-[#F0A35D]/20 border-[#F0A35D]/70 text-[#F0A35D] shadow-[0_0_14px_-2px_#F0A35D]"
              : "bg-white/[0.03] border-white/15 text-[#91A1B5] hover:border-[#F43F5E]/60 hover:text-[#F43F5E]"
          }`}
        >
          <Power className="w-3 h-3" />
        </button>
      </div>
    </div>
    </>
  );
};
