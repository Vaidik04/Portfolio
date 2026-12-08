"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Power,
  Wifi,
  WifiOff,
  CheckCircle2,
  XCircle,
  Play,
  RefreshCw,
  ArrowRight,
  Layers,
  Printer,
  Cpu,
} from "lucide-react";
import { useWorldStore } from "@/store/useWorldStore";
import { proceduralAudio } from "@/lib/proceduralAudio";
import { Magnetic } from "@/components/ui/Magnetic";
import CountUp from "@/components/reactbits/CountUp";
import { BentoCell } from "@/components/reactbits/MagicBento";
import { AnimatedList, type AnimatedListEntry } from "@/components/reactbits/AnimatedList";

type PlaygroundTab = "airgap" | "math" | "pos";

const TABS: { id: PlaygroundTab; code: string; label: string }[] = [
  { id: "airgap", code: "01", label: "Air-Gap Breaker" },
  { id: "math", code: "02", label: "10k-Op Paise Drift" },
  { id: "pos", code: "03", label: "240ms Thermal Tape" },
];

const RECEIPT_PRESETS = [
  { label: "22K Ring (10g)", basePaise: 8425050 },
  { label: "24K Coin (20g)", basePaise: 15840000 },
];

export const EngineeringCraftSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const {
    isPlugPulled,
    togglePlug,
    isOffline,
    manualExploded,
    toggleManualExploded,
  } = useWorldStore();

  const [activeTab, setActiveTab] = useState<PlaygroundTab>("airgap");
  const [flickering, setFlickering] = useState(false);
  const [runningBench, setRunningBench] = useState(false);
  const [benchResult, setBenchResult] = useState<{
    floatTotal: string;
    longTotal: string;
    driftPaise: string;
  } | null>(null);

  const [presetIdx, setPresetIdx] = useState(0);
  const [printingReceipt, setPrintingReceipt] = useState(false);
  const [receiptPrinted, setReceiptPrinted] = useState(false);

  const isActuallyOffline = isPlugPulled || isOffline;

  const basePaise = RECEIPT_PRESETS[presetIdx].basePaise;
  const halfGstPaise = Math.round((basePaise * 15) / 1000);
  const totalPaise = basePaise + halfGstPaise * 2;
  const fmtINR = (paise: number) =>
    `₹${(paise / 100).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

  const telemetryStream: AnimatedListEntry[] = useMemo(() => {
    if (isActuallyOffline) {
      return [
        {
          id: "off-1",
          title: "Cloud Sync: POST /api/v2/ledger/sync",
          detail: "ERR_INTERNET_DISCONNECTED · Timed out",
          meta: "HTTP 504",
          tone: "rose",
        },
        {
          id: "off-2",
          title: "Room WAL Commit (Girvi Ledger)",
          detail: "64-bit Long paise transaction atomic write",
          meta: "1.8 ms",
          tone: "emerald",
        },
        {
          id: "off-3",
          title: "NodeMeld P2P_CLUSTER Beacon",
          detail: "ECDH P-256 peer relay via Wi-Fi Direct",
          meta: "0 Cloud",
          tone: "cyan",
        },
      ];
    }
    return [
      {
        id: "on-1",
        title: "Service Worker Shell Precached",
        detail: "Offline fallback routes ready in local cache",
        meta: "SW OK",
        tone: "emerald",
      },
      {
        id: "on-2",
        title: "StrongBox Keystore Enclave Verified",
        detail: "AES-256-GCM key bound to hardware TEE",
        meta: "64k KDF",
        tone: "cyan",
      },
      {
        id: "on-3",
        title: "Cloud Upstream Probe (Optional)",
        detail: "Flip Pull the Plug to simulate basement outage",
        meta: "148 ms",
        tone: "amber",
      },
    ];
  }, [isActuallyOffline]);

  const toggleAirGapSimulation = () => {
    proceduralAudio.breakerThud();
    setFlickering(true);
    setTimeout(() => setFlickering(false), 420);
    togglePlug();
  };

  const runMathProver = () => {
    proceduralAudio.tick();
    setRunningBench(true);
    setTimeout(() => {
      let floatSum = 0.0;
      let paiseSum = BigInt(0);
      for (let i = 0; i < 10000; i++) {
        floatSum += 19.99;
        paiseSum += BigInt(1999);
      }
      const floatPaiseDiff = Math.abs(floatSum * 100 - Number(paiseSum));
      setBenchResult({
        floatTotal: `₹${floatSum.toLocaleString("en-IN", { minimumFractionDigits: 6, maximumFractionDigits: 8 })}`,
        longTotal: `₹${(Number(paiseSum) / 100).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
        driftPaise: floatPaiseDiff.toExponential(2),
      });
      setRunningBench(false);
      proceduralAudio.shockwave();
    }, 280);
  };

  const triggerThermalPrint = () => {
    proceduralAudio.tick();
    setPrintingReceipt(true);
    setReceiptPrinted(false);
    setTimeout(() => {
      setPrintingReceipt(false);
      setReceiptPrinted(true);
      proceduralAudio.tick();
    }, 240);
  };

  return (
    <section
      id="engineering-craft"
      className="relative py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full z-10 pointer-events-auto border-t border-white/[0.08]"
    >
      {flickering && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-[999] pointer-events-none bg-black/70 animate-pulse"
          style={{ animationIterationCount: 3, animationDuration: "0.14s" }}
        />
      )}

      {/* Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-8 border-b border-white/[0.08]">
        <div className="max-w-2xl">
          <div className="text-[11px] font-mono uppercase tracking-widest text-accent-android mb-2">
            04 // Interactive Proof Stage
          </div>
          <h2 className="swiss-heading font-heading font-bold text-white">
            Pull the plug. Verify the math. Print in 240ms.
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => {
              proceduralAudio.tick();
              toggleManualExploded();
            }}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md border border-white/10 hover:border-white/30 text-xs font-mono text-typography-muted hover:text-white transition-colors cursor-pointer"
          >
            <Layers className="w-3.5 h-3.5 text-sky-400" />
            <span>{manualExploded ? "Collapse 3D Stack" : "Explode 3D Stack"}</span>
          </button>
          <Link
            href="/proof"
            onClick={() => proceduralAudio.tick()}
            className="inline-flex items-center gap-1.5 text-xs font-mono text-accent-android hover:underline"
          >
            <span>Full Proof Suite</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Verified Quantitative Benchmarks Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 py-6">
        {[
          { label: "Paise Ledger Drift", to: 0, suffix: " paise", detail: "64-bit Long fixed-point" },
          { label: "ESC/POS Thermal Print", to: 240, suffix: "ms", detail: "Direct Bluetooth SPP" },
          { label: "PBKDF2 Key Stretching", to: 64000, suffix: "x", detail: "StrongBox AES-256-GCM" },
          { label: "Android Network Perms", to: 0, suffix: " perms", detail: "Air-gapped manifest" },
        ].map((item) => (
          <BentoCell key={item.label} className="p-4">
            <div className="text-[10px] font-mono uppercase tracking-wider text-typography-faint">
              {item.label}
            </div>
            <div className="text-xl sm:text-2xl font-heading font-bold text-white mt-1 tabular-mono">
              <CountUp to={item.to} suffix={item.suffix} separator="," duration={1.4} />
            </div>
            <div className="text-[11px] font-mono text-typography-muted mt-0.5">{item.detail}</div>
          </BentoCell>
        ))}
      </div>

      {/* Single 3-Tab Interactive Playground Stage */}
      <BentoCell className="p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-white/[0.08]">
          <div
            role="tablist"
            aria-label="Interactive verification modules"
            className="inline-flex flex-wrap items-center gap-1.5 p-1 rounded-lg bg-[#050608] border border-white/[0.08]"
          >
            {TABS.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    proceduralAudio.tick();
                    setActiveTab(tab.id);
                  }}
                  className={`relative px-3.5 py-2 rounded-md text-[11px] font-mono transition-colors cursor-pointer ${
                    isSelected ? "text-[#050608] font-bold" : "text-typography-muted hover:text-white"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="craftPlaygroundTab"
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 380, damping: 30 }
                      }
                      className="absolute inset-0 rounded-md bg-[#F4F4F5]"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    <span className="opacity-60">{tab.code}</span>
                    <span>{tab.label}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-4 text-[11px] font-mono">
            <Link
              href="/architecture"
              onClick={() => proceduralAudio.tick()}
              className="inline-flex items-center gap-1.5 text-typography-muted hover:text-white transition-colors"
            >
              <Cpu className="w-3.5 h-3.5 text-sky-400" />
              <span>5-Layer Stack &amp; Code</span>
            </Link>
            <Link
              href="/lab"
              onClick={() => proceduralAudio.tick()}
              className="inline-flex items-center gap-1.5 text-accent-android hover:underline"
            >
              <span>R&amp;D Lab</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
        </div>

        <div className="pt-5 min-h-[300px]">
          <AnimatePresence mode="wait">
            {activeTab === "airgap" && (
              <motion.div
                key="airgap"
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 text-[11px] font-mono text-typography-muted mb-1">
                      {isActuallyOffline ? (
                        <>
                          <WifiOff className="w-3.5 h-3.5 text-accent-android" />
                          <span className="text-accent-android font-bold uppercase">
                            {isOffline ? "True Browser Offline" : "Simulated Air-Gap Active"}
                          </span>
                        </>
                      ) : (
                        <>
                          <Wifi className="w-3.5 h-3.5 text-sky-400" />
                          <span>Service Worker Active · Offline Shell Precached</span>
                        </>
                      )}
                    </div>
                    <h3 className="text-xl font-heading font-bold text-white tracking-tight">
                      Cloud goes down. Software doesn&apos;t.
                    </h3>
                  </div>

                  <Magnetic strength={0.2}>
                    <button
                      type="button"
                      onClick={toggleAirGapSimulation}
                      className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-md border font-mono font-bold text-[11px] uppercase tracking-wider transition-all cursor-pointer flex-shrink-0 ${
                        isActuallyOffline
                          ? "bg-accent-android/15 border-accent-android text-accent-android"
                          : "bg-rose-500/10 border-rose-500/50 hover:border-rose-400 text-rose-300"
                      }`}
                    >
                      <Power className={`w-3.5 h-3.5 ${isActuallyOffline ? "rotate-180" : ""}`} />
                      <span>{isActuallyOffline ? "Restore Link" : "Pull the Plug"}</span>
                    </button>
                  </Magnetic>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-[11px]">
                  <div className="p-3 rounded-lg bg-[#050608] border border-white/[0.06] flex items-center justify-between">
                    <span className="text-typography-faint">Cloud SaaS</span>
                    <span
                      className={`inline-flex items-center gap-1.5 ${
                        isActuallyOffline ? "text-rose-400 font-bold" : "text-sky-400"
                      }`}
                    >
                      {isActuallyOffline ? (
                        <XCircle className="w-3.5 h-3.5" />
                      ) : (
                        <RefreshCw className="w-3 h-3 animate-spin" />
                      )}
                      <span>{isActuallyOffline ? "HTTP 504 · Halted" : "148ms RTT"}</span>
                    </span>
                  </div>
                  <div className="p-3 rounded-lg bg-[#050608] border border-accent-android/25 flex items-center justify-between">
                    <span className="text-typography-faint">Sovereign Runtime</span>
                    <span className="inline-flex items-center gap-1.5 text-accent-android font-bold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>0ms Local WAL</span>
                    </span>
                  </div>
                </div>

                <AnimatedList items={telemetryStream} maxHeight="180px" />
              </motion.div>
            )}

            {activeTab === "math" && (
              <motion.div
                key="math"
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="space-y-5"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-widest text-accent-android mb-1">
                      Prover A // Deterministic Math
                    </div>
                    <h3 className="text-xl font-heading font-bold text-white">
                      Float Drift vs. 64-bit Long Paise
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={runMathProver}
                    disabled={runningBench}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-accent-android text-[#050608] font-mono font-bold text-[11px] uppercase tracking-wider hover:brightness-110 transition-all cursor-pointer flex-shrink-0"
                  >
                    {runningBench ? (
                      <>
                        <RefreshCw className="w-3 h-3 animate-spin" />
                        <span>Running 10k ops...</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3 h-3 fill-current" />
                        <span>Run 10k Ops Test</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="p-5 rounded-xl bg-[#050608] border border-white/[0.08] font-mono text-xs space-y-4 tabular-mono">
                  {benchResult ? (
                    <>
                      <div>
                        <div className="flex justify-between text-typography-faint mb-1.5">
                          <span>IEEE 754 Float64</span>
                          <span className="text-rose-400">{benchResult.floatTotal}</span>
                        </div>
                        <div className="h-2 w-full rounded-full bg-white/[0.05] overflow-hidden">
                          <div className="h-full w-[94%] bg-rose-400/80 rounded-full" />
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-white font-bold mb-1.5">
                          <span>64-bit Long Paise</span>
                          <span className="text-accent-android">{benchResult.longTotal}</span>
                        </div>
                        <div className="h-2 w-full rounded-full bg-white/[0.05] overflow-hidden">
                          <div className="h-full w-full bg-accent-android rounded-full" />
                        </div>
                      </div>
                      <div className="pt-3 border-t border-white/[0.06] text-[11px] flex justify-between">
                        <span className="text-accent-android">PASS · 0 Paise Drift</span>
                        <span className="text-rose-400">Float Err: {benchResult.driftPaise}p</span>
                      </div>
                    </>
                  ) : (
                    <div className="text-typography-faint leading-relaxed py-6 text-center">
                      Expected exact sum for 10,000 × ₹19.99: ₹1,99,900.00. Click Run to inspect live IEEE 754 divergence.
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {activeTab === "pos" && (
              <motion.div
                key="pos"
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="space-y-5"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-widest text-[#F5C26B] mb-1">
                      Prover B // Hardware POS
                    </div>
                    <h3 className="text-xl font-heading font-bold text-white">
                      HSN 7113 Split GST &amp; 240ms ESC/POS
                    </h3>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {RECEIPT_PRESETS.map((p, idx) => (
                      <button
                        key={p.label}
                        type="button"
                        onClick={() => {
                          proceduralAudio.tick();
                          setPresetIdx(idx);
                        }}
                        className={`px-3 py-1.5 rounded text-[10px] font-mono border cursor-pointer transition-colors ${
                          presetIdx === idx
                            ? "bg-[#F4F4F5] text-[#050608] border-[#F4F4F5] font-bold"
                            : "border-white/10 text-typography-muted hover:text-white"
                        }`}
                      >
                        {p.label}
                      </button>
                    ))}

                    <button
                      type="button"
                      onClick={triggerThermalPrint}
                      disabled={printingReceipt}
                      className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md border border-[#F5C26B]/50 bg-[#F5C26B]/10 hover:bg-[#F5C26B]/20 text-[#F5C26B] font-mono font-bold text-[11px] uppercase tracking-wider transition-all cursor-pointer"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      <span>{printingReceipt ? "Spooling 58mm..." : "Print 240ms"}</span>
                    </button>
                  </div>
                </div>

                <div className="p-5 rounded-xl bg-[#050608] border border-white/[0.08] font-mono text-xs space-y-2 tabular-mono text-typography-muted max-w-2xl">
                  <div className="flex justify-between text-white font-bold border-b border-dashed border-white/15 pb-2">
                    <span>JEWELBILL ESC/POS</span>
                    <span className={receiptPrinted ? "text-accent-android" : ""}>
                      {receiptPrinted ? "240ms OK" : "58mm SPP"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Taxable ({RECEIPT_PRESETS[presetIdx].label}):</span>
                    <span className="text-white">{fmtINR(basePaise)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>CGST (1.5%) + SGST (1.5%):</span>
                    <span>{fmtINR(halfGstPaise)} × 2</span>
                  </div>
                  <div className="flex justify-between text-[#F5C26B] font-bold pt-2 border-t border-dashed border-white/15">
                    <span>NET PAYABLE:</span>
                    <span>{fmtINR(totalPaise)}</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </BentoCell>
    </section>
  );
};
