"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FlowingMenu, type FlowingMenuItem } from "@/components/reactbits/FlowingMenu";
import { PROJECTS } from "@/data/projects";
import { CERTIFICATES } from "@/data/certificates";

const MATRIX_ITEMS: FlowingMenuItem[] = [
  {
    num: "01",
    label: "Engineering Atlas",
    marquee: "Interactive Systems Map · Constraints · Decision Theatre",
    meta: "System Graph",
    href: "/atlas",
    accent: "#39D0BD",
  },
  {
    num: "02",
    label: "Selected Works",
    marquee: `Girvi · JewelBill · AdvoKosh · Projectra · ${PROJECTS.length} Builds`,
    meta: `${PROJECTS.length} Documented`,
    href: "/projects",
    accent: "#F0A35D",
  },
  {
    num: "03",
    label: "Architecture Stack",
    marquee: "5-Layer Exploded Glass · Room WAL · StrongBox TEE · UDF",
    meta: "Deep Dive",
    href: "/architecture",
    accent: "#65CFE5",
  },
  {
    num: "04",
    label: "R&D Lab & Experiments",
    marquee: "Multi-Agent Swarms · QRoute Quantum Optimization · NodeMeld P2P",
    meta: "Experimental",
    href: "/lab",
    accent: "#79A9ED",
  },
  {
    num: "05",
    label: "Live Proof Workbench",
    marquee: "Integer Paise Math · Offline Verification · Zero Float Drift",
    meta: "Reproducible",
    href: "/proof",
    accent: "#39D0BD",
  },
  {
    num: "06",
    label: "Verified Credentials",
    marquee: `Proctored NPTEL IIT Exams · Roll IDs · ${CERTIFICATES.length} Records`,
    meta: `${CERTIFICATES.length} Attached`,
    href: "/credentials",
    accent: "#D6B56E",
  },
];

/**
 * High-contrast interactive domain index band powered by FlowingMenu.
 */
export const SystemsMatrixMenu: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="systems-matrix"
      aria-label="Systems and routes index"
      className="relative py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-[1280px] 2xl:max-w-[1440px] mx-auto w-full z-10 pointer-events-auto"
    >
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6"
      >
        <div>
          <div className="text-[11px] font-mono uppercase tracking-widest text-[#39D0BD] mb-2 inline-flex items-center gap-2">
            <span className="w-4 h-[1px] bg-[#39D0BD]" />
            <span>06 // Complete Portfolio Index</span>
          </div>
          <h2 className="swiss-heading font-heading font-bold text-[#F1F5F9]">
            Explore every subsystem.
          </h2>
        </div>
        <span className="text-[11px] font-mono text-[#687B92]">
          Hover any row for kinetic preview
        </span>
      </motion.div>

      <div className="rounded-2xl bg-[#0C1524]/75 backdrop-blur-md border border-[rgba(145,161,181,0.16)] overflow-hidden specular-edge">
        <FlowingMenu items={MATRIX_ITEMS} />
      </div>
    </section>
  );
};
