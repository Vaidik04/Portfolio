"use client";

import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/navbar/Navbar";
import { FooterSection } from "@/sections/FooterSection";
import { ArchitectureExplodedSection } from "@/sections/ArchitectureExplodedSection";
import { EngineeringStandardsSection } from "@/sections/EngineeringStandardsSection";
import { ArrowLeft } from "lucide-react";
import BlurText from "@/components/reactbits/BlurText";
import SpotlightCard from "@/components/reactbits/SpotlightCard";

export default function ArchitecturePage() {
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
            03 // Systems &amp; Cryptographic Architecture
          </div>
          <h1 className="swiss-display font-heading font-bold text-white">
            <BlurText text="Sovereign Mobile Architecture" trigger="load" animateBy="words" stepDuration={0.3} blur={6} distance={14} className="inline-flex flex-wrap" />
          </h1>
          <p className="text-typography-muted text-sm sm:text-base max-w-3xl mt-4 font-sans leading-relaxed">
            Architectural patterns, cryptographic hardening, and mathematical precision designed for Indian enterprise reliability, offline continuity, and sovereign data ownership.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
            <SpotlightCard spotlightColor="rgba(61, 220, 132, 0.12)" intensity={0.12} borderGlow={0.25} className="!p-5 !rounded-xl !bg-[#080A0F]/85 border border-white/[0.08]">
              <span className="text-[10px] font-mono uppercase text-typography-faint">Data Boundary</span>
              <div className="text-lg font-heading font-bold text-accent-android mt-1">Zero Internet Perm</div>
              <p className="text-xs text-typography-muted font-sans mt-1">No android.permission.INTERNET in Girvi manifest; 100% air-gapped storage</p>
            </SpotlightCard>

            <SpotlightCard spotlightColor="rgba(61, 220, 132, 0.12)" intensity={0.12} borderGlow={0.25} className="!p-5 !rounded-xl !bg-[#080A0F]/85 border border-white/[0.08]">
              <span className="text-[10px] font-mono uppercase text-typography-faint">Encryption Standard</span>
              <div className="text-lg font-heading font-bold text-white mt-1">256-bit AES-GCM</div>
              <p className="text-xs text-typography-muted font-sans mt-1">Hardware StrongBox Keymaster with 64,000 PBKDF2 iterations</p>
            </SpotlightCard>

            <SpotlightCard spotlightColor="rgba(61, 220, 132, 0.12)" intensity={0.12} borderGlow={0.25} className="!p-5 !rounded-xl !bg-[#080A0F]/85 border border-white/[0.08]">
              <span className="text-[10px] font-mono uppercase text-typography-faint">Concurrency Standard</span>
              <div className="text-lg font-heading font-bold text-white mt-1">UDF &amp; StateFlow</div>
              <p className="text-xs text-typography-muted font-sans mt-1">Single-Activity declarative Jetpack Compose UI with immutable state emissions</p>
            </SpotlightCard>
          </div>
        </div>

        {/* Exploded Layers Architecture Section */}
        <ArchitectureExplodedSection />

        {/* Code & Engineering Standards Section */}
        <EngineeringStandardsSection />
      </main>

      <FooterSection />
    </div>
  );
}
