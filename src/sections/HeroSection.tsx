"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Cpu, Layers, Radio, ShieldCheck } from "lucide-react";
import { useWorldStore } from "@/store/useWorldStore";
import { proceduralAudio } from "@/lib/proceduralAudio";
import { Magnetic } from "@/components/ui/Magnetic";
import BlurText from "@/components/reactbits/BlurText";
import DecryptedText from "@/components/reactbits/DecryptedText";
import RotatingText from "@/components/reactbits/RotatingText";
import StarBorder from "@/components/reactbits/StarBorder";
import GlareHover from "@/components/reactbits/GlareHover";

interface ShowcaseItem {
  id: "girvi" | "jewelbill" | "advokosh" | "nodemeld";
  num: string;
  tabLabel: string;
  name: string;
  accent: string;
  invariant: string;
  subtitle: string;
  screen?: string;
}

const HERO_SHOWCASE: ShowcaseItem[] = [
  {
    id: "girvi",
    num: "01",
    tabLabel: "Girvi",
    name: "Girvi (गिरवी)",
    accent: "#3DDC84",
    invariant: "0 Internet Perms · 64-bit Long Paise",
    subtitle: "Offline Pawn & Gold Loan Ledger",
    screen: "/assets/apps/girvi/01_dashboard.png",
  },
  {
    id: "jewelbill",
    num: "02",
    tabLabel: "JewelBill",
    name: "JewelBill POS",
    accent: "#F5C26B",
    invariant: "240ms Bluetooth SPP · HSN 7113 GST",
    subtitle: "Thermal Jewellery Billing & Khata",
    screen: "/assets/apps/jewelbill/01_dashboard.png",
  },
  {
    id: "advokosh",
    num: "03",
    tabLabel: "AdvoKosh",
    name: "AdvoKosh (एडवोकोश)",
    accent: "#7C5CFF",
    invariant: "SQLCipher AES-256 · StrongBox Keystore",
    subtitle: "Advocate Chamber & Limitation Vault",
    screen: "/assets/apps/advokosh/01_dashboard.png",
  },
  {
    id: "nodemeld",
    num: "04",
    tabLabel: "NodeMeld",
    name: "NodeMeld Mesh",
    accent: "#22D3EE",
    invariant: "Nearby P2P_CLUSTER · ECDH P-256 NSD",
    subtitle: "Offline P2P Task & ML Kit OCR Mesh",
  },
];

