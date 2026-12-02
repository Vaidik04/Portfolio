"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useWorldStore } from "@/store/useWorldStore";
import { proceduralAudio } from "@/lib/proceduralAudio";
import { Magnetic } from "@/components/ui/Magnetic";
import BlurText from "@/components/reactbits/BlurText";
import DecryptedText from "@/components/reactbits/DecryptedText";
import RotatingText from "@/components/reactbits/RotatingText";
import ShinyText from "@/components/reactbits/ShinyText";
import StarBorder from "@/components/reactbits/StarBorder";
import CardSwap, { type CardSwapHandle } from "@/components/reactbits/CardSwap";

const HERO_APPS = [
  {
    id: "girvi" as const,
    name: "Girvi · गिरवी",
    badge: "0 Perms · Play Store",
    accent: "#3DDC84",
    subtitle: "Offline Pawn & Gold Loan Ledger · Long Paise Math",
    screen: "/assets/apps/girvi/01_dashboard.png",
  },
  {
    id: "jewelbill" as const,
    name: "JewelBill · POS",
    badge: "240ms Print · Play Store",
    accent: "#F5C26B",
    subtitle: "Bluetooth ESC/POS Jewellery Billing · HSN 7113",
    screen: "/assets/apps/jewelbill/01_dashboard.png",
  },
  {
    id: "advokosh" as const,
    name: "AdvoKosh · एडवोकोश",
    badge: "StrongBox · Play Store",
    accent: "#7C5CFF",
    subtitle: "SQLCipher AES-256 Advocate Chamber Vault · IPC↔BNS",
    screen: "/assets/apps/advokosh/01_dashboard.png",
  },
  {
    id: "girvi" as const,
    name: "Girvi · Compound Engine",
    badge: "Room SQLite · Offline-First",
    accent: "#22D3EE",
    subtitle: "Deterministic Compound Interest & Vault Audit",
    screen: "/assets/apps/girvi/03_calculator_compound.png",
  },
];

