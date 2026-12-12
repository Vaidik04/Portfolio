"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Check, Copy, ArrowRight, Github, Linkedin, Play } from "lucide-react";
import { proceduralAudio } from "@/lib/proceduralAudio";
import { Magnetic } from "@/components/ui/Magnetic";

export const HomeBeaconTeaser: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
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
      className="relative py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full z-10 pointer-events-auto"
    >
      <div className="relative border-t border-[#E2E8F0]/[0.1] pt-12 pb-6 overflow-hidden">
        <motion.div
          aria-hidden="true"
          animate={
            shouldReduceMotion
              ? undefined
              : { scale: [1, 1.08, 1], opacity: [0.7, 1, 0.7] }
          }
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none -top-12 left-1/3 absolute w-[480px] h-[220px] rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.14),rgba(56,189,248,0.05)_50%,transparent_75%)] blur-3xl"
        />
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
        <div className="relative z-10 text-[11px] font-mono uppercase tracking-widest text-[#38BDF8] mb-3">
          05 // Contact
        </div>

        <h2 className="relative z-10 swiss-heading font-heading font-bold text-[#F8FAFC] max-w-3xl">
          Say hello.
          <span className="block text-[#94A3B8] font-normal mt-1">
            Always up for hard problems and honest conversations.
          </span>
        </h2>
        </motion.div>

        <div className="relative z-10 mt-8 flex flex-wrap items-center gap-3.5">
          <Magnetic strength={0.25}>
            <Link
              href="/contact"
              onClick={() => proceduralAudio.tick()}
              className="btn-chrome-sweep inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#F8FAFC] text-[#06080D] hover:bg-[#38BDF8] font-mono font-bold text-xs uppercase tracking-wider shadow-[0_0_28px_-8px_rgba(56,189,248,0.55)] transition-colors"
            >
              <span>Open Inquiry Form</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </Magnetic>

          <Magnetic strength={0.2}>
            <button
              type="button"
              onClick={copyDirectEmail}
              className="obsidian-glass inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-white/15 hover:border-white/35 text-xs font-mono text-white transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-accent-android" />
                  <span className="text-accent-android">Copied {directEmail}</span>
                </>
              ) : copyFailed ? (
                <span className="text-rose-400">Clipboard blocked: {directEmail}</span>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-typography-muted" />
                  <span>{directEmail}</span>
                </>
              )}
            </button>
          </Magnetic>
        </div>

        <div className="mt-8 pt-6 border-t border-white/[0.08] flex flex-wrap items-center gap-6 text-xs font-mono text-typography-muted">
          <a
            href="https://github.com/Vaidik04"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
          >
            <Github className="w-3.5 h-3.5" />
            <span>GitHub / Vaidik04</span>
          </a>

          <a
            href="https://in.linkedin.com/in/vaidik-gandhi-395b11378"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
          >
            <Linkedin className="w-3.5 h-3.5" />
            <span>LinkedIn</span>
          </a>

          <a
            href="https://play.google.com/store/apps/dev?id=vaidiktech"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-accent-android transition-colors"
          >
            <Play className="w-3 h-3 fill-current" />
            <span>Google Play (VaidikTech)</span>
          </a>
        </div>
      </div>
    </section>
  );
};