export const HeroSection: React.FC = () => {
  const { setActiveAppId, isPlugPulled, isOffline } = useWorldStore();
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const isDisconnected = isPlugPulled || isOffline;
  const current = HERO_SHOWCASE[activeIdx];

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % HERO_SHOWCASE.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const selectShowcase = (idx: number) => {
    proceduralAudio.tick();
    setActiveIdx(idx);
    const target = HERO_SHOWCASE[idx];
    if (target.id !== "nodemeld") {
      setActiveAppId(target.id);
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] flex flex-col justify-between pt-20 sm:pt-24 pb-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full z-10 pointer-events-none"
    >
      {/* Main 6 + 6 Split Editorial & Hardware Specimen */}
      <div className="my-auto py-4 sm:py-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center pointer-events-auto">
        {/* Left 6 Cols: Single Micro-Eyebrow, Sculptural H1, Tight Bio, Clean CTAs */}
        <div className="lg:col-span-6 flex flex-col">
          <div className="mb-5 inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full obsidian-glass w-fit text-[11px] font-mono text-typography-muted whitespace-nowrap">
            <span
              className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                isDisconnected ? "bg-accent-android animate-ping" : "bg-accent-android"
              }`}
            />
            <DecryptedText
              text="01 // BHOPAL, IN"
              speed={26}
              sequential
              animateOn="view"
              className="text-white/80 font-medium"
            />
            <span className="text-white/20">·</span>
            <span className="inline-flex items-center min-w-[148px] overflow-hidden">
              <RotatingText
                texts={["Systems Builder", "Offline-First Mobile", "Applied Edge AI", "Zero-Drift Math"]}
                rotationInterval={2600}
                mainClassName="text-accent-android font-semibold overflow-hidden leading-tight"
                splitLevelClassName="overflow-hidden"
                staggerDuration={0.02}
              />
            </span>
          </div>

          <h1 className="swiss-display font-heading font-bold text-white">
            <BlurText
              text="Quietly focused."
              trigger="load"
              animateBy="words"
              delay={45}
              stepDuration={0.32}
              blur={8}
              distance={14}
              className="inline-flex flex-wrap"
            />
            <motion.span
              initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.65, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="font-editorial-serif text-slate-300/90 tracking-[-0.01em] text-[1.06em] block mt-1"
            >
              Restlessly curious.
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 text-sm sm:text-base text-typography-muted font-sans leading-relaxed max-w-[30rem]"
          >
            I&apos;m <strong className="text-white font-semibold">Vaidik</strong>. I slow down when things get messy, take systems apart until every layer makes sense, and build practical software that works reliably without a cloud safety net.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Magnetic strength={0.2}>
              <StarBorder
                as="button"
                type="button"
                color="#3DDC84"
                radius={8}
                duration={5}
                backgroundColor="#ffffff"
                textColor="#050608"
                onClick={() => {
                  proceduralAudio.tick();
                  document.getElementById("selected-works")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="btn-chrome-sweep !px-5 !py-2.5 !font-mono !font-bold !text-xs !uppercase !tracking-wider cursor-pointer"
              >
                <span className="inline-flex items-center gap-2">
                  <span>Explore Works</span>
                  <ArrowDown className="w-3.5 h-3.5" />
                </span>
              </StarBorder>
            </Magnetic>

            <Magnetic strength={0.2}>
              <Link
                href="/contact"
                onClick={() => proceduralAudio.tick()}
                className="obsidian-glass inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-white/15 hover:border-white/40 text-white font-mono text-xs uppercase tracking-wider transition-colors"
              >
                <span>Get in Touch</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-accent-android" />
              </Link>
            </Magnetic>
          </motion.div>
        </div>

        {/* Right 6 Cols: Integrated Anodized Hardware Specimen Console */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="lg:col-span-6"
        >
          <div className="obsidian-glass-strong rounded-2xl border border-white/[0.12] overflow-hidden shadow-[0_24px_70px_-20px_rgba(0,0,0,0.85)]">
            {/* Attached Top 4-Tab Switcher Rail */}
            <div
              role="tablist"
              aria-label="Featured engineering systems"
              className="grid grid-cols-4 border-b border-white/[0.08] bg-[#080A0F]/90"
            >
              {HERO_SHOWCASE.map((item, idx) => {
                const isSelected = activeIdx === idx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => selectShowcase(idx)}
                    className={`relative py-2.5 px-1 sm:px-2 text-center font-mono text-[10px] sm:text-[11px] transition-colors cursor-pointer border-r last:border-r-0 border-white/[0.06] flex items-center justify-center gap-1 sm:gap-1.5 ${
                      isSelected
                        ? "bg-white/[0.06] text-white font-bold"
                        : "text-typography-muted hover:text-white hover:bg-white/[0.02]"
                    }`}
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                      style={{ backgroundColor: item.accent, opacity: isSelected ? 1 : 0.45 }}
                    />
                    <span className="truncate">{item.tabLabel}</span>
                    {isSelected && (
                      <motion.span
                        layoutId="heroConsoleTab"
                        transition={{ type: "spring", stiffness: 360, damping: 32 }}
                        className="absolute bottom-0 inset-x-0 h-[1.5px]"
                        style={{ backgroundColor: item.accent }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Active Hardware / Architecture Viewport */}
            <div className="relative p-5 sm:p-6 flex items-center justify-center min-h-[340px] sm:min-h-[370px] bg-[radial-gradient(ellipse_at_50%_40%,rgba(61,220,132,0.05),transparent_72%)]">
              <AnimatePresence mode="wait">
                {current.screen ? (
                  <motion.div
                    key={current.id}
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.98 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="w-[195px] sm:w-[210px] mx-auto"
                  >
                    <GlareHover
                      width="100%"
                      height="auto"
                      borderRadius="1.9rem"
                      borderColor="rgba(255,255,255,0.14)"
                      glareColor="#ffffff"
                      glareOpacity={0.14}
                      mode="hover"
                      className="w-full"
                    >
                      <div className="relative w-[195px] sm:w-[210px] rounded-[1.9rem] p-2 bg-[#0B0D12] border border-white/[0.14] shadow-2xl">
                        <div className="absolute top-3 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-black z-20" />
                        <div className="relative aspect-[9/17] rounded-[1.45rem] overflow-hidden bg-black">
                          <Image
                            src={current.screen}
                            alt={`${current.name} production interface`}
                            fill
                            sizes="220px"
                            className="object-cover object-top"
                            priority
                          />
                          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                        </div>
                      </div>
                    </GlareHover>
                  </motion.div>
                ) : (
                  <motion.div
                    key="nodemeld-mesh"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full max-w-[400px] rounded-xl border border-white/[0.1] bg-[#06080C] p-5 font-mono"
                  >
                    <div className="flex items-center justify-between text-[10px] text-sky-400 uppercase tracking-wider pb-3 border-b border-white/[0.08]">
                      <span>NodeMeld P2P Architecture</span>
                      <span>Kotlin 2.0 · Room v3</span>
                    </div>

                    <div className="grid grid-cols-2 gap-3 my-4 text-[11px]">
                      <div className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.06]">
                        <Radio className="w-3.5 h-3.5 text-sky-400 mb-1.5" />
                        <div className="text-white font-semibold">Adaptive Mesh</div>
                        <div className="text-[10px] text-typography-faint mt-0.5">
                          Nearby P2P_CLUSTER + NSD TCP
                        </div>
                      </div>
                      <div className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.06]">
                        <ShieldCheck className="w-3.5 h-3.5 text-accent-android mb-1.5" />
                        <div className="text-white font-semibold">E2EE Transport</div>
                        <div className="text-[10px] text-typography-faint mt-0.5">
                          ECDH P-256 + AES-256-GCM
                        </div>
                      </div>
                      <div className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.06]">
                        <Cpu className="w-3.5 h-3.5 text-amber-400 mb-1.5" />
                        <div className="text-white font-semibold">On-Device OCR</div>
                        <div className="text-[10px] text-typography-faint mt-0.5">
                          ML Kit Latin + Devanagari
                        </div>
                      </div>
                      <div className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.06]">
                        <Layers className="w-3.5 h-3.5 text-violet-400 mb-1.5" />
                        <div className="text-white font-semibold">Kahn DAG Engine</div>
                        <div className="text-[10px] text-typography-faint mt-0.5">
                          Leased retries &amp; SHA-256
                        </div>
                      </div>
                    </div>

                    <div className="text-[10px] text-typography-muted flex items-center justify-between pt-2 border-t border-white/[0.06]">
                      <span>Thermal + Battery Throttling</span>
                      <span className="text-accent-android font-semibold">0 Cloud Required</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Integrated Specimen Footer */}
            <div className="px-4 sm:px-5 py-3 border-t border-white/[0.08] bg-[#080A0F]/95 flex items-center justify-between gap-3 text-[11px] font-mono">
              <div className="min-w-0">
                <div className="text-white font-semibold truncate">{current.name}</div>
                <div className="text-[10px] text-typography-faint truncate">{current.invariant}</div>
              </div>

              <Link
                href={`/projects/${current.id}`}
                data-cursor="OPEN CASE STUDY"
                onClick={() => proceduralAudio.tick()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-white/15 hover:border-accent-android/60 text-white hover:text-accent-android transition-colors flex-shrink-0"
              >
                <span>Case Study</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Hairline Personal Principles Strip */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="grid grid-cols-2 lg:grid-cols-4 gap-5 border-t border-white/[0.08] pt-5 pointer-events-auto"
      >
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
      </motion.div>
    </section>
  );
};
