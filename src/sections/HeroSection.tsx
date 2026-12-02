"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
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
    invariant: "0 Internet Perms · 64-bit Paise",
    domain: "Offline Pawn Ledger",
  },
  {
    id: "jewelbill",
    num: "02",
    name: "JewelBill POS",
    accent: "#F5C26B",
    invariant: "240ms BLE SPP · HSN 7113 GST",
    domain: "Thermal Jewellery POS",
  },
  {
    id: "advokosh",
    num: "03",
    name: "AdvoKosh (एडवोकोश)",
    accent: "#7C5CFF",
    invariant: "SQLCipher AES-256 · StrongBox",
    domain: "Encrypted Legal Vault",
  },
  {
    id: "nodemeld",
    num: "04",
    name: "NodeMeld Mesh",
    accent: "#22D3EE",
    invariant: "Nearby P2P · ECDH P-256",
    domain: "Offline P2P & OCR Mesh",
  },
];

export const HeroSection: React.FC = () => {
  const { setActiveAppId, isPlugPulled, isOffline } = useWorldStore();
  const shouldReduceMotion = useReducedMotion();
  const isDisconnected = isPlugPulled || isOffline;

  const entryTransition = shouldReduceMotion
    ? { duration: 0 }
    : { duration: 0.45, ease: [0.16, 1, 0.3, 1] as const };

  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] flex flex-col justify-between pt-20 sm:pt-24 pb-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full z-10 pointer-events-none"
    >
      {/* Main 6 + 6 Split Editorial & Architectural Bento */}
      <div className="my-auto py-4 sm:py-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center pointer-events-auto">
        {/* Left 6 Cols: Static Eyebrow, Crisp H1, High-Contrast Bio, Machined CTAs */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={entryTransition}
          className="lg:col-span-6 flex flex-col max-w-xl"
        >
          <div className="mb-5 flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.14em] text-typography-muted">
            <span
              className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                isDisconnected ? "bg-accent-android animate-ping" : "bg-accent-android"
              }`}
            />
            <span className="text-white/90 font-medium">Vaidik Gandhi</span>
            <span className="text-white/25">/</span>
            <span>Android &amp; Systems Engineer · Bhopal, IN</span>
          </div>

          <h1 className="swiss-display font-heading font-bold text-white">
            <span className="block">Offline-first systems</span>
            <span className="font-editorial-serif text-slate-300 tracking-[-0.01em] text-[1.04em] block mt-2">
              built to hold.
            </span>
          </h1>

          <p className="mt-6 text-sm sm:text-base text-slate-300/90 font-sans leading-relaxed">
            Quietly focused, restlessly curious. I&apos;m{" "}
            <strong className="text-white font-semibold">Vaidik</strong>. I build
            zero-network Android ledgers, exact integer paise math engines, Bluetooth
            thermal POS tools, and encrypted P2P meshes.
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
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#0C0F16] hover:bg-[#131722] border border-white/[0.14] hover:border-white/30 text-white font-mono text-xs uppercase tracking-wider transition-colors"
              >
                <span>Get in Touch</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-accent-android" />
              </Link>
            </Magnetic>
          </div>
        </motion.div>

        {/* Right 6 Cols: Dense Architectural Bento (Portrait + Telemetry + 2x2 Flagship Grid) */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 space-y-3"
        >
          {/* Top Bento Row: Studio Portrait + Systems Telemetry */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
            <div className="sm:col-span-5 relative aspect-square sm:aspect-auto sm:min-h-[196px] rounded-xl overflow-hidden border border-white/[0.14] bg-[#14171F]">
              <Image
                src="/assets/vaidik_hero_portrait.jpg"
                alt="Vaidik Gandhi studio portrait"
                fill
                sizes="(max-width: 640px) 100vw, 240px"
                className="object-cover object-top"
                priority
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
              <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[10px] font-mono">
                <span className="text-white font-semibold">Vaidik Gandhi</span>
                <span className="text-accent-android">IN · 01</span>
              </div>
            </div>

            <div className="sm:col-span-7 rounded-xl border border-white/[0.12] bg-[#0C0F16] p-4 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-typography-faint">
                  <span>Engineering Spec</span>
                  <span className="text-accent-android">Local-First</span>
                </div>

                <div className="mt-3 grid grid-cols-3 gap-2 border-y border-white/[0.06] py-3">
                  <div>
                    <div className="text-lg font-heading font-bold text-white tabular-mono">38</div>
                    <div className="text-[10px] font-mono text-typography-faint">Systems</div>
                  </div>
                  <div>
                    <div className="text-lg font-heading font-bold text-accent-android tabular-mono">03</div>
                    <div className="text-[10px] font-mono text-typography-faint">Shipped Apps</div>
                  </div>
                  <div>
                    <div className="text-lg font-heading font-bold text-white tabular-mono">0</div>
                    <div className="text-[10px] font-mono text-typography-faint">Cloud Deps</div>
                  </div>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap gap-1.5 text-[10px] font-mono text-slate-300">
                <span className="px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.08]">
                  Kotlin 2.0
                </span>
                <span className="px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.08]">
                  SQLCipher
                </span>
                <span className="px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.08]">
                  Room WAL
                </span>
                <span className="px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.08]">
                  BLE SPP
                </span>
                <span className="px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.08]">
                  Nearby P2P
                </span>
              </div>
            </div>
          </div>

          {/* Bottom Bento Row: 2x2 Flagship Systems Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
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
                className="group rounded-xl border border-white/[0.1] hover:border-white/[0.24] bg-[#0C0F16] hover:bg-[#111520] p-3.5 flex flex-col justify-between transition-colors"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-[10px] font-mono text-typography-faint tabular-mono">
                      {item.num}
                    </span>
                    <span
                      className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                      style={{ backgroundColor: item.accent }}
                    />
                    <span className="text-xs font-mono text-typography-muted truncate">
                      {item.domain}
                    </span>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-typography-faint group-hover:text-accent-android group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all flex-shrink-0" />
                </div>

                <div className="mt-2">
                  <div className="text-sm font-heading font-semibold text-white group-hover:text-accent-android transition-colors truncate">
                    {item.name}
                  </div>
                  <div className="text-[10px] font-mono text-typography-faint truncate mt-0.5">
                    {item.invariant}
                  </div>
                </div>
              </Link>
            ))}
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