export const HeroSection: React.FC = () => {
  const { activeAppId, setActiveAppId, isPlugPulled, isOffline } = useWorldStore();
  const [deckIndex, setDeckIndex] = useState(0);
  const swapRef = useRef<CardSwapHandle>(null);

  const isDisconnected = isPlugPulled || isOffline;

  const handleSelectApp = (id: "girvi" | "jewelbill" | "advokosh") => {
    proceduralAudio.tick();
    setActiveAppId(id);
    const targetIdx = HERO_APPS.findIndex((a) => a.id === id);
    if (targetIdx !== -1 && targetIdx !== deckIndex) {
      swapRef.current?.next();
    }
  };

  const activeDeckCard = HERO_APPS[deckIndex % HERO_APPS.length];

  return (
    <section
      id="hero"
      className="relative min-h-[88vh] flex flex-col justify-between pt-20 sm:pt-24 pb-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full z-10 pointer-events-none"
    >
      {/* Top Identity Strip */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-3.5 pointer-events-auto"
      >
        <div className="flex items-center gap-2.5 text-[11px] font-mono tracking-widest uppercase text-typography-muted">
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              isDisconnected ? "bg-accent-android animate-ping" : "bg-accent-android"
            }`}
          />
          <DecryptedText
            text="Vaidik Gandhi · Bhopal, India"
            speed={28}
            sequential
            animateOn="view"
            className="text-typography-muted"
          />
        </div>

        <ShinyText
          text="STILL EARLY · BUILDING WITH INTENT"
          color="#64748B"
          shineColor="#E2E8F0"
          speed={3.2}
          className="text-[11px] font-mono tabular-mono tracking-wider"
        />
      </motion.div>

      {/* Main 12-Col Hero: Left Personal Voice + Apps | Right Interactive 3D CardSwap Deck */}
      <div className="my-auto py-4 sm:py-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center pointer-events-auto">
        {/* Left 7 Cols */}
        <div className="lg:col-span-7 flex flex-col">
          {/* Rotating Mindset Badge */}
          <div className="mb-4 inline-flex items-center gap-2 w-fit px-3 py-1 rounded-full obsidian-glass text-[11px] font-mono text-typography-muted whitespace-nowrap">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-android flex-shrink-0" />
            <span className="text-white/60">Focus:</span>
            <RotatingText
              texts={["Systems Architecture", "Offline-First Mobile", "Applied Edge AI", "Zero-Drift Math"]}
              rotationInterval={2600}
              mainClassName="text-white font-semibold"
              staggerDuration={0.02}
            />
          </div>

          <h1 className="swiss-display font-heading font-bold text-white">
            <BlurText
              text="Quietly focused."
              trigger="load"
              animateBy="words"
              delay={50}
              stepDuration={0.32}
              blur={8}
              distance={16}
              className="inline-flex flex-wrap"
            />{" "}
            <motion.span
              initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.65, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="font-editorial-serif text-slate-300/85 tracking-[-0.01em] text-[1.08em] block sm:inline"
            >
              Restlessly curious.
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 text-sm sm:text-base text-typography-muted font-sans leading-relaxed max-w-xl"
          >
            I&apos;m <strong className="text-white font-semibold">Vaidik</strong>—I observe deeply, stay calm when things get chaotic, and can&apos;t leave a hard question alone until I truly understand it. Still early in my journey, building out of Bhopal with intent: figuring out problems without a manual, pushing past yesterday, and making real things work for ordinary people around me.
          </motion.p>

          {/* Flagship Apps Switcher Kept Right in Hero */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6"
          >
            <div className="text-[10px] font-mono uppercase tracking-widest text-typography-faint mb-2">
              Shipped on Google Play · Click to cycle deck
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {HERO_APPS.slice(0, 3).map((app) => {
                const isActive = activeDeckCard.id === app.id || app.id === activeAppId;
                return (
                  <button
                    key={app.name}
                    type="button"
                    onClick={() => handleSelectApp(app.id)}
                    style={isActive ? { borderColor: `${app.accent}90` } : undefined}
                    className={`relative overflow-hidden flex items-center gap-2 px-3 py-2 rounded-md border text-xs font-mono transition-colors cursor-pointer ${
                      isActive
                        ? "bg-white/[0.08] text-white font-semibold"
                        : "bg-white/[0.02] border-white/10 text-typography-muted hover:text-white hover:border-white/25"
                    }`}
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                      style={{ backgroundColor: app.accent }}
                    />
                    <span>{app.name}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Primary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.26, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 flex flex-wrap items-center gap-3"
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
                  <span>All Engineering Works</span>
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

        {/* Right 5 Cols: Always-Active 3D CardSwap Interactive Production Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 flex flex-col items-center justify-center relative pt-4 lg:pt-0"
        >
          <div className="w-full max-w-[360px] flex flex-col items-center">
            <div className="w-full h-[390px] sm:h-[420px] flex items-center justify-center">
              <CardSwap
                ref={swapRef}
                width={260}
                height={365}
                cardDistance={34}
                verticalDistance={28}
                skewAmount={4}
                delay={4200}
                autoplay
                pauseOnHover
                draggable
                cardRadius={16}
                theme="dark"
                onChange={(idx) => setDeckIndex(idx)}
              >
                {HERO_APPS.map((card) => (
                  <div
                    key={card.name}
                    data-cursor="OPEN APP"
                    className="w-full h-full rounded-[16px] bg-[#080A0F] border border-white/[0.14] overflow-hidden flex flex-col justify-between shadow-2xl"
                  >
                    {/* Card Chrome Header */}
                    <div className="px-3.5 py-2.5 border-b border-white/[0.08] flex items-center justify-between bg-[#0B0E14]">
                      <div className="flex items-center gap-2 min-w-0">
                        <span
                          className="w-2 h-2 rounded-full flex-shrink-0"
                          style={{ backgroundColor: card.accent }}
                        />
                        <span className="text-[11px] font-mono font-bold text-white truncate">
                          {card.name}
                        </span>
                      </div>
                      <Link
                        href={`/projects/${card.id}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          proceduralAudio.tick();
                        }}
                        className="text-[10px] font-mono text-typography-muted hover:text-accent-android inline-flex items-center gap-0.5 flex-shrink-0"
                      >
                        <span>Inspect</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </Link>
                    </div>

                    {/* Live App Screenshot */}
                    <div className="relative flex-1 bg-[#050608]">
                      <Image
                        src={card.screen}
                        alt={`${card.name} production interface`}
                        fill
                        sizes="280px"
                        className="object-cover object-top"
                        priority
                      />
                      <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-[#050608] via-[#050608]/85 to-transparent">
                        <div className="text-[10px] font-mono uppercase tracking-wider" style={{ color: card.accent }}>
                          {card.badge}
                        </div>
                        <div className="text-[11px] font-sans text-white/90 truncate mt-0.5">
                          {card.subtitle}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </CardSwap>
            </div>

            {/* Clean Deck Stepper Bar */}
            <div className="mt-4 flex items-center justify-between w-full max-w-[280px] text-[10px] font-mono text-typography-muted">
              <button
                type="button"
                onClick={() => {
                  proceduralAudio.tick();
                  swapRef.current?.prev();
                }}
                className="p-1.5 rounded-md border border-white/10 hover:border-white/30 hover:text-white transition-colors cursor-pointer"
                aria-label="Previous card"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>

              <Link
                href={`/projects/${activeDeckCard.id}`}
                onClick={() => proceduralAudio.tick()}
                className="hover:text-accent-android transition-colors truncate px-2"
              >
                0{(deckIndex % HERO_APPS.length) + 1} / 0{HERO_APPS.length} · {activeDeckCard.name} ↗
              </Link>

              <button
                type="button"
                onClick={() => {
                  proceduralAudio.tick();
                  swapRef.current?.next();
                }}
                className="p-1.5 rounded-md border border-white/10 hover:border-white/30 hover:text-white transition-colors cursor-pointer"
                aria-label="Next card"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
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
