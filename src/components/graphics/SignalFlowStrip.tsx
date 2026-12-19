"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Smartphone,
  Workflow,
  Database,
  ShieldCheck,
  Cpu,
  ArrowUpRight,
} from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { RollingNumber } from "@/components/ds/RollingNumber";

interface PipelineStage {
  id: string;
  num: string;
  label: string;
  tech: string;
  summary: string;
  accent: string;
  icon: React.ComponentType<{ className?: string }>;
}

const STAGES: PipelineStage[] = [
  {
    id: "ui",
    num: "01",
    label: "Native UI",
    tech: "Compose · XML · 60fps",
    summary: "Touch-first Android screens with zero cloud spinner blocking for daily shop and legal workflows.",
    accent: "#39D0BD",
    icon: Smartphone,
  },
  {
    id: "state",
    num: "02",
    label: "MVVM State",
    tech: "StateFlow · Coroutines",
    summary: "Unidirectional domain state isolating deterministic 64-bit integer-paise financial arithmetic.",
    accent: "#65CFE5",
    icon: Workflow,
  },
  {
    id: "storage",
    num: "03",
    label: "Local Storage",
    tech: "Room · SQLite WAL",
    summary: "Atomic on-device relational persistence that stays responsive even with zero cellular signal.",
    accent: "#D6B56E",
    icon: Database,
  },
  {
    id: "crypto",
    num: "04",
    label: "Encryption",
    tech: "SQLCipher · AES-256",
    summary: "On-disk database encryption boundaries paired with verified backup and migration checks.",
    accent: "#79A9ED",
    icon: ShieldCheck,
  },
  {
    id: "edge",
    num: "05",
    label: "Edge & Mesh",
    tech: "Keystore · Thermal POS",
    summary: "Hardware-backed Keystore integration, ESC/POS Bluetooth printing, and on-device OCR pipelines.",
    accent: "#F0A35D",
    icon: Cpu,
  },
];

export const SignalFlowStrip: React.FC = () => {
  const [activeId, setActiveId] = useState<string>("ui");
  const shouldReduceMotion = useReducedMotion();
  const active = STAGES.find((s) => s.id === activeId) || STAGES[0];

  return (
    <section
      aria-label="Engineering architecture signal flow"
      className="relative py-8 sm:py-10 px-4 sm:px-6 lg:px-8 max-w-[1280px] 2xl:max-w-[1440px] mx-auto w-full z-10 pointer-events-auto border-t border-[rgba(145,161,181,0.12)]"
    >
      <div className="rounded-2xl bg-[#0C1524] border border-[rgba(145,161,181,0.16)] p-4 sm:p-6 space-y-5 overflow-hidden">
        {/* Top Row: Label + Live Rolling Telemetry */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-[#39D0BD]">
            <span className="relative flex h-2 w-2">
              {!shouldReduceMotion && (
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#39D0BD] opacity-60" />
              )}
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#39D0BD]" />
            </span>
            <span>Interactive System Signal Flow</span>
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

        {/* Interactive 5-Node Signal Pipeline (2+2+1 Full Bento on Phones, 5-Col on Desktop) */}
        <div className="relative grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
          {STAGES.map((stage, idx) => {
            const Icon = stage.icon;
            const isActive = stage.id === active.id;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setActiveId(stage.id)}
                className={`relative p-3 rounded-xl border text-left transition-colors cursor-pointer overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#39D0BD] active:scale-[0.98] ${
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
                    className="absolute inset-0 rounded-xl bg-[#132238] border"
                    style={{ borderColor: `${stage.accent}80` }}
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

        {/* Animated Signal Trace Readout Bar */}
        <div className="relative pt-3 border-t border-[rgba(145,161,181,0.12)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          {!shouldReduceMotion && (
            <motion.span
              aria-hidden="true"
              className="pointer-events-none absolute -top-px left-0 h-[1.5px] w-28"
              style={{
                background: `linear-gradient(90deg, transparent, ${active.accent}, transparent)`,
              }}
              animate={{ x: ["-20%", "380%"] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: "linear" }}
            />
          )}

          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
              transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.18 }}
              className="text-xs sm:text-sm font-sans text-[#91A1B5] max-w-3xl leading-relaxed"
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

          <Link
            href="/atlas"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-[#39D0BD] hover:text-[#65CFE5] transition-colors flex-shrink-0"
          >
            <span>Open Atlas</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
};
