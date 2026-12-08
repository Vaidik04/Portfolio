"use client";

import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/navbar/Navbar";
import { FooterSection } from "@/sections/FooterSection";
import { LiveProofSection } from "@/sections/LiveProofSection";
import { ArrowLeft, Cpu, ShieldCheck, Zap, Printer, Scale } from "lucide-react";
import SpotlightCard from "@/components/reactbits/SpotlightCard";

export default function ProofPage() {
  const telemetryStats = [
    {
      label: "Floating-Point Drift",
      value: "0.00000%",
      provenance: "REPRODUCIBLE",
      desc: "Integer-Paise 64-bit Long arithmetic eliminating cumulative decimal rounding loss",
      accent: "#E8B968",
      icon: Scale,
    },
    {
      label: "Local DB Encryption",
      value: "256-bit AES-GCM",
      provenance: "MEASURED",
      desc: "Hardware-backed Android Keystore StrongBox with 64,000 PBKDF2 iterations",
      accent: "#A78BFA",
      icon: ShieldCheck,
    },
    {
      label: "Thermal Receipt Speed",
      value: "240ms",
      provenance: "SIMULATED",
      desc: "Direct Bluetooth SPP ESC/POS byte-stream printing without cloud intermediaries",
      accent: "#F5C26B",
      icon: Printer,
    },
    {
      label: "Production Play Releases",
      value: "3 Apps Live",
      provenance: "MEASURED",
      desc: "Girvi, JewelBill, and AdvoKosh shipped on Google Play with offline Room/SQLite storage",
      accent: "#F5CE85",
      icon: Zap,
    },
  ];

  return (
    <div className="min-h-screen bg-bg text-text flex flex-col selection:bg-accent selection:text-accent-on relative">
      <Navbar />

      <main className="relative z-10 flex-1 max-w-6xl mx-auto px-4 sm:px-6 pt-24 sm:pt-28 pb-20 w-full">
        {/* Navigation Breadcrumb */}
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
            06 // Telemetry &amp; Deterministic Proof
          </div>
          <h1 className="swiss-display font-heading font-bold text-white">
            Live Proof &amp; Benchmarks
          </h1>
          <p className="text-typography-muted text-sm sm:text-base max-w-3xl mt-4 font-sans leading-relaxed">
            Software built for Indian enterprise trades must perform under real-world pressure. Inspect live interactive simulators, cryptographic hooks, and zero-drift arithmetic benchmarks.
          </p>

          {/* Telemetry Stat Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
            {telemetryStats.map((stat) => {
              const Icon = stat.icon;
              return (
                <SpotlightCard
                  key={stat.label}
                  spotlightColor="rgba(61, 220, 132, 0.12)"
                  intensity={0.12}
                  borderGlow={0.28}
                  className="!p-5 !rounded-xl !bg-[#080A0F]/85 border border-white/[0.08] flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[11px] font-mono text-typography-faint uppercase tracking-wider">
                      {stat.label}
                    </span>
                    <div className="flex items-center gap-2">
                      <span
                        className="px-1.5 py-0.5 rounded bg-[#080E18] border border-[#9BAABD]/20 text-[9px] font-mono tracking-wider"
                        style={{ color: stat.accent }}
                      >
                        {stat.provenance}
                      </span>
                      <Icon className="w-4 h-4" style={{ color: stat.accent }} />
                    </div>
                  </div>
                  <div className="text-2xl sm:text-3xl font-heading font-bold tracking-tight my-1 text-white tabular-mono">
                    {stat.value}
                  </div>
                  <p className="text-[11px] text-typography-muted font-sans mt-2 leading-relaxed">
                    {stat.desc}
                  </p>
                </SpotlightCard>
              );
            })}
          </div>
        </div>

        {/* Full Interactive Benchmarks and Proof Suite */}
        <div className="mt-8">
          <LiveProofSection />
        </div>
      </main>

      <FooterSection />
    </div>
  );
}
