"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp, ArrowUpRight, Command, Terminal } from "lucide-react";
import { proceduralAudio } from "@/lib/proceduralAudio";
import { useWorldStore } from "@/store/useWorldStore";
import { PROJECTS } from "@/data/projects";

export const FooterSection: React.FC = () => {
  const { setPaletteOpen, openTerminal } = useWorldStore();

  const scrollToTop = () => {
    proceduralAudio.tick();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full border-t border-white/[0.08] text-xs font-mono text-typography-faint z-10 pointer-events-auto">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-white/[0.06]">
        {/* Col 1: Identity & Availability */}
        <div className="md:col-span-5 flex flex-col justify-between gap-3">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="font-heading font-bold text-base text-white">Vaidik Gandhi</span>
              <span className="px-2 py-0.5 rounded-full bg-accent-android/10 border border-accent-android/30 text-[10px] text-accent-android inline-flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-android" />
                <span>Open to Work</span>
              </span>
            </div>
            <p className="mt-2 text-xs font-sans text-typography-muted max-w-sm leading-relaxed">
              Systems engineering, applied AI, offline-first Android ledgers, and full-stack web platforms built from Bhopal, India.
            </p>
          </div>
          <div className="text-[11px] text-typography-faint">
            0 KB Analytics · Offline-Ready Service Worker Shell
          </div>
        </div>

        {/* Col 2: Routes & Live Web Platforms */}
        <div className="md:col-span-4 grid grid-cols-2 gap-4 text-[11px]">
          <div className="flex flex-col gap-2">
            <span className="text-[10px] uppercase tracking-widest text-white/60 mb-1">Navigate</span>
            <Link href="/projects" className="hover:text-white transition-colors">Works ({PROJECTS.length})</Link>
            <Link href="/lab" className="hover:text-white transition-colors">R&amp;D Lab</Link>
            <Link href="/architecture" className="hover:text-white transition-colors">Architecture</Link>
            <Link href="/proof" className="hover:text-white transition-colors">Live Proof</Link>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-[10px] uppercase tracking-widest text-white/60 mb-1">Live Web</span>
            <a
              href="https://vaidiktech.app"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent-android transition-colors inline-flex items-center gap-1"
            >
              <span>vaidiktech.app</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
            <a
              href="https://vaidikratnam.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F5C26B] transition-colors inline-flex items-center gap-1"
            >
              <span>vaidikratnam.com</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
            <Link href="/credentials" className="hover:text-white transition-colors">Credentials</Link>
            <Link href="/contact" className="hover:text-white transition-colors">Contact</Link>
          </div>
        </div>

        {/* Col 3: Keyboard Tools & Top */}
        <div className="md:col-span-3 flex flex-col justify-between items-start md:items-end gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                proceduralAudio.tick();
                setPaletteOpen(true);
              }}
              className="px-2.5 py-1.5 rounded-md border border-white/10 hover:border-white/30 bg-white/[0.02] text-typography-muted hover:text-white transition-colors inline-flex items-center gap-1.5 cursor-pointer text-[11px]"
            >
              <Command className="w-3 h-3 text-accent-android" />
              <span>Palette (⌘K)</span>
            </button>
            <button
              type="button"
              onClick={() => {
                proceduralAudio.tick();
                openTerminal();
              }}
              className="px-2.5 py-1.5 rounded-md border border-white/10 hover:border-sky-400/40 bg-white/[0.02] text-typography-muted hover:text-sky-400 transition-colors inline-flex items-center gap-1.5 cursor-pointer text-[11px]"
            >
              <Terminal className="w-3 h-3" />
              <span>CLI (`)</span>
            </button>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="obsidian-glass inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-white/10 hover:border-white/30 text-white transition-colors cursor-pointer"
            aria-label="Scroll to top"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-typography-faint">
        <span>© 2026 Vaidik Gandhi · Built with Next.js, TypeScript &amp; Tailwind CSS</span>
        <span>Bhopal, India (IST)</span>
      </div>
    </footer>
  );
};
