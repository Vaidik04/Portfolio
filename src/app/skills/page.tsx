"use client";

import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/navbar/Navbar";
import { FooterSection } from "@/sections/FooterSection";
import { TechStackSection } from "@/sections/TechStackSection";
import { Reveal } from "@/components/ds";
import { ArrowLeft } from "lucide-react";

export default function SkillsPage() {
  return (
    <div className="min-h-screen bg-[#070C15] text-[#F1F5F9] flex flex-col selection:bg-[#39D0BD] selection:text-[#070C15]">
      <Navbar />

      <main className="flex-1 max-w-6xl mx-auto px-4 sm:px-6 pt-24 sm:pt-28 pb-20 w-full">
        <Reveal>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-mono text-[#91A1B5] hover:text-[#39D0BD] transition-colors mb-6"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </Link>

          <div className="pb-10 border-b border-[rgba(145,161,181,0.15)]">
            <div className="text-[11px] font-mono uppercase tracking-widest text-[#39D0BD] mb-2">
              04 // Technical Capabilities
            </div>
            <h1 className="swiss-display font-heading font-bold text-[#F1F5F9]">
              Engineering Stack &amp; Architecture
            </h1>
            <p className="text-[#91A1B5] text-sm sm:text-base max-w-3xl mt-4 font-sans leading-relaxed">
              Native Android performance, hardware-grade database encryption, air-gapped wireless mesh clustering, computer vision pipelines, and mathematical precision across production, systems, and research projects.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <TechStackSection />
        </Reveal>
      </main>

      <FooterSection />
    </div>
  );
}
