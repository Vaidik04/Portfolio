"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { proceduralAudio } from "@/lib/proceduralAudio";
import { ScrollWordReveal } from "@/components/ui/ScrollWordReveal";
import { FlowingMenu, type FlowingMenuItem } from "@/components/reactbits/FlowingMenu";

const IDENTITY_MENU: FlowingMenuItem[] = [
  {
    num: "01",
    label: "Story & Mindset",
    marquee: "Bhopal · LNCT CSE '26 · First Principles · Self-Taught Craft",
    meta: "/about",
    href: "/about",
    accent: "#38BDF8",
  },
  {
    num: "02",
    label: "Systems & Crypto",
    marquee: "SQLCipher AES-256 · StrongBox Keystore · 0 Network Perms",
    meta: "/architecture",
    href: "/architecture",
    accent: "#7C5CFF",
  },
  {
    num: "03",
    label: "Interactive R&D Lab",
    marquee: "NodeMeld P2P DAG · 64-Bit Paise Math · Procedural WebAudio",
    meta: "/lab",
    href: "/lab",
    accent: "#22D3EE",
  },
  {
    num: "04",
    label: "IIT / NPTEL Honors",
    marquee: "Proctored Discrete Math · OOP · DBMS · Machine Learning · Java",
    meta: "/credentials",
    href: "/credentials",
    accent: "#F5C26B",
  },
];

export const AboutCredentialsSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="about-me"
      className="relative py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full z-10 pointer-events-auto"
    >
      {/* Minimal Header */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-white/[0.08]"
      >
        <div className="text-[11px] font-mono uppercase tracking-widest text-accent-android">
          02 // Who I Am &amp; How I Think
        </div>
        <div className="flex items-center gap-5 text-xs font-mono">
          <Link
            href="/about"
            onClick={() => proceduralAudio.tick()}
            className="inline-flex items-center gap-1.5 text-white hover:text-accent-android transition-colors"
          >
            <span>Full Story</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            href="/credentials"
            onClick={() => proceduralAudio.tick()}
            className="inline-flex items-center gap-1.5 text-sky-400 hover:underline"
          >
            <span>IIT / NPTEL Credentials</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </motion.div>

      {/* Sculptural Scroll-Linked Manifesto (Single Focused Motion Band) */}
      <div className="py-10 sm:py-14 max-w-4xl">
        <ScrollWordReveal
          text="I'm Vaidik Gandhi: quietly focused by nature, and restlessly curious whenever something doesn't make sense yet. I slow down, break unfamiliar problems apart layer by layer, and build real software for ordinary people around me in Bhopal."
          className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold tracking-tight leading-[1.22]"
        />
      </div>

      {/* Kinetic Hover-Marquee Domain Strip */}
      <FlowingMenu items={IDENTITY_MENU} />
    </section>
  );
};
