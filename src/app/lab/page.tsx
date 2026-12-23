"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/navbar/Navbar";
import { FooterSection } from "@/sections/FooterSection";
import { LabArchiveSection } from "@/sections/LabArchiveSection";
import { ArrowLeft, Cpu, Play, Radio, Terminal, Volume2, Zap } from "lucide-react";
import { proceduralAudio } from "@/lib/proceduralAudio";
import { BentoCell } from "@/components/reactbits/MagicBento";
import { AnimatedList, type AnimatedListEntry } from "@/components/reactbits/AnimatedList";

type SandboxTab = "nodemeld" | "paise" | "webaudio";

const DAG_NODES = [
  { id: "A", label: "Node-A · Coordinator", role: "Kahn DAG Planner", accent: "#3DDC84" },
  { id: "B", label: "Node-B · Worker", role: "Pre-process & Deskew", accent: "#22D3EE" },
  { id: "C", label: "Node-C · OCR Core", role: "ML Kit Devanagari + Latin", accent: "#79A9ED" },
  { id: "D", label: "Node-D · Ledger", role: "SHA-256 Reassembly", accent: "#F5C26B" },
];

export default function LabPage() {
  const [activeTab, setActiveTab] = useState<SandboxTab>("nodemeld");

  // Sandbox 1: NodeMeld P2P DAG state
  const [dispatchCount, setDispatchCount] = useState(1);
  const [activeNodeIdx, setActiveNodeIdx] = useState(0);
  const [packetLog, setPacketLog] = useState<AnimatedListEntry[]>([
    {
      id: "init-1",
      title: "P2P_CLUSTER Mesh Ready",
      detail: "NSD TCP bound · ECDH P-256 session active",
      meta: "0 Cloud",
      tone: "cyan",
    },
    {
      id: "init-2",
      title: "Kahn DAG Queue Empty",
      detail: "Click Dispatch OCR Job to step leased shards",
      meta: "Idle",
      tone: "neutral",
    },
  ]);

  const dispatchDagJob = () => {
    proceduralAudio.tick();
    const nextJob = dispatchCount + 1;
    const nextNode = (activeNodeIdx + 1) % DAG_NODES.length;
    setDispatchCount(nextJob);
    setActiveNodeIdx(nextNode);
    const node = DAG_NODES[nextNode];
    setPacketLog((prev) => [
      {
        id: `job-${nextJob}`,
        title: `Shard #${String(nextJob).padStart(3, "0")} -> ${node.label}`,
        detail: `${node.role} · AES-256-GCM verified`,
        meta: `${(1.4 + nextNode * 0.7).toFixed(1)} ms`,
        tone: nextNode === 3 ? "emerald" : "cyan",
      },
      ...prev.slice(0, 5),
    ]);
  };

  // Sandbox 2: Live Paise & HSN 7113 GST Calculator
  const [principalInput, setPrincipalInput] = useState("84250.50");
  const parsedRupees = Math.max(0, Number.parseFloat(principalInput) || 0);
  const exactPaise = Math.round(parsedRupees * 100);
  const cgstPaise = Math.round((exactPaise * 15) / 1000);
  const sgstPaise = cgstPaise;
  const totalPaise = exactPaise + cgstPaise + sgstPaise;

  const floatGstEach = parsedRupees * 0.015;
  const floatTotal = parsedRupees + floatGstEach * 2;

  const formatINR = (paise: number) =>
    `₹${(paise / 100).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

  // Sandbox 3: WebAudio Synth Log
  const [lastTone, setLastTone] = useState("Ready — click any synth trigger");
  const triggerSynth = (name: string, fn: () => void) => {
    fn();
    setLastTone(`Synthesized: ${name} (Zero external audio files)`);
  };

  const sandboxTabs: Array<{ id: SandboxTab; label: string; icon: React.ComponentType<{ className?: string }> }> = useMemo(
    () => [
      { id: "nodemeld", label: "01 // NodeMeld P2P DAG", icon: Radio },
      { id: "paise", label: "02 // Live Paise & HSN 7113", icon: Terminal },
      { id: "webaudio", label: "03 // WebAudio Synth", icon: Volume2 },
    ],
    []
  );

  return (
    <div className="min-h-screen bg-bg text-text flex flex-col selection:bg-accent selection:text-accent-on relative">
      <Navbar />

      <main className="relative z-10 flex-1 max-w-6xl mx-auto px-4 sm:px-6 pt-24 sm:pt-28 pb-20 w-full">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-mono text-typography-muted hover:text-accent-android transition-colors mb-6"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Home</span>
        </Link>

        {/* Hero Header */}
        <div className="pb-8 border-b border-white/[0.08]">
          <div className="text-[11px] font-mono uppercase tracking-widest text-accent-android mb-2">
            03 // Interactive R&amp;D Workbench
          </div>
          <h1 className="swiss-display font-heading font-bold text-white">
            The R&amp;D Lab Archive
          </h1>
          <p className="text-typography-muted text-sm sm:text-base max-w-3xl mt-4 font-sans leading-relaxed">
            Test live engineering prototypes directly in the browser: dispatch air-gapped P2P OCR shards, compute exact integer-paise HSN 7113 taxes, or trigger procedural WebAudio synthesis.
          </p>

          {/* Interactive 3-Tab Workbench */}
          <div className="mt-8 rounded-2xl border border-[rgba(145,161,181,0.18)] bg-[#0C1524]/95 overflow-hidden tech-frame specular-edge">
            <div className="flex items-center gap-1 p-2 border-b border-[rgba(145,161,181,0.14)] bg-[#070C15] overflow-x-auto no-scrollbar">
              {sandboxTabs.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      proceduralAudio.tick();
                      setActiveTab(tab.id);
                    }}
                    className={`px-3.5 py-2 rounded-full font-mono text-xs inline-flex items-center gap-2 whitespace-nowrap flex-shrink-0 transition-colors cursor-pointer ${
                      active
                        ? "bg-[#39D0BD] text-[#070C15] font-bold shadow-[0_0_20px_-8px_rgba(57,208,189,0.6)]"
                        : "text-[#91A1B5] hover:text-[#F1F5F9] hover:bg-[#132238]"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="p-5 sm:p-6">
              {activeTab === "nodemeld" && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  <div className="lg:col-span-6 space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <h3 className="text-base font-heading font-bold text-white">
                          Kahn DAG &amp; ECDH P-256 Mesh Topology
                        </h3>
                        <p className="text-xs text-typography-muted font-sans mt-1">
                          Simulate leased OCR shard execution across 4 offline Android peers.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={dispatchDagJob}
                        className="px-3.5 py-2 rounded-md bg-accent-android text-[#050608] font-mono font-bold text-[11px] uppercase tracking-wider inline-flex items-center gap-1.5 flex-shrink-0 hover:brightness-110 cursor-pointer"
                      >
                        <Play className="w-3 h-3 fill-current" />
                        <span>Dispatch Job</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      {DAG_NODES.map((node, idx) => {
                        const isActive = activeNodeIdx === idx;
                        return (
                          <div
                            key={node.id}
                            className={`p-3.5 rounded-xl border font-mono transition-all duration-200 ${
                              isActive
                                ? "bg-[#132238] border-[#39D0BD]/70 shadow-[0_0_24px_-10px_rgba(57,208,189,0.45)] scale-[1.01]"
                                : "bg-[#070C15] border-[rgba(145,161,181,0.14)]"
                            }`}
                          >
                            <div className="flex items-center justify-between text-[10px]">
                              <span style={{ color: node.accent }}>NODE {node.id}</span>
                              <span className={isActive ? "text-accent-android" : "text-typography-faint"}>
                                {isActive ? "ACTIVE" : "READY"}
                              </span>
                            </div>
                            <div className="text-xs font-bold text-white mt-1.5">{node.label}</div>
                            <div className="text-[10px] text-typography-muted mt-0.5">{node.role}</div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="lg:col-span-6">
                    <div className="text-[10px] font-mono uppercase tracking-widest text-typography-faint mb-2">
                      Live Mesh Transport Log
                    </div>
                    <AnimatedList items={packetLog} maxHeight="230px" />
                  </div>
                </div>
              )}

              {activeTab === "paise" && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  <div className="lg:col-span-5 space-y-3">
                    <h3 className="text-base font-heading font-bold text-white">
                      Interactive Paise &amp; HSN 7113 Split GST
                    </h3>
                    <p className="text-xs text-typography-muted font-sans leading-relaxed">
                      Enter any taxable amount in INR to inspect exact integer paise (64-bit Long) vs floating-point rounding.
                    </p>
                    <div>
                      <label htmlFor="lab-principal" className="text-[10px] font-mono uppercase text-typography-faint block mb-1.5">
                        Taxable Principal (INR)
                      </label>
                      <input
                        id="lab-principal"
                        type="number"
                        step="0.01"
                        min="0"
                        value={principalInput}
                        onChange={(e) => setPrincipalInput(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#050608] border border-white/15 font-mono text-sm text-white focus:outline-none focus:border-accent-android"
                      />
                    </div>
                  </div>

                  <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono text-xs tabular-mono">
                    <BentoCell className="p-4">
                      <div className="text-[10px] uppercase text-accent-android mb-2">
                        64-Bit Integer Paise (Exact)
                      </div>
                      <div className="space-y-1.5 text-[11px]">
                        <div className="flex justify-between">
                          <span className="text-typography-faint">Principal (paise):</span>
                          <span className="text-white">{exactPaise.toLocaleString("en-IN")}p</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-typography-faint">CGST 1.5%:</span>
                          <span className="text-white">{formatINR(cgstPaise)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-typography-faint">SGST 1.5%:</span>
                          <span className="text-white">{formatINR(sgstPaise)}</span>
                        </div>
                        <div className="flex justify-between pt-2 border-t border-white/[0.08] font-bold text-accent-android">
                          <span>Net Total:</span>
                          <span>{formatINR(totalPaise)}</span>
                        </div>
                      </div>
                    </BentoCell>

                    <BentoCell className="p-4" accent="rgba(244, 63, 94, 0.16)">
                      <div className="text-[10px] uppercase text-rose-400 mb-2">
                        IEEE 754 Float64 (Unrounded)
                      </div>
                      <div className="space-y-1.5 text-[11px]">
                        <div className="flex justify-between">
                          <span className="text-typography-faint">Raw Float 1.5%:</span>
                          <span className="text-rose-300">{floatGstEach.toFixed(6)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-typography-faint">Raw Total:</span>
                          <span className="text-rose-300">₹{floatTotal.toFixed(6)}</span>
                        </div>
                        <div className="flex justify-between pt-2 border-t border-white/[0.08] font-bold text-rose-400">
                          <span>Sub-paise drift:</span>
                          <span>{Math.abs(floatTotal * 100 - totalPaise).toFixed(4)}p</span>
                        </div>
                      </div>
                    </BentoCell>
                  </div>
                </div>
              )}

              {activeTab === "webaudio" && (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                  <div className="space-y-1.5 max-w-md">
                    <h3 className="text-base font-heading font-bold text-white inline-flex items-center gap-2">
                      <Cpu className="w-4 h-4 text-accent-android" />
                      <span>Zero-Asset Procedural WebAudio Synthesizer</span>
                    </h3>
                    <p className="text-xs text-typography-muted font-sans leading-relaxed">
                      Every tactile sound across this portfolio is synthesized at runtime via WebAudio API oscillators and biquad filters—zero external audio files.
                    </p>
                    <div className="text-[11px] font-mono text-accent-android pt-1">{lastTone}</div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => triggerSynth("Mechanical Tick (880Hz)", () => proceduralAudio.tick())}
                      className="px-4 py-2.5 rounded-lg bg-[#050608] border border-white/15 hover:border-accent-android text-xs font-mono text-white inline-flex items-center gap-2 cursor-pointer"
                    >
                      <Zap className="w-3.5 h-3.5 text-accent-android" />
                      <span>UI Tick</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => triggerSynth("Substation Breaker Thud", () => proceduralAudio.breakerThud())}
                      className="px-4 py-2.5 rounded-lg bg-[#050608] border border-white/15 hover:border-rose-400 text-xs font-mono text-white inline-flex items-center gap-2 cursor-pointer"
                    >
                      <Zap className="w-3.5 h-3.5 text-rose-400" />
                      <span>Breaker Thud</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => triggerSynth("Harmonic Shockwave", () => proceduralAudio.shockwave())}
                      className="px-4 py-2.5 rounded-lg bg-[#050608] border border-white/15 hover:border-sky-400 text-xs font-mono text-white inline-flex items-center gap-2 cursor-pointer"
                    >
                      <Zap className="w-3.5 h-3.5 text-sky-400" />
                      <span>Shockwave Pulse</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Interactive Lab Constellation Archive */}
        <LabArchiveSection />
      </main>

      <FooterSection />
    </div>
  );
}
