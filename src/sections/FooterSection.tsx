"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUp, ArrowUpRight, Command, Terminal } from "lucide-react";
import { proceduralAudio } from "@/lib/proceduralAudio";
import { useWorldStore } from "@/store/useWorldStore";
import { PROJECTS } from "@/data/projects";

export const FooterSection: React.FC = () => {
  const { setPaletteOpen, openTerminal } = useWorldStore();
  const [istTime, setIstTime] = useState("");

  useEffect(() => {
    const update = () => {
      try {
        setIstTime(
          new Intl.DateTimeFormat("en-IN", {
            timeZone: "Asia/Kolkata",
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
          }).format(new Date())
        );
      } catch {
        setIstTime("");
      }
    };
    update();
    const id = setInterval(update, 15000);
    return () => clearInterval(id);
  }, []);

  const scrollToTop = () => {
    proceduralAudio.tick();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative py-10 px-4 sm:px-6 lg:px-8 max-w-[1280px] mx-auto w-full border-t border-[var(--border)] text-xs font-mono text-[var(--text-faint)] z-10 pointer-events-auto">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-[var(--border)]">
        {/* Col 1: Identity, Status & Live IST Badge */}
        <div className="md:col-span-5 flex flex-col justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-heading font-bold text-base text-[var(--text)]">
                Vaidik Gandhi
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-[var(--accent-cyan)]/10 border border-[var(--accent-cyan)]/35 text-[10px] text-[var(--accent-cyan)] inline-flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-cyan)]" />
                <span>Open to Work</span>
              </span>
              {istTime && (
                <span className="px-2 py-0.5 rounded-full bg-[var(--surface-2)] border border-[var(--border)] text-[10px] text-[var(--text-muted)] tabular-mono">
                  Bhopal · {istTime} IST
                </span>
              )}
            </div>
            <p className="mt-2 text-xs font-sans text-[var(--text-muted)] max-w-sm leading-relaxed">
              Native, offline-first Android apps and resilient software systems engineered from Bhopal, India.
            </p>
          </div>
          <div className="text-[11px]">
            vaidik.gandhi1@gmail.com · Offline-Ready Service Worker
          </div>
        </div>

        {/* Col 2: Navigation & Live Web */}
        <div className="md:col-span-4 grid grid-cols-2 gap-4 text-[11px]">
          <div className="flex flex-col gap-2">
            <span className="text-[10px] uppercase tracking-widest text-[var(--text-muted)] mb-1">
              Navigate
            </span>
            <Link href="/projects" className="hover:text-[var(--text)] transition-colors">
              Work ({PROJECTS.length})
            </Link>
            <Link href="/architecture" className="hover:text-[var(--text)] transition-colors">
              Architecture
            </Link>
            <Link href="/lab" className="hover:text-[var(--text)] transition-colors">
              Lab
            </Link>
            <Link href="/proof" className="hover:text-[var(--text)] transition-colors">
              Live Proof
            </Link>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-[10px] uppercase tracking-widest text-[var(--text-muted)] mb-1">
              Connect
            </span>
            <a
              href="https://github.com/Vaidik04"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--text)] transition-colors inline-flex items-center gap-1"
            >
              <span>GitHub</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
            <a
              href="https://in.linkedin.com/in/vaidik-gandhi-395b11378"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--text)] transition-colors inline-flex items-center gap-1"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
            <Link href="/credentials" className="hover:text-[var(--text)] transition-colors">
              Credentials
            </Link>
            <Link href="/contact" className="hover:text-[var(--text)] transition-colors">
              Contact
            </Link>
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
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[var(--surface-1)] border border-[var(--border)] hover:border-[var(--border-hover)] text-[11px] text-[var(--text-muted)] hover:text-[var(--text)] transition-colors cursor-pointer"
            >
              <Command className="w-3 h-3 text-[var(--accent)]" />
              <span>⌘K</span>
            </button>
            <button
              type="button"
              onClick={() => {
                proceduralAudio.tick();
                openTerminal();
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[var(--surface-1)] border border-[var(--border)] hover:border-[var(--border-hover)] text-[11px] text-[var(--text-muted)] hover:text-[var(--text)] transition-colors cursor-pointer"
            >
              <Terminal className="w-3 h-3 text-[var(--accent-cyan)]" />
              <span>CLI</span>
            </button>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-[11px] hover:text-[var(--accent)] transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3 h-3" />
          </button>
        </div>
      </div>

      <div className="pt-5 flex flex-wrap items-center justify-between gap-2 text-[10px]">
        <span>© {new Date().getFullYear()} Vaidik Gandhi</span>
        <span>Built with Next.js, TypeScript, Tailwind &amp; Three.js</span>
      </div>
    </footer>
  );
};
