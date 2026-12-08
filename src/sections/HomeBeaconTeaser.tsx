"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, Copy, ArrowRight, Github, Linkedin, Play } from "lucide-react";
import { proceduralAudio } from "@/lib/proceduralAudio";
import { Magnetic } from "@/components/ui/Magnetic";

export const HomeBeaconTeaser: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const directEmail = "vaidik.gandhi1@gmail.com";

  const copyDirectEmail = async () => {
    proceduralAudio.tick();
    try {
      await navigator.clipboard.writeText(directEmail);
      setCopyFailed(false);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopyFailed(true);
      setTimeout(() => setCopyFailed(false), 2500);
    }
  };

  return (
    <section
      id="contact"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-[1280px] mx-auto w-full z-10 pointer-events-auto"
    >
      <div className="relative border-t border-[var(--border)] pt-12 pb-4 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none -top-12 left-1/3 absolute w-[460px] h-[200px] rounded-full bg-[radial-gradient(circle,rgba(108,124,255,0.14),rgba(56,225,255,0.05)_50%,transparent_75%)] blur-3xl"
        />
        <div className="relative z-10 text-[11px] font-mono uppercase tracking-[0.18em] text-[var(--accent)] mb-3">
          04 // Contact
        </div>

        <h2 className="relative z-10 swiss-heading font-heading font-bold text-[var(--text)] max-w-3xl">
          Say hello.
          <span className="block text-[var(--text-muted)] font-normal mt-1">
            Always up for hard problems and honest conversations.
          </span>
        </h2>

        <div className="relative z-10 mt-8 flex flex-wrap items-center gap-3.5">
          <Magnetic strength={0.22}>
            <Link
              href="/contact"
              onClick={() => proceduralAudio.tick()}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[#EDEEF2] font-mono font-semibold text-xs uppercase tracking-wider shadow-[0_12px_28px_-10px_rgba(108,124,255,0.55)] transition-colors"
            >
              <span>Open Inquiry Form</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </Magnetic>

          <Magnetic strength={0.18}>
            <button
              type="button"
              onClick={copyDirectEmail}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-[var(--surface-1)] hover:bg-[var(--surface-2)] border border-[var(--border)] hover:border-[var(--border-hover)] text-xs font-mono text-[var(--text)] transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[var(--accent-cyan)]" />
                  <span className="text-[var(--accent-cyan)]">Copied {directEmail}</span>
                </>
              ) : copyFailed ? (
                <span className="text-rose-400">Clipboard blocked: {directEmail}</span>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                  <span>{directEmail}</span>
                </>
              )}
            </button>
          </Magnetic>
        </div>

        <div className="relative z-10 mt-8 pt-6 border-t border-[var(--border)] flex flex-wrap items-center gap-6 text-xs font-mono text-[var(--text-muted)]">
          <a
            href="https://github.com/Vaidik04"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-[var(--text)] transition-colors"
          >
            <Github className="w-3.5 h-3.5" />
            <span>GitHub / Vaidik04</span>
          </a>

          <a
            href="https://in.linkedin.com/in/vaidik-gandhi-395b11378"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-[var(--text)] transition-colors"
          >
            <Linkedin className="w-3.5 h-3.5" />
            <span>LinkedIn</span>
          </a>

          <a
            href="https://play.google.com/store/apps/dev?id=vaidiktech"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-[var(--accent)] transition-colors"
          >
            <Play className="w-3 h-3 fill-current" />
            <span>Google Play (VaidikTech)</span>
          </a>
        </div>
      </div>
    </section>
  );
};
