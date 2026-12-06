"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Check, Command, Copy } from "lucide-react";
import { useWorldStore } from "@/store/useWorldStore";
import { proceduralAudio } from "@/lib/proceduralAudio";
import { Magnetic } from "@/components/ui/Magnetic";

interface FlagshipRow {
  id: "girvi" | "jewelbill" | "advokosh" | "nodemeld";
  num: string;
  name: string;
  accent: string;
  invariant: string;
  domain: string;
}

const FLAGSHIP_INDEX: FlagshipRow[] = [
  {
    id: "girvi",
    num: "01",
    name: "Girvi (गिरवी)",
    accent: "#3DDC84",
    invariant: "0 Internet Perms · 64-bit Long Paise",
    domain: "Offline Pawn & Gold Ledger",
  },
  {
    id: "jewelbill",
    num: "02",
    name: "JewelBill POS",
    accent: "#F5C26B",
    invariant: "240ms Bluetooth SPP · HSN 7113 GST",
    domain: "Thermal Jewellery Billing",
  },
  {
    id: "advokosh",
    num: "03",
    name: "AdvoKosh (एडवोकोश)",
    accent: "#7C5CFF",
    invariant: "SQLCipher AES-256 · StrongBox Keystore",
    domain: "Encrypted Advocate Chamber",
  },
  {
    id: "nodemeld",
    num: "04",
    name: "NodeMeld Mesh",
    accent: "#22D3EE",
    invariant: "Nearby P2P_CLUSTER · ECDH P-256 NSD",
    domain: "Offline P2P & ML Kit Mesh",
  },
];

