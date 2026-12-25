"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Smartphone,
  Workflow,
  Database,
  ShieldCheck,
  Cpu,
  ArrowUpRight,
  Pause,
  Play,
} from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { RollingNumber } from "@/components/ds/RollingNumber";
import { proceduralAudio } from "@/lib/proceduralAudio";

interface PipelineStage {
  id: string;
  num: string;
  label: string;
  tech: string;
  summary: string;
  metric: string;
  metricLabel: string;
  accent: string;
  wave: string;
  icon: React.ComponentType<{ className?: string }>;
}

const STAGES: PipelineStage[] = [
  {
    id: "ui",
    num: "01",
    label: "Native UI",
    tech: "Compose · XML · 60fps",
    summary:
      "Touch-first Android screens with zero cloud spinner blocking for daily shop and legal workflows.",
    metric: "16.6ms",
    metricLabel: "Frame Budget",
    accent: "#39D0BD",
    wave: "M 0 18 Q 18 6, 36 18 T 72 18 T 108 18 T 144 18 T 180 18",
    icon: Smartphone,
  },
  {
    id: "state",
    num: "02",
    label: "MVVM State",
    tech: "StateFlow · Coroutines",
    summary:
      "Unidirectional domain state isolating deterministic 64-bit integer-paise financial arithmetic.",
    metric: "0 paise",
    metricLabel: "Float Drift",
    accent: "#65CFE5",
    wave: "M 0 24 H 20 V 8 H 48 V 24 H 74 V 8 H 104 V 24 H 132 V 8 H 158 V 24 H 180",
    icon: Workflow,
  },
  {
    id: "storage",
    num: "03",
    label: "Local Storage",
    tech: "Room · SQLite WAL",
    summary:
      "Atomic on-device relational persistence that stays responsive even with zero cellular signal.",
    metric: "<4ms",
    metricLabel: "Local Query",
    accent: "#D6B56E",
    wave: "M 0 22 H 22 L 28 8 L 34 22 H 68 L 74 6 L 80 22 H 112 L 118 10 L 124 22 H 154 L 160 8 L 166 22 H 180",
    icon: Database,
  },
  {
    id: "crypto",
    num: "04",
    label: "Encryption",
    tech: "SQLCipher · AES-256",
    summary:
      "On-disk database encryption boundaries paired with verified backup and migration checks.",
    metric: "256-bit",
    metricLabel: "AES-CBC + HMAC",
    accent: "#79A9ED",
    wave: "M 0 16 L 10 9 L 18 25 L 28 6 L 38 22 L 48 11 L 58 26 L 68 8 L 78 21 L 90 10 L 100 24 L 112 7 L 124 23 L 136 9 L 148 22 L 160 11 L 170 20 L 180 16",
    icon: ShieldCheck,
  },
  {
    id: "edge",
    num: "05",
    label: "Edge & Mesh",
    tech: "Keystore · Thermal POS",
    summary:
      "Hardware-backed Keystore integration, ESC/POS Bluetooth printing, and on-device OCR pipelines.",
    metric: "240ms",
    metricLabel: "Thermal Receipt",
    accent: "#F0A35D",
    wave: "M 0 20 C 12 20, 14 6, 26 6 C 38 6, 40 26, 52 26 C 64 26, 68 10, 82 10 C 96 10, 98 22, 112 22 C 126 22, 128 7, 144 7 C 160 7, 162 20, 180 20",
    icon: Cpu,
  },
];

const CYCLE_MS = 3800;

