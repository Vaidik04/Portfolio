"use client";

import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/navbar/Navbar";
import { FooterSection } from "@/sections/FooterSection";
import { TechStackSection } from "@/sections/TechStackSection";
import { ArrowLeft } from "lucide-react";
import BlurText from "@/components/reactbits/BlurText";

export default function SkillsPage() {
  return (
    <div className="min-h-screen bg-bg text-text flex flex-col selection:bg-accent selection:text-accent-on">
      <Navbar />

      <main className="flex-1 max-w-6xl mx-auto px-4 sm:px-6 pt-24 sm:pt-28 pb-20 w-full">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-mono text-typography-muted hover:text-accent-android transition-colors mb-6"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Home</span>
        </Link>

        <div className="pb-10 border-b border-white/[0.08]">
          <div className="text-[11px] font-mono uppercase tracking-widest text-accent-android mb-2">
            04 // Technical Capabilities
          </div>
          <h1 className="swiss-display font-heading font-bold text-white">
            <BlurText text="Engineering Stack & Architecture" trigger="load" animateBy="words" stepDuration={0.3} blur={6} distance={14} className="inline-flex flex-wrap" />
          </h1>
          <p className="text-typography-muted text-sm sm:text-base max-w-3xl mt-4 font-sans leading-relaxed">
            Native Android performance, hardware-grade database encryption, air-gapped wireless mesh clustering, computer vision pipelines, and mathematical precision across production, systems, and research projects.
          </p>
        </div>

        {/* Skills Section */}
        <TechStackSection />
      </main>

      <FooterSection />
    </div>
  );
}