export const HeroSection: React.FC = () => {
  const { setActiveAppId, isPlugPulled, isOffline, setPaletteOpen } = useWorldStore();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const isDisconnected = isPlugPulled || isOffline;

  const copyEmail = async () => {
    proceduralAudio.tick();
    try {
      await navigator.clipboard.writeText("vaidik.gandhi1@gmail.com");
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const entryTransition = shouldReduceMotion
    ? { duration: 0 }
    : { duration: 0.45, ease: [0.16, 1, 0.3, 1] as const };

  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] flex flex-col justify-between pt-20 sm:pt-24 pb-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full z-10 pointer-events-none"
    >
      {/* Main 6 + 6 Split Editorial & Builder Index */}
      <div className="my-auto py-4 sm:py-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center pointer-events-auto">
        {/* Left 6 Cols: Static Eyebrow, Crisp H1, High-Contrast Bio, Machined CTAs */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={entryTransition}
          className="lg:col-span-6 flex flex-col"
        >
          <div className="mb-5 flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.14em] text-typography-muted">
            <span
              className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                isDisconnected ? "bg-accent-android animate-ping" : "bg-accent-android"
              }`}
            />
            <span className="text-white/90 font-medium">Vaidik Gandhi</span>
            <span className="text-white/25">/</span>
            <span>Systems &amp; Applied AI Engineer · Bhopal, IN</span>
          </div>

          <h1 className="swiss-display font-heading font-bold text-white">
            <span className="block">Systems &amp; AI</span>
            <span className="font-editorial-serif text-slate-300 tracking-[-0.01em] text-[1.04em] block mt-2">
              built to hold.
            </span>
          </h1>

          <p className="mt-6 text-sm sm:text-base text-slate-300/90 font-sans leading-relaxed max-w-[31rem]">
            Quietly focused, restlessly curious. I&apos;m{" "}
            <strong className="text-white font-semibold">Vaidik</strong>. I slow down
            when things get messy, take complex problems apart layer by layer, and
            build practical software across systems engineering, applied AI, web
            platforms, and offline-first mobile.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Magnetic strength={0.16}>
              <button
                type="button"
                onClick={() => {
                  proceduralAudio.tick();
                  document.getElementById("selected-works")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#F4F4F5] hover:bg-white text-[#050608] font-mono font-bold text-xs uppercase tracking-wider border border-white/80 transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Explore Works</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </button>
            </Magnetic>

            <Magnetic strength={0.16}>
              <Link
                href="/contact"
                onClick={() => proceduralAudio.tick()}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#090B10] hover:bg-[#0F121A] border border-white/[0.14] hover:border-white/30 text-white font-mono text-xs uppercase tracking-wider transition-colors"
              >
                <span>Get in Touch</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-accent-android" />
              </Link>
            </Magnetic>

            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-md border border-white/[0.08] hover:border-white/25 bg-white/[0.02] text-typography-muted hover:text-white font-mono text-[11px] transition-colors cursor-pointer"
              title="Copy vaidik.gandhi1@gmail.com"
            >
              {copiedEmail ? (
                <>
                  <Check className="w-3.5 h-3.5 text-accent-android" />
                  <span className="text-accent-android">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Email</span>
                </>
              )}
            </button>
          </div>

          {/* Subtle Keyboard Command Hint */}
          <div className="mt-5 flex items-center gap-3 text-[11px] font-mono text-typography-faint">
            <button
              type="button"
              onClick={() => {
                proceduralAudio.tick();
                setPaletteOpen(true);
              }}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer"
            >
              <kbd className="px-1.5 py-0.5 rounded bg-white/[0.05] border border-white/10 text-[10px] text-white/80 inline-flex items-center gap-1">
                <Command className="w-2.5 h-2.5" />
                <span>K</span>
              </kbd>
              <span>Quick jump across 39 builds &amp; IIT certs</span>
            </button>
          </div>
        </motion.div>

        {/* Right 6 Cols: Studio Builder Portrait + 4-Row Swiss Project Index */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6"
        >
          <div className="rounded-2xl border border-white/[0.1] bg-[#090B10]/95 backdrop-blur-md overflow-hidden shadow-[0_24px_70px_-24px_rgba(0,0,0,0.9)]">
            {/* Builder Portrait & Engineering Dossier Header */}
            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-5 border-b border-white/[0.08]">
              <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden border border-white/[0.12] bg-[#14171F] flex-shrink-0">
                <Image
                  src="/assets/vaidik_hero_portrait.jpg"
                  alt="Vaidik Gandhi studio portrait"
                  fill
                  sizes="112px"
                  className="object-cover object-top"
                  priority
                />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-widest text-typography-faint">
                  <span>Builder Dossier</span>
                  <span className="text-accent-android">38+ Documented Builds</span>
                </div>
                <div className="mt-1.5 text-base sm:text-lg font-heading font-bold text-white tracking-tight">
                  Vaidik Gandhi
                </div>
                <p className="mt-1 text-xs text-typography-muted font-sans leading-relaxed">
                  Systems engineering, applied AI &amp; optimization, full-stack web platforms, and local-first software.
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5 text-[10px] font-mono text-slate-300">
                  <span className="px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.08]">
                    Next.js / TS
                  </span>
                  <span className="px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.08]">
                    Kotlin 2.0
                  </span>
                  <span className="px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.08]">
                    Python / AI
                  </span>
                  <span className="px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.08]">
                    SQLite &amp; Crypto
                  </span>
                </div>
              </div>
            </div>

            {/* 4-Row Flagship Systems Index */}
            <div className="divide-y divide-white/[0.06]">
              {FLAGSHIP_INDEX.map((item) => (
                <Link
                  key={item.id}
                  href={`/projects/${item.id}`}
                  data-cursor="OPEN CASE STUDY"
                  onMouseEnter={() => {
                    if (item.id !== "nodemeld") {
                      setActiveAppId(item.id);
                    }
                  }}
                  onClick={() => proceduralAudio.tick()}
                  className="group px-5 sm:px-6 py-3.5 flex items-center justify-between gap-4 hover:bg-white/[0.03] transition-colors"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="text-[11px] font-mono text-typography-faint tabular-mono w-5 flex-shrink-0">
                      {item.num}
                    </span>
                    <span
                      className="w-2 h-2 rounded-full flex-shrink-0"
                      style={{ backgroundColor: item.accent }}
                    />
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-heading font-semibold text-white group-hover:text-accent-android transition-colors truncate">
                          {item.name}
                        </span>
                        <span className="hidden sm:inline text-[11px] font-sans text-typography-faint truncate">
                          {item.domain}
                        </span>
                      </div>
                      <div className="text-[11px] font-mono text-typography-muted truncate mt-0.5">
                        {item.invariant}
                      </div>
                    </div>
                  </div>

                  <ArrowUpRight className="w-4 h-4 text-typography-faint group-hover:text-accent-android group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all flex-shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Hairline Personal Principles Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 border-t border-white/[0.08] pt-5 pointer-events-auto">
        <div>
          <div className="text-[10px] font-mono uppercase tracking-widest text-typography-faint">
            01 // Temperament
          </div>
          <div className="text-xs sm:text-sm font-sans font-medium text-white mt-1">
            Calm under chaos
          </div>
        </div>

        <div>
          <div className="text-[10px] font-mono uppercase tracking-widest text-typography-faint">
            02 // Habit
          </div>
          <div className="text-xs sm:text-sm font-sans font-medium text-white mt-1">
            Let actions do the talking
          </div>
        </div>

        <div>
          <div className="text-[10px] font-mono uppercase tracking-widest text-typography-faint">
            03 // Drive
          </div>
          <div className="text-xs sm:text-sm font-sans font-medium text-white mt-1">
            Hard problems, no manual
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            proceduralAudio.tick();
            document.getElementById("selected-works")?.scrollIntoView({ behavior: "smooth" });
          }}
          className="text-left group cursor-pointer"
        >
          <div className="text-[10px] font-mono uppercase tracking-widest text-typography-faint group-hover:text-accent-android transition-colors">
            04 // Proof ↓
          </div>
          <div className="text-xs sm:text-sm font-mono font-medium text-accent-android mt-1">
            See what curiosity built
          </div>
        </button>
      </div>
    </section>
  );
};
