"use client";

import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/navbar/Navbar";
import { FooterSection } from "@/sections/FooterSection";
import { ArchitectureExplodedSection } from "@/sections/ArchitectureExplodedSection";
import { EngineeringStandardsSection } from "@/sections/EngineeringStandardsSection";
import { MetricCard, Reveal } from "@/components/ds";
import { ArrowLeft, ShieldCheck, Layers, Cpu } from "lucide-react";

export default function ArchitecturePage() {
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
              02 // Systems &amp; Cryptographic Architecture
            </div>
            <h1 className="swiss-display font-heading font-bold text-[#F1F5F9]">
              Sovereign Mobile Architecture
            </h1>
            <p className="text-[#91A1B5] text-sm sm:text-base max-w-3xl mt-4 font-sans leading-relaxed">
              Architectural patterns, local-first persistence boundaries, and mathematical precision designed for Indian retail reliability, offline continuity, and clear data ownership.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
          <MetricCard
            label="Data Boundary"
            value="Offline-First"
            helper="Local Room / SQLite WAL storage"
            accentColor="#39D0BD"
            icon={<Layers className="w-4 h-4" />}
          />
          <MetricCard
            label="Security Layer"
            value="SQLCipher"
            helper="AES-256 on-disk DB + Keystore"
            accentColor="#65CFE5"
            icon={<ShieldCheck className="w-4 h-4" />}
          />
          <MetricCard
            label="Concurrency"
            value="UDF / Flow"
            helper="Immutable ViewModel state emissions"
            accentColor="#D6B56E"
            icon={<Cpu className="w-4 h-4" />}
          />
        </div>

        <Reveal delay={0.06} className="mt-6">
          <ArchitectureExplodedSection />
        </Reveal>

        <Reveal delay={0.08} className="mt-10">
          <EngineeringStandardsSection />
        </Reveal>
      </main>

      <FooterSection />
    </div>
  );
}
