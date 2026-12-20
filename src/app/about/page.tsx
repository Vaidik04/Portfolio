"use client";

import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/navbar/Navbar";
import { FooterSection } from "@/sections/FooterSection";
import { AboutSovereignSection } from "@/sections/AboutSovereignSection";
import { ExperienceSection } from "@/sections/ExperienceSection";
import { ArrowLeft, ArrowRight, ShieldCheck, Cpu, Layers, Terminal } from "lucide-react";
import SpotlightCard from "@/components/reactbits/SpotlightCard";
import { Reveal } from "@/components/ds";

export default function AboutPage() {
  const pillars = [
    {
      title: "Offline-First Sovereign Systems",
      desc: "Air-gapped platforms and P2P protocols engineered to operate reliably with zero network connectivity, keeping mission-critical data sovereign and immune to cloud outages.",
      icon: ShieldCheck,
      accent: "#39D0BD",
    },
    {
      title: "Distributed Multi-Agent & Swarm AI",
      desc: "Autonomous agent architectures, decentralized state consensus, and peer-to-peer swarm coordination operating without centralized cloud bottlenecks.",
      icon: Layers,
      accent: "#65CFE5",
    },
    {
      title: "Quantum & Combinatorial Optimization",
      desc: "Quantum-inspired simulated annealing, Kalman-filtered state tracking, and heuristic graph search solving complex transit and infrastructure routing problems.",
      icon: Cpu,
      accent: "#79A9ED",
    },
    {
      title: "Mathematical & Cryptographic Rigor",
      desc: "Zero-drift integer paise financial math eliminating IEEE 754 floating-point errors, enforced alongside hardware StrongBox Keystore cryptography.",
      icon: Terminal,
      accent: "#D6B56E",
    },
  ];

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

          <AboutSovereignSection />
        </Reveal>

        <Reveal delay={0.06}>
          <section className="py-10 sm:py-12 border-t border-[rgba(145,161,181,0.15)]">
            <div className="flex flex-col gap-2 mb-8">
              <div className="text-[11px] font-mono uppercase tracking-widest text-[#39D0BD]">
                02 // Core Principles
              </div>
              <h3 className="swiss-heading font-heading font-bold text-[#F1F5F9]">
                Engineering Disciplines
              </h3>
              <p className="text-xs sm:text-sm text-[#91A1B5] font-sans max-w-xl">
                Core engineering principles applied across distributed systems, AI pipelines, and production mobile deployments.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {pillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <SpotlightCard
                    key={pillar.title}
                    spotlightColor="rgba(57, 208, 189, 0.14)"
                    intensity={0.12}
                    borderGlow={0.28}
                    className="!p-6 !rounded-2xl !bg-[#0C1524] border border-[rgba(145,161,181,0.16)] hover:border-[#39D0BD]/40 flex flex-col justify-between transition-colors"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-heading font-bold text-base sm:text-lg text-[#F1F5F9]">
                        {pillar.title}
                      </h4>
                      <Icon className="w-4 h-4 flex-shrink-0" style={{ color: pillar.accent }} />
                    </div>
                    <p className="text-xs sm:text-sm text-[#91A1B5] font-sans leading-relaxed">
                      {pillar.desc}
                    </p>
                  </SpotlightCard>
                );
              })}
            </div>
          </section>
        </Reveal>

        {/* Education & Career Timeline */}
        <Reveal className="border-t border-[rgba(145,161,181,0.15)] pt-12">
          <ExperienceSection />
        </Reveal>

        {/* Call to action navigation */}
        <Reveal delay={0.06}>
          <div className="mt-16 p-6 sm:p-8 rounded-2xl bg-[#0C1524] border border-[rgba(145,161,181,0.16)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h4 className="font-heading font-bold text-xl text-[#F1F5F9]">
                Want to inspect the source architecture?
              </h4>
              <p className="text-xs text-[#91A1B5] font-sans mt-1">
                Explore the 5-layer exploded stack, persistence contracts, and Clean Architecture standards.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
              <Link
                href="/architecture"
                className="inline-flex items-center justify-center gap-2 px-5 min-h-[42px] rounded-full bg-[#39D0BD] hover:bg-[#57E0CF] text-[#070C15] font-mono font-bold text-xs uppercase tracking-wider whitespace-nowrap transition-colors flex-shrink-0"
              >
                <span>Architecture</span>
                <ArrowRight className="w-3.5 h-3.5 flex-shrink-0" />
              </Link>
              <Link
                href="/projects"
                className="inline-flex items-center justify-center gap-2 px-5 min-h-[42px] rounded-full bg-[#132238] border border-[rgba(145,161,181,0.2)] text-[#F1F5F9] font-mono text-xs whitespace-nowrap hover:border-[#39D0BD]/45 transition-colors flex-shrink-0"
              >
                <span>All Projects</span>
                <ArrowRight className="w-3.5 h-3.5 flex-shrink-0" />
              </Link>
            </div>
          </div>
        </Reveal>
      </main>

      <FooterSection />
    </div>
  );
}
