"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  Compass,
  FlaskConical,
  Layers,
  Pause,
  Play,
  Power,
  ShieldCheck,
  Terminal,
  Award,
  Package,
  Wifi,
  WifiOff,
  HardDrive,
} from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { CERTIFICATES } from "@/data/certificates";
import { RollingNumber } from "@/components/ds/RollingNumber";
import { Badge } from "@/components/ds/Badge";
import { IsometricStackDiagram, type IsoLayerSpec } from "@/components/graphics/IsometricStackDiagram";
import { proceduralAudio } from "@/lib/proceduralAudio";
import { useWorldStore } from "@/store/useWorldStore";
import SpotlightCard from "@/components/reactbits/SpotlightCard";

const TX_COUNTS = [100, 1000, 10000, 50000] as const;

type CliKey = "whoami" | "apps" | "stack" | "certs" | "contact";

const CLI_COMMANDS: { key: CliKey; label: string; lines: { text: string; tone?: "accent" | "muted" | "gold" | "blue" }[] }[] = [
  {
    key: "whoami",
    label: "whoami",
    lines: [
      { text: "Vaidik Gandhi — Systems & Android Engineer", tone: "accent" },
      { text: "Base: Bhopal, India (IST · UTC+05:30)", tone: "muted" },
      { text: "Focus: Offline-first ledgers, Applied AI, Web Systems", tone: "muted" },
    ],
  },
  {
    key: "apps",
    label: "apps --live",
    lines: [
      { text: "01  Girvi      com.girvi.app           [AMBER · LEDGER]", tone: "gold" },
      { text: "02  JewelBill  com.jewellery.invoice   [GOLD  · GST POS]", tone: "gold" },
      { text: "03  AdvoKosh   com.vakalat.app         [BLUE  · LEGAL]", tone: "blue" },
    ],
  },
  {
    key: "stack",
    label: "stack",
    lines: [
      { text: "Mobile   Kotlin · Java 17 · Jetpack · Room · SQLCipher", tone: "accent" },
      { text: "Web/AI   Next.js · TypeScript · FastAPI · pgvector", tone: "muted" },
      { text: "Systems  MVVM · UDF · 64-bit Paise · ESC/POS Thermal", tone: "muted" },
    ],
  },
  {
    key: "certs",
    label: "certs",
    lines: [
      { text: `${CERTIFICATES.length} verified records attached with roll IDs & PDFs`, tone: "accent" },
      { text: `${CERTIFICATES.filter((c) => c.category === "nptel").length} NPTEL proctored exams (IIT Ropar, Kharagpur, Madras…)`, tone: "muted" },
      { text: "Inspect full archive → /credentials", tone: "blue" },
    ],
  },
  {
    key: "contact",
    label: "contact",
    lines: [
      { text: "Email    vaidik.gandhi1@gmail.com", tone: "accent" },
      { text: "Web      vaidiktech.app · vaidikratnam.com", tone: "muted" },
      { text: "Status   Open to internships & high-craft builds", tone: "gold" },
    ],
  },
];

const MINI_ISO_LAYERS: IsoLayerSpec[] = [
  { id: 1, label: "L1", name: "Compose UI", tech: "60fps Native", accent: "#39D0BD" },
  { id: 2, label: "L2", name: "UDF State", tech: "StateFlow · Paise", accent: "#65CFE5" },
  { id: 3, label: "L3", name: "Room DB", tech: "SQLite WAL", accent: "#D6B56E" },
  { id: 4, label: "L4", name: "SQLCipher", tech: "AES-256 Page", accent: "#79A9ED" },
  { id: 5, label: "L5", name: "Keystore", tech: "StrongBox TEE", accent: "#F0A35D" },
];