export const SignalFlowStrip: React.FC = () => {
  const [activeId, setActiveId] = useState<string>("ui");
  const [autoCycle, setAutoCycle] = useState<boolean>(true);
  const shouldReduceMotion = useReducedMotion();

  const activeIndex = Math.max(
    0,
    STAGES.findIndex((s) => s.id === activeId)
  );
  const active = STAGES[activeIndex];

  useEffect(() => {
    if (!autoCycle || shouldReduceMotion) return;
    const timer = setInterval(() => {
      setActiveId((prev) => {
        const idx = STAGES.findIndex((s) => s.id === prev);
        return STAGES[(idx + 1) % STAGES.length].id;
      });
    }, CYCLE_MS);
    return () => clearInterval(timer);
  }, [autoCycle, shouldReduceMotion]);

  const busPct = activeIndex * 20 + 10; // centers at 10, 30, 50, 70, 90

  return (
    <section
      id="signal"
      aria-label="Engineering architecture signal flow"
      className="relative py-8 sm:py-10 px-4 sm:px-6 lg:px-8 max-w-[1280px] 2xl:max-w-[1440px] mx-auto w-full z-10 pointer-events-auto border-t border-[rgba(145,161,181,0.12)]"
    >
      <div className="rounded-2xl bg-[#0C1524] border border-[rgba(145,161,181,0.16)] p-4 sm:p-6 space-y-5 overflow-hidden tech-frame specular-edge">
        {/* Top Row: Label + Live Rolling Telemetry + Auto-Cycle Control */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-[10px] font-mono uppercase tracking-widest text-[#39D0BD]">
            <span className="relative flex h-2 w-2">
              {!shouldReduceMotion && (
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#39D0BD] opacity-60" />
              )}
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#39D0BD]" />
            </span>
            <span>Interactive System Signal Flow</span>
            {!shouldReduceMotion && (
              <button
                type="button"
                data-cursor={autoCycle ? "PAUSE" : "PLAY"}
                onClick={() => {
                  proceduralAudio.tick();
                  setAutoCycle((v) => !v);
                }}
                aria-label={autoCycle ? "Pause signal auto-cycle" : "Play signal auto-cycle"}
                className="ml-1 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#132238] border border-[rgba(145,161,181,0.2)] hover:border-[#39D0BD]/50 text-[9px] text-[#91A1B5] hover:text-[#F1F5F9] transition-colors cursor-pointer"
              >
                {autoCycle ? <Pause className="w-2.5 h-2.5" /> : <Play className="w-2.5 h-2.5" />}
                <span>{autoCycle ? "Auto" : "Paused"}</span>
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs font-mono">
            <span className="text-[#91A1B5]">
              <strong className="text-[#F1F5F9]">
                <RollingNumber value={PROJECTS.length} />
              </strong>{" "}
              builds
            </span>
            <span className="text-[#91A1B5]">
              <strong className="text-[#39D0BD]">
                <RollingNumber value={3} />
              </strong>{" "}
              Play Store
            </span>
            <span className="text-[#91A1B5]">
              <strong className="text-[#F0A35D]">0 paise</strong> drift
            </span>
          </div>
        </div>

        {/* Desktop Animated SVG PCB Signal Bus Connecting All 5 Nodes */}
        <div aria-hidden="true" className="hidden lg:block relative h-6 -my-2">
          <svg
            viewBox="0 0 1000 28"
            fill="none"
            preserveAspectRatio="none"
            className="w-full h-full"
          >
            {/* Base Bus Rail */}
            <line
              x1="100"
              y1="14"
              x2="900"
              y2="14"
              stroke="rgba(145,161,181,0.18)"
              strokeWidth="1.5"
            />
            {/* Active Animated Signal Segment */}
            <motion.line
              x1="100"
              y1="14"
              x2="100"
              y2="14"
              initial={{ x2: 100 }}
              animate={{ x2: Math.max(100, busPct * 10) }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 180, damping: 26 }
              }
              stroke={active.accent}
              strokeWidth="2"
              strokeLinecap="round"
            />
            {/* Travelling Photon Pulse */}
            {!shouldReduceMotion && (
              <motion.line
                x1="100"
                y1="14"
                x2="900"
                y2="14"
                stroke={active.accent}
                strokeWidth="2"
                strokeDasharray="16 200"
                className="animate-signal-dash opacity-65"
              />
            )}
            {/* Stage Junction Pins */}
            {STAGES.map((stage, i) => {
              const cx = i * 200 + 100;
              const isReached = i <= activeIndex;
              const isCurrent = i === activeIndex;
              return (
                <g key={stage.id}>
                  <line
                    x1={cx}
                    y1="14"
                    x2={cx}
                    y2="28"
                    stroke={isReached ? stage.accent : "rgba(145,161,181,0.18)"}
                    strokeWidth="1.5"
                  />
                  <circle
                    cx={cx}
                    cy="14"
                    r={isCurrent ? 5 : 3.5}
                    fill="#070C15"
                    stroke={isReached ? stage.accent : "rgba(145,161,181,0.38)"}
                    strokeWidth="1.8"
                  />
                  {isCurrent && !shouldReduceMotion && (
                    <circle
                      cx={cx}
                      cy="14"
                      r="8"
                      fill="none"
                      stroke={stage.accent}
                      strokeOpacity="0.45"
                      strokeWidth="1"
                    >
                      <animate
                        attributeName="r"
                        values="5;12;5"
                        dur="1.8s"
                        repeatCount="indefinite"
                      />
                      <animate
                        attributeName="opacity"
                        values="0.7;0;0.7"
                        dur="1.8s"
                        repeatCount="indefinite"
                      />
                    </circle>
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        {/* Interactive 5-Node Signal Pipeline (2+2+1 Full Bento on Phones, 5-Col on Desktop) */}
        <div className="relative grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
          {STAGES.map((stage, idx) => {
            const Icon = stage.icon;
            const isActive = stage.id === active.id;
            return (
              <button
                key={stage.id}
                type="button"
                data-cursor={`STAGE ${stage.num}`}
                onClick={() => {
                  proceduralAudio.tick();
                  setActiveId(stage.id);
                  setAutoCycle(false);
                }}
                className={`relative p-3 min-h-[68px] rounded-xl border text-left transition-colors cursor-pointer overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#39D0BD] active:scale-[0.98] ${
                  idx === 4 ? "col-span-2 sm:col-span-1" : ""
                } ${
                  isActive
                    ? "border-transparent text-[#F1F5F9]"
                    : "bg-[#070C15] border-[rgba(145,161,181,0.14)] text-[#91A1B5] hover:border-[rgba(145,161,181,0.34)] hover:text-[#F1F5F9]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="signalStageActive"
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 400, damping: 32 }
                    }
                    className="absolute inset-0 rounded-xl bg-[#132238] border shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                    style={{ borderColor: `${stage.accent}85` }}
                  />
                )}
                {/* Auto-Cycle Fill Bar */}
                {isActive && autoCycle && !shouldReduceMotion && (
                  <motion.span
                    key={`progress-${active.id}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: CYCLE_MS / 1000, ease: "linear" }}
                    className="absolute bottom-0 inset-x-0 h-[2px] origin-left z-20"
                    style={{ backgroundColor: stage.accent }}
                  />
                )}
                <div className="relative z-10 flex items-center justify-between gap-2 mb-1.5">
                  <span
                    className="text-[10px] font-mono font-bold tabular-nums"
                    style={{ color: isActive ? stage.accent : "#708198" }}
                  >
                    {stage.num}
                  </span>
                  <span style={{ color: isActive ? stage.accent : "#708198" }}>
                    <Icon className="w-3.5 h-3.5" />
                  </span>
                </div>
                <div className="relative z-10 text-xs font-heading font-bold truncate">
                  {stage.label}
                </div>
                <div className="relative z-10 text-[10px] font-mono text-[#708198] truncate mt-0.5">
                  {stage.tech}
                </div>
              </button>
            );
          })}
        </div>

        {/* Animated Signal Trace Readout Bar + Live Stage Oscilloscope */}
        <div className="relative pt-4 border-t border-[rgba(145,161,181,0.12)] grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          {!shouldReduceMotion && (
            <motion.span
              aria-hidden="true"
              className="pointer-events-none absolute -top-px left-0 h-[1.5px] w-32"
              style={{
                background: `linear-gradient(90deg, transparent, ${active.accent}, transparent)`,
              }}
              animate={{ x: ["-20%", "780%"] }}
              transition={{ duration: 3.1, repeat: Infinity, ease: "linear" }}
            />
          )}

          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.2 }}
                className="text-xs sm:text-sm font-sans text-[#91A1B5] leading-relaxed"
              >
                <strong
                  className="font-mono text-xs uppercase tracking-wider mr-2"
                  style={{ color: active.accent }}
                >
                  {active.num} · {active.label}:
                </strong>
                <span>{active.summary}</span>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Live Stage Waveform Oscilloscope + Spec Metric */}
          <div className="lg:col-span-5 flex items-center justify-between lg:justify-end gap-4">
            <div className="flex items-center gap-3 px-3 py-1.5 rounded-xl bg-[#070C15] border border-[rgba(145,161,181,0.16)]">
              <svg
                aria-hidden="true"
                viewBox="0 0 180 32"
                fill="none"
                className="w-24 sm:w-28 h-7"
              >
                <line
                  x1="0"
                  y1="16"
                  x2="180"
                  y2="16"
                  stroke="rgba(145,161,181,0.14)"
                  strokeWidth="1"
                  strokeDasharray="2 4"
                />
                <AnimatePresence mode="wait">
                  <motion.path
                    key={active.id}
                    d={active.wave}
                    stroke={active.accent}
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={shouldReduceMotion ? false : { pathLength: 0, opacity: 0.3 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  />
                </AnimatePresence>
              </svg>
              <div className="text-right font-mono leading-tight border-l border-[rgba(145,161,181,0.14)] pl-3">
                <div
                  className="text-xs font-bold tabular-nums"
                  style={{ color: active.accent }}
                >
                  {active.metric}
                </div>
                <div className="text-[9px] text-[#687B92] uppercase tracking-wider">
                  {active.metricLabel}
                </div>
              </div>
            </div>

            <Link
              href="/atlas"
              data-cursor="ATLAS"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-[#39D0BD] hover:text-[#65CFE5] transition-colors flex-shrink-0 whitespace-nowrap"
            >
              <span>Open Atlas</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
