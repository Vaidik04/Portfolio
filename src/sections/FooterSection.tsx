"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp, ArrowUpRight, Command, Terminal } from "lucide-react";
import { proceduralAudio } from "@/lib/proceduralAudio";
import { useWorldStore } from "@/store/useWorldStore";
import { PROJECTS } from "@/data/projects";
import { Kbd } from "@/components/ds/Kbd";

export const FooterSection: React.FC = () => {
  const { setPaletteOpen, openTerminal } = useWorldStore();

  const scrollToTop = () => {
    proceduralAudio.tick();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      id="footer"
      className="relative pt-10 pb-[calc(6.5rem+env(safe-area-inset-bottom))] md:pb-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full border-t border-[rgba(145,161,181,0.15)] specular-edge text-xs font-mono text-[#708198] z-10 pointer-events-auto"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-[rgba(145,161,181,0.12)]">
        {/* Col 1: Identity & Availability */}
        <div className="md:col-span-5 flex flex-col justify-between gap-3">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="font-heading font-bold text-base text-[#F1F5F9]">Vaidik Gandhi</span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#39D0BD]/10 border border-[#39D0BD]/30 text-[10px] text-[#39D0BD] inline-flex items-center gap-1.5">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#39D0BD] opacity-75" />
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#39D0BD]" />
                </span>
                <span>Open to Work</span>
              </span>
            </div>
            <p className="mt-2 text-xs font-sans text-[#91A1B5] max-w-sm leading-relaxed">
              Systems engineering, applied AI, offline-first Android ledgers, and full-stack web platforms built from Bhopal, India.
            </p>
          </div>
          <div className="text-[11px] text-[#708198]">
            0 KB Analytics · Offline-Ready Service Worker Shell
          </div>
        </div>

        {/* Col 2: Routes & Live Web Platforms */}
        <div className="md:col-span-4 grid grid-cols-2 gap-4 text-[11px]">
          <div className="flex flex-col gap-2">
            <span className="text-[10px] uppercase tracking-widest text-[#F1F5F9]/70 mb-1">Navigate</span>
            <Link href="/atlas" className="text-[#39D0BD] hover:text-[#57E0CF] transition-colors">Engineering Atlas</Link>
            <Link href="/projects" className="text-[#91A1B5] hover:text-[#F1F5F9] transition-colors">Works ({PROJECTS.length})</Link>
            <Link href="/lab" className="text-[#91A1B5] hover:text-[#F1F5F9] transition-colors">R&amp;D Lab</Link>
            <Link href="/architecture" className="text-[#91A1B5] hover:text-[#F1F5F9] transition-colors">Architecture</Link>
            <Link href="/proof" className="text-[#91A1B5] hover:text-[#F1F5F9] transition-colors">Live Proof</Link>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-[10px] uppercase tracking-widest text-[#F1F5F9]/70 mb-1">Live Web</span>
            <a
              href="https://vaidiktech.app"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#91A1B5] hover:text-[#39D0BD] transition-colors inline-flex items-center gap-1"
            >
              <span>vaidiktech.app</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
            <a
              href="https://vaidikratnam.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#91A1B5] hover:text-[#D6B56E] transition-colors inline-flex items-center gap-1"
            >
              <span>vaidikratnam.com</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
            <Link href="/credentials" className="text-[#91A1B5] hover:text-[#F1F5F9] transition-colors">Credentials</Link>
            <Link href="/contact" className="text-[#91A1B5] hover:text-[#F1F5F9] transition-colors">Contact</Link>
          </div>
        </div>

        {/* Col 3: Keyboard Tools & Top */}
        <div className="md:col-span-3 flex flex-col justify-between items-stretch md:items-end gap-3">
          <div className="grid grid-cols-2 md:flex md:flex-wrap items-center gap-2 w-full md:w-auto">
            <button
              type="button"
              onClick={() => {
                proceduralAudio.tick();
                setPaletteOpen(true);
              }}
              className="px-3 py-2.5 md:py-1.5 rounded-xl md:rounded-lg border border-[rgba(145,161,181,0.18)] hover:border-[#39D0BD]/50 bg-[#0C1524] text-[#91A1B5] hover:text-[#F1F5F9] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer text-[11px]"
            >
              <Command className="w-3.5 h-3.5 text-[#39D0BD]" />
              <span>Search</span>
              <span className="hidden md:inline-flex"><Kbd>⌘K</Kbd></span>
            </button>
            <button
              type="button"
              onClick={() => {
                proceduralAudio.tick();
                openTerminal();
              }}
              className="px-3 py-2.5 md:py-1.5 rounded-xl md:rounded-lg border border-[rgba(145,161,181,0.18)] hover:border-[#65CFE5]/50 bg-[#0C1524] text-[#91A1B5] hover:text-[#65CFE5] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer text-[11px]"
            >
              <Terminal className="w-3.5 h-3.5 text-[#65CFE5]" />
              <span>CLI</span>
              <span className="hidden md:inline-flex"><Kbd>`</Kbd></span>
            </button>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="w-full md:w-auto justify-center inline-flex items-center gap-1.5 px-3.5 py-2.5 md:py-2 rounded-xl md:rounded-lg bg-[#132238] border border-[rgba(145,161,181,0.2)] hover:border-[#39D0BD]/50 text-[#F1F5F9] transition-colors cursor-pointer"
            aria-label="Scroll to top"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#39D0BD]" />
          </button>
        </div>
      </div>

      <div className="pt-5 md:pb-14 md:pr-16 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-[#708198]">
        <span>© 2026 Vaidik Gandhi · Built with Next.js, TypeScript &amp; Tailwind CSS</span>
        <span>Bhopal, India (IST)</span>
      </div>
    </footer>
  );
};