export const EngineeringFlexBento: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const { openTerminal, isPlugPulled, isOffline, togglePlug } = useWorldStore();
  const [txCount, setTxCount] = useState<number>(10000);
  const [streaming, setStreaming] = useState<boolean>(false);
  const [cliKey, setCliKey] = useState<CliKey>("apps");
  const [isoLayer, setIsoLayer] = useState<number | null>(2);
  const disconnected = isPlugPulled || isOffline;

  useEffect(() => {
    if (!streaming || shouldReduceMotion) return;
    const id = setInterval(() => {
      setTxCount((prev) => (prev >= 100000 ? 500 : prev + 1250));
    }, 110);
    return () => clearInterval(id);
  }, [streaming, shouldReduceMotion]);

  // Actual live IEEE-754 float accumulation vs exact 64-bit integer paise math
  const mathProof = useMemo(() => {
    const unitRupee = 19.99;
    const unitPaise = 1999;

    let floatSum = 0;
    let paiseSum = 0;
    for (let i = 0; i < txCount; i++) {
      floatSum += unitRupee;
      paiseSum += unitPaise;
    }

    const expectedRupee = paiseSum / 100;
    const driftAbs = Math.abs(floatSum - expectedRupee);
    const hasDrift = driftAbs > 1e-12;

    return {
      floatStr: floatSum.toFixed(11),
      exactStr: expectedRupee.toLocaleString("en-IN", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }),
      driftStr: driftAbs.toExponential(3),
      hasDrift,
    };
  }, [txCount]);

  const activeCmd = CLI_COMMANDS.find((c) => c.key === cliKey) || CLI_COMMANDS[0];
  const nptelCount = CERTIFICATES.filter((c) => c.category === "nptel").length;

  return (
    <section
      id="workbench"
      aria-label="Interactive engineering proof workbench"
      className="relative py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-[1280px] 2xl:max-w-[1440px] mx-auto w-full z-10 pointer-events-auto border-t border-[rgba(145,161,181,0.12)]"
    >
      {/* Header */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : { duration: 0.44, ease: [0.16, 1, 0.3, 1] }
        }
        className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[rgba(145,161,181,0.12)]"
      >
        <div>
          <div className="text-[11px] font-mono uppercase tracking-widest text-[#39D0BD] mb-2 inline-flex items-center gap-2">
            <span className="w-4 h-[1px] bg-[#39D0BD]" />
            <span>05 // Engineering Workbench</span>
          </div>
          <h2 className="swiss-heading font-heading font-bold text-[#F1F5F9]">
            Don&apos;t just read claims. Test them live.
          </h2>
        </div>

        <Link
          href="/proof"
          data-cursor="PROOF LAB"
          onClick={() => proceduralAudio.tick()}
          className="inline-flex items-center gap-1.5 text-xs font-mono text-[#39D0BD] hover:text-[#65CFE5] transition-colors self-start sm:self-auto"
        >
          <span>Full Proof Lab</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </motion.div>

      {/* Asymmetric 12-Col Precision Bento Grid */}
      <div className="mt-6 sm:mt-8 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
        {/* TILE A (7 Cols): Live IEEE-754 Float Drift vs Integer Paise Engine */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : { duration: 0.45, ease: [0.16, 1, 0.3, 1] }
          }
          className="lg:col-span-7"
        >
          <SpotlightCard
            spotlightColor="rgba(57, 208, 189, 0.16)"
            intensity={0.18}
            borderGlow={0.36}
            className="h-full !rounded-2xl !bg-[#0C1524] border border-[rgba(145,161,181,0.16)] !p-5 sm:!p-6 flex flex-col justify-between gap-5 tech-frame specular-edge"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-[#39D0BD]">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Live In-Browser Arithmetic Check</span>
                </div>
                <h3 className="text-lg sm:text-xl font-heading font-bold text-[#F1F5F9] mt-1.5">
                  Integer-Paise vs. IEEE-754 Float
                </h3>
                <p className="text-xs sm:text-sm text-[#91A1B5] font-sans mt-1 max-w-lg leading-relaxed">
                  Adds <code className="font-mono text-[#F1F5F9] text-[11px] px-1 py-0.5 rounded bg-[#070C15]">₹19.99</code> repeatedly right inside your browser to show why Girvi and JewelBill forbid floats.
                </p>
              </div>
              <Badge status="verified">REPRODUCIBLE</Badge>
            </div>

            {/* Transaction Count Selector + Live Stream Button */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#687B92] mr-1">
                  Entries:
                </span>
                {TX_COUNTS.map((count) => {
                  const active = count === txCount && !streaming;
                  return (
                    <button
                      key={count}
                      type="button"
                      data-cursor={`${count.toLocaleString("en-IN")} TX`}
                      onClick={() => {
                        proceduralAudio.tick();
                        setStreaming(false);
                        setTxCount(count);
                      }}
                      className={`relative px-3 py-1.5 rounded-lg text-[11px] font-mono transition-colors cursor-pointer ${
                        active
                          ? "text-[#070C15] font-bold"
                          : "bg-[#070C15] border border-[rgba(145,161,181,0.16)] text-[#91A1B5] hover:text-[#F1F5F9] hover:border-[#39D0BD]/40"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="txCountPill"
                          transition={
                            shouldReduceMotion
                              ? { duration: 0 }
                              : { type: "spring", stiffness: 420, damping: 32 }
                          }
                          className="absolute inset-0 rounded-lg bg-[#39D0BD]"
                        />
                      )}
                      <span className="relative z-10 tabular-nums">
                        {count.toLocaleString("en-IN")}
                      </span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                data-cursor={streaming ? "PAUSE" : "STREAM"}
                onClick={() => {
                  proceduralAudio.tick();
                  setStreaming((s) => !s);
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-mono uppercase tracking-wider border transition-colors cursor-pointer ${
                  streaming
                    ? "bg-[#F0A35D]/20 border-[#F0A35D]/60 text-[#F0A35D]"
                    : "bg-[#070C15] border-[#39D0BD]/40 text-[#39D0BD] hover:bg-[#132238]"
                }`}
              >
                {streaming ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                <span>{streaming ? `Live ${txCount.toLocaleString("en-IN")}` : "Stream"}</span>
              </button>
            </div>

            {/* Side-by-Side Live Proof Readout */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Float Column */}
              <div className="p-4 rounded-xl bg-[#070C15] border border-[#F0A35D]/35">
                <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-[#F0A35D]">
                  <span className="inline-flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    <span>Standard Float</span>
                  </span>
                  <span>{mathProof.hasDrift ? "DRIFTED" : "OK"}</span>
                </div>
                <div className="mt-2 font-mono text-sm sm:text-base font-bold text-[#F1F5F9] tabular-nums break-all">
                  ₹{mathProof.floatStr}
                </div>
                <div className="mt-1.5 text-[10px] font-mono text-[#F0A35D]/90 tabular-nums">
                  {mathProof.hasDrift ? `Δ err = ${mathProof.driftStr}` : "Δ err = 0"}
                </div>
              </div>

              {/* Exact Paise Column */}
              <div className="p-4 rounded-xl bg-[#070C15] border border-[#39D0BD]/45 shadow-[inset_0_0_24px_-12px_rgba(57,208,189,0.22)]">
                <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-[#39D0BD]">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>64-Bit Long Paise</span>
                  </span>
                  <span>LOCKED</span>
                </div>
                <div className="mt-2 font-mono text-sm sm:text-base font-bold text-[#F1F5F9] tabular-nums">
                  ₹{mathProof.exactStr}
                </div>
                <div className="mt-1.5 text-[10px] font-mono text-[#39D0BD]">
                  Cumulative drift: 0 paise
                </div>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>

        {/* TILE B (5 Cols): Interactive Sovereign Micro-CLI */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : { duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }
          }
          className="lg:col-span-5"
        >
          <div className="h-full rounded-2xl bg-[#070C15] border border-[rgba(145,161,181,0.18)] overflow-hidden flex flex-col justify-between shadow-xl specular-edge">
            {/* Window Header */}
            <div className="px-4 py-3 bg-[#0C1524] border-b border-[rgba(145,161,181,0.14)] flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-2.5 h-2.5 rounded-full bg-[#EF7777]/75 shrink-0" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#F0A35D]/75 shrink-0" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#39D0BD]/75 shrink-0" />
                <span className="ml-1.5 text-[11px] font-mono text-[#91A1B5] truncate">
                  vaidik@bhopal:~
                </span>
              </div>
              <button
                type="button"
                data-cursor="CLI"
                onClick={() => {
                  proceduralAudio.tick();
                  openTerminal();
                }}
                className="text-[10px] font-mono text-[#65CFE5] hover:text-[#F1F5F9] inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Terminal className="w-3 h-3" />
                <span>Full CLI</span>
              </button>
            </div>

            {/* Interactive Output Body */}
            <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4 font-mono text-xs">
              <div className="space-y-3">
                <div className="text-[#91A1B5]">
                  <span className="text-[#39D0BD] mr-2">$</span>
                  <span className="text-[#F1F5F9] font-semibold">{activeCmd.label}</span>
                  {!shouldReduceMotion && (
                    <span className="inline-block w-1.5 h-3.5 bg-[#39D0BD] ml-1.5 align-middle animate-colon-blink" />
                  )}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeCmd.key}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.18 }}
                    className="space-y-1.5 pt-2 border-t border-[rgba(145,161,181,0.12)] text-[11px] leading-relaxed"
                  >
                    {activeCmd.lines.map((line, i) => (
                      <div
                        key={i}
                        className={
                          line.tone === "accent"
                            ? "text-[#39D0BD]"
                            : line.tone === "gold"
                              ? "text-[#D6B56E]"
                              : line.tone === "blue"
                                ? "text-[#79A9ED]"
                                : "text-[#91A1B5]"
                        }
                      >
                        {line.text}
                      </div>
                    ))}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Clickable Command Pills */}
              <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[rgba(145,161,181,0.1)]">
                {CLI_COMMANDS.map((cmd) => {
                  const isActive = cmd.key === cliKey;
                  return (
                    <button
                      key={cmd.key}
                      type="button"
                      onClick={() => {
                        proceduralAudio.tick();
                        setCliKey(cmd.key);
                      }}
                      className={`px-2.5 py-1 rounded-md text-[10px] font-mono border transition-colors cursor-pointer ${
                        isActive
                          ? "bg-[#132238] border-[#39D0BD]/55 text-[#39D0BD]"
                          : "bg-[#0C1524] border-[rgba(145,161,181,0.14)] text-[#91A1B5] hover:text-[#F1F5F9] hover:border-[rgba(145,161,181,0.3)]"
                      }`}
                    >
                      {cmd.key}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>

        {/* TILE C (5 Cols): Interactive 5-Layer Isometric Mini-Stack */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : { duration: 0.45, delay: 0.1, ease: [0.16, 1, 0.3, 1] }
          }
          className="lg:col-span-5"
        >
          <div className="h-full flex flex-col gap-3">
            <IsometricStackDiagram
              layers={MINI_ISO_LAYERS}
              focusedLayer={isoLayer}
              exploded
              onSelectLayer={setIsoLayer}
            />
            <div className="flex items-center justify-between px-1 text-xs font-mono">
              <span className="text-[#91A1B5] inline-flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-[#39D0BD]" />
                <span>
                  {isoLayer
                    ? `Selected: L${isoLayer} · ${MINI_ISO_LAYERS[isoLayer - 1]?.name}`
                    : "Tap any slab to inspect"}
                </span>
              </span>
              <Link
                href="/architecture"
                className="inline-flex items-center gap-1 text-[#39D0BD] hover:text-[#65CFE5]"
              >
                <span>Deep Dive</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </motion.div>

        {/* TILE D (7 Cols): Verified Shipping Metrics & Quick Jumps */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : { duration: 0.45, delay: 0.14, ease: [0.16, 1, 0.3, 1] }
          }
          className="lg:col-span-7"
        >
          <div className="h-full rounded-2xl bg-[#0C1524] border border-[rgba(145,161,181,0.16)] p-5 sm:p-6 flex flex-col justify-between gap-5 specular-edge">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-[10px] font-mono uppercase tracking-widest text-[#91A1B5]">
                Verified Engineering Footprint
              </div>
              <span className="text-[10px] font-mono text-[#687B92]">
                Resolved live from typed registries
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <Link
                href="/projects"
                className="group p-4 rounded-xl bg-[#070C15] border border-[rgba(145,161,181,0.14)] hover:border-[#39D0BD]/45 transition-colors flex flex-col justify-between gap-2"
              >
                <div className="flex items-center justify-between text-[#39D0BD]">
                  <Package className="w-4 h-4" />
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-50 group-hover:opacity-100 transition-opacity" />
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-heading font-bold text-[#F1F5F9] tabular-nums">
                    <RollingNumber value={PROJECTS.length} />
                  </div>
                  <div className="text-[11px] font-mono text-[#91A1B5] mt-0.5">
                    Catalogued Builds
                  </div>
                </div>
              </Link>

              <Link
                href="/projects/girvi"
                className="group p-4 rounded-xl bg-[#070C15] border border-[rgba(145,161,181,0.14)] hover:border-[#F0A35D]/45 transition-colors flex flex-col justify-between gap-2"
              >
                <div className="flex items-center justify-between text-[#F0A35D]">
                  <Compass className="w-4 h-4" />
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-50 group-hover:opacity-100 transition-opacity" />
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-heading font-bold text-[#F1F5F9] tabular-nums">
                    <RollingNumber value={3} />
                  </div>
                  <div className="text-[11px] font-mono text-[#91A1B5] mt-0.5">
                    Live Play Store Apps
                  </div>
                </div>
              </Link>

              <Link
                href="/credentials"
                className="group p-4 rounded-xl bg-[#070C15] border border-[rgba(145,161,181,0.14)] hover:border-[#D6B56E]/45 transition-colors flex flex-col justify-between gap-2"
              >
                <div className="flex items-center justify-between text-[#D6B56E]">
                  <Award className="w-4 h-4" />
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-50 group-hover:opacity-100 transition-opacity" />
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-heading font-bold text-[#F1F5F9] tabular-nums">
                    <RollingNumber value={CERTIFICATES.length} />
                  </div>
                  <div className="text-[11px] font-mono text-[#91A1B5] mt-0.5">
                    Creds ({nptelCount} NPTEL)
                  </div>
                </div>
              </Link>

              <Link
                href="/lab"
                className="group p-4 rounded-xl bg-[#070C15] border border-[rgba(145,161,181,0.14)] hover:border-[#65CFE5]/45 transition-colors flex flex-col justify-between gap-2"
              >
                <div className="flex items-center justify-between text-[#65CFE5]">
                  <FlaskConical className="w-4 h-4" />
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-50 group-hover:opacity-100 transition-opacity" />
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-heading font-bold text-[#F1F5F9] tabular-nums">
                    0 KB
                  </div>
                  <div className="text-[11px] font-mono text-[#91A1B5] mt-0.5">
                    Analytics Trackers
                  </div>
                </div>
              </Link>
            </div>

            <div className="pt-3 border-t border-[rgba(145,161,181,0.12)] flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
              <span className="text-[#91A1B5]">
                Explore system links across domains
              </span>
              <div className="flex flex-wrap items-center gap-3">
                <Link href="/atlas" className="text-[#39D0BD] hover:text-[#65CFE5] inline-flex items-center gap-1">
                  <span>Atlas</span>
                  <ArrowUpRight className="w-3 h-3" />
                </Link>
                <Link href="/lab" className="text-[#91A1B5] hover:text-[#F1F5F9] inline-flex items-center gap-1">
                  <span>R&amp;D Lab</span>
                  <ArrowUpRight className="w-3 h-3" />
                </Link>
                <Link href="/about" className="text-[#91A1B5] hover:text-[#F1F5F9] inline-flex items-center gap-1">
                  <span>About</span>
                  <ArrowUpRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
        {/* TILE E (12 Cols): Live Sovereign Kill-Switch Packet Simulator */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : { duration: 0.45, delay: 0.16, ease: [0.16, 1, 0.3, 1] }
          }
          className="lg:col-span-12"
        >
          <div className="rounded-2xl bg-[#0C1524] border border-[rgba(145,161,181,0.18)] p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6 tech-frame specular-edge">
            <div className="lg:max-w-sm space-y-2">
              <div className="inline-flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-[#39D0BD]">
                {disconnected ? (
                  <WifiOff className="w-3.5 h-3.5 text-[#F0A35D]" />
                ) : (
                  <Wifi className="w-3.5 h-3.5 text-[#39D0BD]" />
                )}
                <span className={disconnected ? "text-[#F0A35D]" : "text-[#39D0BD]"}>
                  {disconnected ? "Cloud Outage Active" : "Global Kill-Switch Sim"}
                </span>
              </div>
              <h3 className="text-lg font-heading font-bold text-[#F1F5F9]">
                Pull the Plug. Watch Local-First Survive.
              </h3>
              <p className="text-xs text-[#91A1B5] font-sans leading-relaxed">
                This switch severs the cloud lane site-wide (including the WebGL2 shader spectrum &amp; 3D monolith core) while local SQLite WAL continues at zero latency.
              </p>
              <button
                type="button"
                data-cursor={disconnected ? "RESTORE" : "KILL CLOUD"}
                onClick={togglePlug}
                className={`mt-2 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border font-mono text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  disconnected
                    ? "bg-[#F0A35D]/20 border-[#F0A35D]/70 text-[#F0A35D]"
                    : "bg-[#070C15] border-[#F43F5E]/40 hover:border-[#F43F5E] text-[#F1F5F9] hover:text-[#F43F5E]"
                }`}
              >
                <Power className="w-3.5 h-3.5" />
                <span>{disconnected ? "Restore Cloud Link" : "Sever Cloud Connection"}</span>
              </button>
            </div>

            {/* Live Dual-Lane Packet Telemetry SVG */}
            <div className="flex-1 rounded-xl bg-[#070C15] border border-[rgba(145,161,181,0.14)] p-4 grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono text-[11px]">
              {/* Cloud Lane */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="text-[#91A1B5]">Cloud API Lane</span>
                  <span className={disconnected ? "text-[#F43F5E]" : "text-[#65CFE5]"}>
                    {disconnected ? "DROPPED · 503" : "42ms RTT"}
                  </span>
                </div>
                <svg viewBox="0 0 260 44" fill="none" className="w-full h-11">
                  <rect x="4" y="10" width="52" height="24" rx="6" fill="#0C1524" stroke="rgba(145,161,181,0.3)" />
                  <text x="30" y="25" textAnchor="middle" fill="#F1F5F9" fontSize="8">APP</text>
                  <line
                    x1="56"
                    y1="22"
                    x2={disconnected ? "128" : "200"}
                    y2="22"
                    stroke={disconnected ? "#F43F5E" : "#65CFE5"}
                    strokeWidth="2"
                    strokeDasharray="5 5"
                  />
                  {disconnected && (
                    <g>
                      <line x1="126" y1="8" x2="142" y2="36" stroke="#F43F5E" strokeWidth="2.5" strokeLinecap="round" />
                      <line x1="142" y1="8" x2="126" y2="36" stroke="#F43F5E" strokeWidth="2.5" strokeLinecap="round" />
                    </g>
                  )}
                  {!disconnected && !shouldReduceMotion && (
                    <circle r="3.5" fill="#65CFE5">
                      <animateMotion dur="1.4s" repeatCount="indefinite" path="M 56 22 L 200 22" />
                    </circle>
                  )}
                  <rect
                    x="200"
                    y="10"
                    width="56"
                    height="24"
                    rx="6"
                    fill="#0C1524"
                    stroke={disconnected ? "#F43F5E" : "#65CFE5"}
                    opacity={disconnected ? 0.4 : 1}
                  />
                  <text x="228" y="25" textAnchor="middle" fill={disconnected ? "#F43F5E" : "#65CFE5"} fontSize="8">
                    CLOUD
                  </text>
                </svg>
              </div>

              {/* Local SQLite WAL Lane */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-[#91A1B5]">
                    <HardDrive className="w-3 h-3 text-[#39D0BD]" />
                    <span>Room SQLite WAL</span>
                  </span>
                  <span className={disconnected ? "text-[#F0A35D]" : "text-[#39D0BD]"}>
                    {disconnected ? "100% LOCAL · <4ms" : "SYNCED · <4ms"}
                  </span>
                </div>
                <svg viewBox="0 0 260 44" fill="none" className="w-full h-11">
                  <rect x="4" y="10" width="52" height="24" rx="6" fill="#0C1524" stroke="#39D0BD" />
                  <text x="30" y="25" textAnchor="middle" fill="#F1F5F9" fontSize="8">APP</text>
                  <line
                    x1="56"
                    y1="22"
                    x2="200"
                    y2="22"
                    stroke={disconnected ? "#F0A35D" : "#39D0BD"}
                    strokeWidth="2.2"
                  />
                  {!shouldReduceMotion && (
                    <circle r="3.5" fill={disconnected ? "#F0A35D" : "#39D0BD"}>
                      <animateMotion dur="0.72s" repeatCount="indefinite" path="M 56 22 L 200 22" />
                    </circle>
                  )}
                  <rect
                    x="200"
                    y="10"
                    width="56"
                    height="24"
                    rx="6"
                    fill="#0C1524"
                    stroke={disconnected ? "#F0A35D" : "#39D0BD"}
                  />
                  <text x="228" y="25" textAnchor="middle" fill={disconnected ? "#F0A35D" : "#39D0BD"} fontSize="8">
                    SQLITE
                  </text>
                </svg>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
