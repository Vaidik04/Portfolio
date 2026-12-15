"use client";

import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/navbar/Navbar";
import { FooterSection } from "@/sections/FooterSection";
import { AboutSovereignSection } from "@/sections/AboutSovereignSection";
import { ExperienceSection } from "@/sections/ExperienceSection";
import { ArrowLeft, ArrowRight, ShieldCheck, Cpu, Layers, Terminal } from "lucide-react";
import SpotlightCard from "@/components/reactbits/SpotlightCard";

export default function AboutPage() {
  const pillars = [
    {
      title: "Offline-First Sovereign Systems",
      desc: "Air-gapped platforms and P2P protocols engineered to operate reliably with zero network connectivity, keeping mission-critical data sovereign and immune to cloud outages.",
      icon: ShieldCheck,
      accent: "#3DDC84",
    },
    {
      title: "Distributed Multi-Agent & Swarm AI",
      desc: "Autonomous agent architectures, decentralized state consensus, and peer-to-peer swarm coordination operating without centralized cloud bottlenecks.",
      icon: Layers,
      accent: "#22D3EE",
    },
    {
      title: "Quantum & Combinatorial Optimization",
      desc: "Quantum-inspired simulated annealing, Kalman-filtered state tracking, and heuristic graph search solving complex transit and infrastructure routing problems.",
      icon: Cpu,
      accent: "#7C5CFF",
    },
    {
      title: "Mathematical & Cryptographic Rigor",
      desc: "Zero-drift integer paise financial math eliminating IEEE 754 floating-point errors, enforced alongside hardware StrongBox Keystore cryptography.",
      icon: Terminal,
      accent: "#F5C26B",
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

        {/* Core Sovereign Ethos Section (with Authentic Photo & 3D Avatar switcher) */}
        <AboutSovereignSection />

        {/* 4 Architectural Engineering Pillars */}
        <section className="py-10 sm:py-12 border-t border-white/[0.08]">
          <div className="flex flex-col gap-2 mb-8">
            <div className="text-[11px] font-mono uppercase tracking-widest text-accent-android">
              02 // Core Principles
            </div>
            <h3 className="swiss-heading font-heading font-bold text-white">
              Engineering Disciplines
            </h3>
            <p className="text-xs sm:text-sm text-typography-muted font-sans max-w-xl">
              Core engineering principles applied across distributed systems, AI pipelines, and production mobile deployments.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <SpotlightCard
                  key={pillar.title}
                  spotlightColor="rgba(61, 220, 132, 0.12)"
                  intensity={0.12}
                  borderGlow={0.28}
                  className="!p-6 !rounded-xl !bg-[#080A0F]/85 border border-white/[0.08] flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-heading font-bold text-base sm:text-lg text-white">
                      {pillar.title}
                    </h4>
                    <Icon className="w-4 h-4 flex-shrink-0" style={{ color: pillar.accent }} />
                  </div>
                  <p className="text-xs sm:text-sm text-typography-muted font-sans leading-relaxed">
                    {pillar.desc}
                  </p>
                </SpotlightCard>
              );
            })}
          </div>
        </section>

        {/* Education & Career Timeline */}
        <div className="border-t border-white/10 pt-12">
          <ExperienceSection />
        </div>

        {/* Call to action navigation */}
        <div className="mt-16 p-6 sm:p-8 rounded-3xl bg-surface-1/80 border border-white/10 backdrop-blur-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <h4 className="font-heading font-bold text-xl text-white">
              Want to inspect the source architecture?
            </h4>
            <p className="text-xs text-typography-muted font-sans mt-1">
              Explore the 5-layer exploded stack, cryptographic vault, and Clean Architecture standards.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
            <Link
              href="/architecture"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-accent-android text-[#06080D] font-mono font-bold text-xs uppercase tracking-wider whitespace-nowrap hover:brightness-110 transition-all flex-shrink-0"
            >
              <span>Architecture</span>
              <ArrowRight className="w-3.5 h-3.5 flex-shrink-0" />
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#111827] border border-white/15 text-white font-mono text-xs whitespace-nowrap hover:border-white/30 transition-all flex-shrink-0"
            >
              <span>All Projects</span>
              <ArrowRight className="w-3.5 h-3.5 flex-shrink-0" />
            </Link>
          </div>
        </div>
      </main>

      <FooterSection />
    </div>
  );
}
