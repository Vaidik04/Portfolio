"use client";

import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/navbar/Navbar";
import { FooterSection } from "@/sections/FooterSection";
import { LiveProofSection } from "@/sections/LiveProofSection";
import { Badge, MetricCard, Reveal } from "@/components/ds";
import { ArrowLeft, ShieldCheck, Zap, Printer, Scale } from "lucide-react";

export default function ProofPage() {
  return (
    <div className="min-h-screen bg-[#070C15] text-[#F1F5F9] flex flex-col selection:bg-[#39D0BD] selection:text-[#070C15] relative">
      <Navbar />

      <main className="relative z-10 flex-1 max-w-6xl mx-auto px-4 sm:px-6 pt-24 sm:pt-28 pb-20 w-full">
        <Reveal>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-mono text-[#91A1B5] hover:text-[#39D0BD] transition-colors mb-6"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </Link>

          <div className="pb-8 border-b border-[rgba(145,161,181,0.15)]">
            <div className="text-[11px] font-mono uppercase tracking-widest text-[#39D0BD] mb-2">
              04 // Telemetry &amp; Deterministic Proof
            </div>
            <h1 className="swiss-display font-heading font-bold text-[#F1F5F9]">
              Live Proof &amp; Benchmarks
            </h1>
            <p className="text-[#91A1B5] text-sm sm:text-base max-w-3xl mt-4 font-sans leading-relaxed">
              Software built for Indian enterprise trades must remain deterministic under pressure. Inspect reproducible arithmetic verification alongside explicitly labelled simulations.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
          <div className="space-y-2">
            <MetricCard
              label="Floating-Point Drift"
              value="0 paise"
              helper="64-bit integer Paise arithmetic"
              accentColor="#39D0BD"
              icon={<Scale className="w-4 h-4" />}
            />
            <Badge status="verified">REPRODUCIBLE</Badge>
          </div>
          <div className="space-y-2">
            <MetricCard
              label="DB Encryption"
              value="SQLCipher"
              helper="AES-256 + Keystore integration"
              accentColor="#65CFE5"
              icon={<ShieldCheck className="w-4 h-4" />}
            />
            <Badge status="verified">VERIFIED CONFIG</Badge>
          </div>
          <div className="space-y-2">
            <MetricCard
              label="Thermal Print"
              value="240 ms"
              numericValue={240}
              suffix=" ms"
              helper="ESC/POS byte-stream estimate"
              accentColor="#F0A35D"
              icon={<Printer className="w-4 h-4" />}
            />
            <Badge status="simulated">SIMULATED</Badge>
          </div>
          <div className="space-y-2">
            <MetricCard
              label="Play Store Apps"
              value="3 Live"
              helper="Girvi, JewelBill & AdvoKosh"
              accentColor="#79A9ED"
              icon={<Zap className="w-4 h-4" />}
            />
            <Badge status="published">PUBLISHED</Badge>
          </div>
        </div>

        <Reveal delay={0.08} className="mt-10">
          <LiveProofSection />
        </Reveal>
      </main>

      <FooterSection />
    </div>
  );
}
