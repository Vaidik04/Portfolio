"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, Compass, Layers, ShieldCheck, GitBranch, Sliders, Cpu } from "lucide-react";
import { Navbar } from "@/components/navbar/Navbar";
import { FooterSection } from "@/sections/FooterSection";
import { Tabs } from "@/components/ds";
import { EngineeringAtlasMap } from "@/components/atlas/EngineeringAtlasMap";
import { ProductAnatomyViewer } from "@/components/atlas/ProductAnatomyViewer";
import { EvidenceLedger } from "@/components/atlas/EvidenceLedger";
import { DecisionTheatre } from "@/components/atlas/DecisionTheatre";
import { ConstraintLab } from "@/components/atlas/ConstraintLab";
import { ReleaseLineage } from "@/components/atlas/ReleaseLineage";
import { PROJECTS } from "@/data/projects";

type AtlasSectionId =
  | "map"
  | "anatomy"
  | "evidence"
  | "decisions"
  | "constraints"
  | "releases";

const ATLAS_TABS: { id: AtlasSectionId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "map", label: "Atlas Map", icon: Compass },
  { id: "anatomy", label: "Product Anatomy", icon: Layers },
  { id: "evidence", label: "Evidence Ledger", icon: ShieldCheck },
  { id: "decisions", label: "Decision Theatre", icon: Cpu },
  { id: "constraints", label: "Constraint Lab", icon: Sliders },
  { id: "releases", label: "Release Lineage", icon: GitBranch },
];

export default function AtlasPage() {
  const [activeTab, setActiveTab] = useState<AtlasSectionId>("map");
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="min-h-screen bg-[#070C15] text-[#F1F5F9] flex flex-col selection:bg-[#39D0BD] selection:text-[#070C15]">
      <Navbar />

      <main className="flex-1 max-w-[1280px] mx-auto w-full px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-20">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-mono text-[#91A1B5] hover:text-[#39D0BD] transition-colors mb-6"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Back to Observatory</span>
        </Link>

        {/* Header */}
        <div className="pb-6 border-b border-[#91A1B5]/15 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-widest text-[#39D0BD] mb-2">
              VaidikTech · Engineering Atlas
            </div>
            <h1 className="swiss-display font-heading font-bold text-[#F1F5F9]">
              Explore the systems.
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[#91A1B5] font-sans max-w-2xl leading-relaxed">
              An interactive map of {PROJECTS.length} documented builds, shipped Android product workflows, verifiable engineering evidence, and architecture decisions.
            </p>
          </div>

          <div className="flex items-center gap-3 text-xs font-mono">
            <Link
              href="/architecture"
              className="px-4 py-2 rounded-full bg-[#0C1524] border border-[#91A1B5]/20 hover:border-[#39D0BD] text-[#F1F5F9] transition-colors"
            >
              3D Stack →
            </Link>
            <Link
              href="/lab"
              className="px-4 py-2 rounded-full bg-[#132238] border border-[#91A1B5]/20 hover:border-[#65CFE5] text-[#65CFE5] transition-colors"
            >
              Project Topology →
            </Link>
          </div>
        </div>

        {/* Interactive Atlas Module Selector */}
        <div className="my-6">
          <Tabs
            ariaLabel="Engineering Atlas Modules"
            variant="pill"
            value={activeTab}
            onChange={setActiveTab}
            options={ATLAS_TABS.map((t) => {
              const Icon = t.icon;
              return {
                id: t.id,
                label: t.label,
                icon: <Icon className="w-3.5 h-3.5" aria-hidden="true" />,
              };
            })}
          />
        </div>

        {/* Active Interactive Atlas Module */}
        <section aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            >
              {activeTab === "map" && <EngineeringAtlasMap />}
              {activeTab === "anatomy" && <ProductAnatomyViewer />}
              {activeTab === "evidence" && <EvidenceLedger />}
              {activeTab === "decisions" && <DecisionTheatre />}
              {activeTab === "constraints" && <ConstraintLab />}
              {activeTab === "releases" && <ReleaseLineage />}
            </motion.div>
          </AnimatePresence>
        </section>
      </main>

      <FooterSection />
    </div>
  );
}
