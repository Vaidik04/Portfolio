"use client";

import React from "react";
import Link from "next/link";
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
  },
  {
    num: "02",
    label: "Architecture",
    marquee: "5-Layer Android Stack · Room WAL · StrongBox Keystore",
    meta: "/architecture",
    href: "/architecture",
  },
  {
    num: "03",
    label: "R&D Lab",
    marquee: "NodeMeld P2P · 64-Bit Paise Math · Full Archive",
    meta: "/lab",
    href: "/lab",
  },
  {
    num: "04",
    label: "Credentials",
    marquee: "IIT & NPTEL Proctored Honors · Discrete Math · DBMS · ML",
    meta: "/credentials",
    href: "/credentials",
  },
];

export const AboutCredentialsSection: React.FC = () => {
  return (
    <section
      id="about-me"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-[1280px] mx-auto w-full z-10 pointer-events-auto"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[var(--border)]">
        <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[var(--accent)]">
          02 // Who I Am
        </div>
        <div className="flex items-center gap-5 text-xs font-mono">
          <Link
            href="/about"
            onClick={() => proceduralAudio.tick()}
            className="inline-flex items-center gap-1.5 text-[var(--text)] hover:text-[var(--accent)] transition-colors"
          >
            <span>Full Story</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            href="/credentials"
            onClick={() => proceduralAudio.tick()}
            className="inline-flex items-center gap-1.5 text-[var(--text-muted)] hover:text-[var(--text)] transition-colors"
          >
            <span>Credentials</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      <div className="py-10 sm:py-14 max-w-4xl">
        <ScrollWordReveal
          text="I'm Vaidik Gandhi: quietly focused by nature, and restlessly curious whenever something doesn't make sense yet. I break unfamiliar problems apart layer by layer and build real, offline-first software for people around me."
          className="text-2xl sm:text-3xl lg:text-4xl font-heading font-semibold tracking-tight leading-[1.24] text-[var(--text)]"
        />
      </div>

      <FlowingMenu items={IDENTITY_MENU} />
    </section>
  );
};
