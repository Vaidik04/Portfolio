"use client";

import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/navbar/Navbar";
import { FooterSection } from "@/sections/FooterSection";
import { VerifiedCredentialsSection } from "@/sections/VerifiedCredentialsSection";
import { ArrowLeft } from "lucide-react";
import BlurText from "@/components/reactbits/BlurText";
import SpotlightCard from "@/components/reactbits/SpotlightCard";

export default function CredentialsPage() {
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
            05 // Academic Rigor &amp; IIT Certifications
          </div>
          <h1 className="swiss-display font-heading font-bold text-white">
            <BlurText text="Verified Credentials" trigger="load" animateBy="words" stepDuration={0.3} blur={6} distance={14} className="inline-flex flex-wrap" />
          </h1>
          <p className="text-typography-muted text-sm sm:text-base max-w-3xl mt-4 font-sans leading-relaxed">
            Formal examinations across Java Systems Programming, Object-Oriented Software Design, Machine Learning, Data Structures, Relational Database Management Systems, and Discrete Mathematics certified by Premier Indian Institutes of Technology (IIT Kharagpur, CMI, IIT Ropar) through the Ministry of Education NPTEL initiative.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
            <SpotlightCard spotlightColor="rgba(61, 220, 132, 0.12)" intensity={0.12} borderGlow={0.25} className="!p-5 !rounded-xl !bg-[#080A0F]/85 border border-white/[0.08]">
              <span className="text-[10px] font-mono uppercase text-typography-faint">Accreditation</span>
              <div className="text-lg font-heading font-bold text-white mt-1">Ministry of Education</div>
              <p className="text-xs text-typography-muted font-sans mt-1">National Programme on Technology Enhanced Learning (NPTEL)</p>
            </SpotlightCard>

            <SpotlightCard spotlightColor="rgba(61, 220, 132, 0.12)" intensity={0.12} borderGlow={0.25} className="!p-5 !rounded-xl !bg-[#080A0F]/85 border border-white/[0.08]">
              <span className="text-[10px] font-mono uppercase text-typography-faint">Elite Tier</span>
              <div className="text-lg font-heading font-bold text-white mt-1">Top 1% &amp; 5% National</div>
              <p className="text-xs text-typography-muted font-sans mt-1">Silver &amp; Gold elite honors across Premier IIT proctored exams</p>
            </SpotlightCard>

            <SpotlightCard spotlightColor="rgba(61, 220, 132, 0.12)" intensity={0.12} borderGlow={0.25} className="!p-5 !rounded-xl !bg-[#080A0F]/85 border border-white/[0.08]">
              <span className="text-[10px] font-mono uppercase text-typography-faint">Verification</span>
              <div className="text-lg font-heading font-bold text-accent-android mt-1">100% Roll Authenticated</div>
              <p className="text-xs text-typography-muted font-sans mt-1">Cryptographically registered certificate roll numbers and QR codes</p>
            </SpotlightCard>
          </div>
        </div>

        {/* Full Interactive Credentials Section */}
        <div className="mt-8">
          <VerifiedCredentialsSection />
        </div>
      </main>

      <FooterSection />
    </div>
  );
}
