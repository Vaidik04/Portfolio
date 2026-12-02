"use client";

import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/navbar/Navbar";
import { FooterSection } from "@/sections/FooterSection";
import { DeployBeaconSection } from "@/sections/DeployBeaconSection";
import { ArrowLeft, Mail, Github, Linkedin } from "lucide-react";
import SpotlightCard from "@/components/reactbits/SpotlightCard";

export default function ContactPage() {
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

        {/* Direct Channels Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
          <a href="mailto:vaidik.gandhi1@gmail.com" className="block group">
            <SpotlightCard spotlightColor="rgba(61, 220, 132, 0.14)" intensity={0.12} borderGlow={0.3} className="!p-5 !rounded-xl !bg-[#080A0F]/85 border border-white/[0.08] flex flex-col justify-between h-full">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono text-typography-muted">Direct Email</span>
                <Mail className="w-4 h-4 text-accent-android" />
              </div>
              <span className="text-sm font-mono font-bold text-text truncate group-hover:text-accent-android transition-colors">
                vaidik.gandhi1@gmail.com
              </span>
            </SpotlightCard>
          </a>

          <a href="https://github.com/Vaidik04" target="_blank" rel="noopener noreferrer" className="block group">
            <SpotlightCard spotlightColor="rgba(255, 255, 255, 0.12)" intensity={0.12} borderGlow={0.28} className="!p-5 !rounded-xl !bg-[#080A0F]/85 border border-white/[0.08] flex flex-col justify-between h-full">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono text-typography-muted">GitHub Repos</span>
                <Github className="w-4 h-4 text-text" />
              </div>
              <span className="text-sm font-mono font-bold text-text truncate group-hover:text-white transition-colors">
                github.com/Vaidik04
              </span>
            </SpotlightCard>
          </a>

          <a href="https://in.linkedin.com/in/vaidik-gandhi-395b11378" target="_blank" rel="noopener noreferrer" className="block group">
            <SpotlightCard spotlightColor="rgba(56, 189, 248, 0.14)" intensity={0.12} borderGlow={0.28} className="!p-5 !rounded-xl !bg-[#080A0F]/85 border border-white/[0.08] flex flex-col justify-between h-full">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono text-typography-muted">LinkedIn Network</span>
                <Linkedin className="w-4 h-4 text-sky-400" />
              </div>
              <span className="text-sm font-mono font-bold text-text truncate group-hover:text-sky-400 transition-colors">
                linkedin.com/in/vaidik-gandhi-395b11378
              </span>
            </SpotlightCard>
          </a>
        </div>

        {/* Full Interactive Deploy Beacon Section */}
        <DeployBeaconSection />
      </main>

      <FooterSection />
    </div>
  );
}
