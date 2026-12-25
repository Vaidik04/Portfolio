"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, Check, Copy, Power } from "lucide-react";
import { useWorldStore } from "@/store/useWorldStore";
import { proceduralAudio } from "@/lib/proceduralAudio";
import { Magnetic } from "@/components/ui/Magnetic";
import { toast } from "@/components/ds/Toast";
import DotGrid from "@/components/reactbits/DotGrid";
import StarBorder from "@/components/reactbits/StarBorder";
import DecryptedText from "@/components/reactbits/DecryptedText";
import { SystemsSchematic } from "@/components/graphics/SystemsSchematic";
import { TopoField } from "@/components/graphics/TopoField";
import { HeroOmniStage } from "@/components/fx/HeroOmniStage";
import { MobileHeroStage } from "@/components/fx/MobileHeroStage";

const IDENTITY_TRAITS = ["Curious", "First Principles", "Patient", "Independent"];
const FOCUS_TOPICS = ["Systems", "Applied AI", "Offline-First Android", "First Principles"];

const HERO_FLAGSHIPS = [
  {
    id: "girvi",
    name: "Girvi (गिरवी)",
    subtitle: "Pawn & Loan Ledger",
    icon: "/assets/apps/girvi/logo.png",
    accent: "#F0A35D",
    badge: "AMBER · LEDGER",
    href: "/projects/girvi",
  },
  {
    id: "jewelbill",
    name: "JewelBill",
    subtitle: "Jewellery GST & POS",
    icon: "/assets/apps/jewelbill/logo.png",
    accent: "#D6B56E",
    badge: "GOLD · RETAIL POS",
    href: "/projects/jewelbill",
  },
  {
    id: "advokosh",
    name: "AdvoKosh",
    subtitle: "Advocate Practice Suite",
    icon: "/assets/apps/advokosh/logo.png",
    accent: "#79A9ED",
    badge: "BLUE · LEGAL",
    href: "/projects/advokosh",
  },
];

export const HeroSection: React.FC = () => {
  const { isPlugPulled, isOffline, setPaletteOpen, togglePlug } = useWorldStore();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const coordRef = useRef<HTMLSpanElement>(null);
  const [focusIdx, setFocusIdx] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const id = setInterval(() => {
      setFocusIdx((prev) => (prev + 1) % FOCUS_TOPICS.length);
    }, 2400);
    return () => clearInterval(id);
  }, [shouldReduceMotion]);
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const textParallaxY = useTransform(scrollYProgress, [0, 1], [0, -28]);
  const portraitParallaxY = useTransform(scrollYProgress, [0, 1], [0, -48]);
  const portraitParallaxScale = useTransform(scrollYProgress, [0, 1], [1, 0.96]);
  const isDisconnected = isPlugPulled || isOffline;

  const copyEmail = async () => {
    proceduralAudio.tick();
    try {
      await navigator.clipboard.writeText("vaidik.gandhi1@gmail.com");
      setCopiedEmail(true);
      toast.success("Email copied", "vaidik.gandhi1@gmail.com");
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const entryTransition = shouldReduceMotion
    ? { duration: 0 }
    : { duration: 0.45, ease: [0.16, 1, 0.3, 1] as const };

  const HERO_FLAGSHIPS_META: Record<string, string> = {
    girvi: "0 drift",
    jewelbill: "240ms",
    advokosh: "AES-256",
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      onMouseMove={(e) => {
        if (shouldReduceMotion) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const px = Math.round(e.clientX - rect.left);
        const py = Math.round(e.clientY - rect.top);
        const x = (px / rect.width) * 100;
        const y = (py / rect.height) * 100;
        if (spotlightRef.current) {
          spotlightRef.current.style.background = isDisconnected
            ? `radial-gradient(600px circle at ${x}% ${y}%, rgba(240, 163, 93, 0.085), transparent 62%)`
            : `radial-gradient(600px circle at ${x}% ${y}%, rgba(57, 208, 189, 0.075), transparent 62%)`;
        }
        if (coordRef.current) {
          coordRef.current.textContent = `PTR ${String(px).padStart(4, "0")} / ${String(py).padStart(4, "0")}`;
        }
      }}
      className="relative min-h-[100svh] md:min-h-[100dvh] flex flex-col justify-between pt-[calc(4.15rem+env(safe-area-inset-top))] sm:pt-24 pb-[calc(5.1rem+env(safe-area-inset-bottom))] md:pb-7 px-4 sm:px-6 lg:px-8 max-w-7xl 2xl:max-w-[1440px] mx-auto w-full z-10 pointer-events-auto"
    >
      {/* Live Discreet Cursor Telemetry Coordinate HUD (XL Desktop Only) */}
      <div
        aria-hidden="true"
        className="hidden xl:flex items-center gap-2.5 absolute top-[5.4rem] right-8 z-20 px-3 py-1 rounded-full bg-[#070C15]/80 border border-[rgba(145,161,181,0.16)] text-[9px] font-mono tracking-[0.14em] text-[#687B92] pointer-events-none select-none"
      >
        <span
          className={`w-1.5 h-1.5 rounded-full ${
            isDisconnected ? "bg-[#F0A35D] animate-ping" : "bg-[#39D0BD]"
          }`}
        />
        <span ref={coordRef} className="tabular-nums text-[#91A1B5]">
          PTR 0000 / 0000
        </span>
        <span className="text-white/15">|</span>
        <span>23.26°N 77.41°E</span>
      </div>
      {/* Volumetric Blueprint Coordinate Grid + Live Topographic Isolines + Systems Schematic */}
      <div
        aria-hidden="true"
        className="hero-coord-grid pointer-events-none absolute inset-0 z-0"
      />
      {isDesktop && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
        >
          <TopoField opacity={0.56} levels={6} speed={0.3} interactive />
        </div>
      )}
      {/* Clean architectural backdrop + Custom Animated SVG Systems Schematic */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(19, 34, 56, 0.32) 0%, rgba(7, 12, 21, 0) 60%)",
        }}
      />
      <SystemsSchematic />
      {/* Lightweight Static Blueprint Hairlines on Phones (Zero GPU Cost) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 390 640"
        fill="none"
        className="pointer-events-none absolute inset-0 z-0 w-full h-full md:hidden opacity-45"
      >
        <path d="M 16 86 H 96 L 116 106 H 374" stroke="rgba(57,208,189,0.22)" strokeWidth="1" />
        <path d="M 16 560 H 210 L 230 540 H 374" stroke="rgba(101,207,229,0.16)" strokeWidth="1" />
        <circle cx="96" cy="86" r="2.5" fill="#070C15" stroke="#39D0BD" strokeWidth="1.2" />
        <circle cx="210" cy="560" r="2.5" fill="#070C15" stroke="#65CFE5" strokeWidth="1.2" />
        <path d="M 16 620 V 632 H 28" stroke="rgba(57,208,189,0.25)" strokeWidth="1" />
        <path d="M 374 620 V 632 H 362" stroke="rgba(145,161,181,0.22)" strokeWidth="1" />
      </svg>
      {!shouldReduceMotion && isDesktop && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 opacity-75"
        >
          <DotGrid
            dotSize={2.5}
            gap={36}
            baseColor="#132238"
            activeColor="#39D0BD"
            proximity={130}
            shockRadius={210}
            shockStrength={2.8}
            glow={0.5}
            fade={0.35}
            opacity={0.56}
            dpr={1}
            intro={false}
            mouseInteraction
            clickShock
          />
        </div>
      )}
      {!shouldReduceMotion && (
        <div
          ref={spotlightRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 hidden lg:block"
        />
      )}

      {/* Responsive Asymmetric Monolith: 1-Col Portrait, 2-Col Landscape Phone & Tablet/Desktop */}
      <motion.div
        className="hero-landscape-grid relative z-10 my-auto py-2 sm:py-6 grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5 md:gap-8 lg:gap-12 items-center pointer-events-auto"
      >
        {/* Mobile Holographic Interactive 3-Mode OmniCard (< md / < 768px) */}
        <div className="hero-landscape-stage md:hidden w-full">
          <MobileHeroStage traits={IDENTITY_TRAITS} />
        </div>

        {/* Left 7 Cols: Identity Eyebrow, Personal H1, 1-Sentence Lede, CTAs */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={entryTransition}
          style={!shouldReduceMotion && isDesktop ? { y: textParallaxY } : undefined}
          className="hero-landscape-copy md:col-span-7 flex flex-col will-change-transform"
        >
          <div className="mb-3 sm:mb-5 inline-flex flex-wrap items-center gap-2 w-fit max-w-full px-3 sm:px-3.5 py-1.5 rounded-full bg-[#0C1524] border border-[rgba(145,161,181,0.18)] text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.12em] sm:tracking-[0.15em] text-[#91A1B5]">
            <span
              className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                isDisconnected ? "bg-[#F0A35D] animate-ping" : "bg-[#39D0BD] shadow-[0_0_8px_#39D0BD]"
              }`}
            />
            <span className="hidden md:inline font-medium text-[#91A1B5]">
              {isDesktop ? (
                <DecryptedText
                  text="Vaidik Gandhi · Bhopal, IN"
                  animateOn="hover"
                  speed={28}
                  maxIterations={10}
                  scrambleColor={isDisconnected ? "#F0A35D" : "#39D0BD"}
                  sequential
                />
              ) : (
                "Vaidik Gandhi · Bhopal, IN"
              )}
            </span>
            <span
              className={`inline-flex items-center px-2 md:px-2.5 py-0.5 rounded-full md:border text-[10px] font-mono tracking-wider overflow-hidden md:min-w-[164px] justify-center transition-colors duration-500 ${
                isDisconnected
                  ? "md:bg-[#F0A35D]/12 md:border-[#F0A35D]/40 text-[#F0A35D]"
                  : "md:bg-[#39D0BD]/12 md:border-[#39D0BD]/35 text-[#39D0BD]"
              }`}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={FOCUS_TOPICS[focusIdx]}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={
                    shouldReduceMotion
                      ? { duration: 0 }
                      : { duration: 0.24, ease: [0.16, 1, 0.3, 1] }
                  }
                  className="inline-block whitespace-nowrap"
                >
                  {FOCUS_TOPICS[focusIdx]}
                </motion.span>
              </AnimatePresence>
            </span>
          </div>

          <h1 className="font-heading font-bold text-[#F1F5F9] text-[clamp(2rem,8.4vw,2.75rem)] md:text-[clamp(2.6rem,4.6vw,5.05rem)] leading-[0.98] tracking-[-0.036em]">
            <span className="block overflow-hidden pb-0.5">
              <motion.span
                initial={shouldReduceMotion ? false : { y: "105%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : { duration: 0.62, delay: 0.04, ease: [0.16, 1, 0.3, 1] }
                }
                className="block"
              >
                Quietly focused.
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-1 mt-1.5 sm:mt-2">
              <motion.span
                initial={shouldReduceMotion ? false : { y: "105%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : { duration: 0.68, delay: 0.14, ease: [0.16, 1, 0.3, 1] }
                }
                className={`block font-editorial-serif tracking-[-0.015em] text-[1.04em] transition-colors duration-500 ${
                  isDisconnected ? "text-[#F0A35D]" : "text-teal-sheen"
                }`}
              >
                Restlessly curious.
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.45, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="mt-3.5 sm:mt-5 text-sm sm:text-base text-[#F3F6FA]/90 font-sans leading-relaxed max-w-[30rem]"
          >
            I&apos;m <strong className="text-white font-semibold">Vaidik Gandhi</strong>. I build
            native, offline-first Android apps that run businesses.
          </motion.p>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.45, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2.5 sm:gap-3.5"
          >
            <Magnetic strength={0.16} className="w-full sm:w-auto">
              <button
                type="button"
                data-cursor="EXPLORE"
                onClick={() => {
                  proceduralAudio.tick();
                  document.getElementById("selected-works")?.scrollIntoView({ behavior: "smooth" });
                }}
                className={`btn-chrome-sweep w-full sm:w-auto justify-center inline-flex items-center gap-2 sm:gap-2.5 px-5 sm:px-6 min-h-[46px] rounded-full text-[#070C15] font-mono font-bold text-xs uppercase tracking-wider transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer ${
                  isDisconnected
                    ? "bg-[#F0A35D] hover:bg-[#F5B97F] shadow-[0_0_28px_-8px_rgba(240,163,93,0.55)]"
                    : "bg-[#39D0BD] hover:bg-[#57E0CF] shadow-[0_0_28px_-8px_rgba(57,208,189,0.5)]"
                }`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#070C15]" />
                <span>Selected Works</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </button>
            </Magnetic>

            <div className="grid grid-cols-2 sm:flex sm:items-center gap-2.5 sm:gap-3.5 w-full sm:w-auto">
              <Magnetic strength={0.16} className="w-full sm:w-auto">
                <StarBorder
                  as={Link}
                  href="/atlas"
                  data-cursor="ATLAS"
                  onClick={() => proceduralAudio.tick()}
                  color="#39D0BD"
                  trailColor="#65CFE5"
                  duration={4.2}
                  radius={999}
                  backgroundColor="rgba(12, 21, 36, 0.88)"
                  borderColor="rgba(145, 161, 181, 0.2)"
                  className="w-full sm:w-auto justify-center !px-4 sm:!px-6 !py-3 min-h-[44px] font-mono text-[11px] sm:text-xs uppercase tracking-wider text-[#F1F5F9] backdrop-blur-md hover:!bg-[#132238] transition-colors whitespace-nowrap"
                >
                  <span>Atlas</span>
                  <span className="hidden sm:inline">&nbsp;Map</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#39D0BD]" />
                </StarBorder>
              </Magnetic>

              <Magnetic strength={0.12} className="w-full sm:w-auto">
                <Link
                  href="/contact"
                  data-cursor="CONNECT"
                  onClick={() => proceduralAudio.tick()}
                  className="w-full sm:w-auto justify-center inline-flex items-center gap-1.5 px-4 min-h-[44px] rounded-full border border-[#91A1B5]/20 hover:border-[#65CFE5]/50 text-[#91A1B5] hover:text-[#F1F5F9] font-mono text-[11px] sm:text-xs uppercase tracking-wider transition-colors whitespace-nowrap active:scale-[0.98]"
                >
                  <span>Say Hello</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </Magnetic>
            </div>
          </motion.div>

          {/* Quiet Inline Email + Live Offline Kill-Switch */}
          <div className="mt-3.5 sm:mt-5 flex flex-wrap items-center gap-x-3.5 gap-y-2 text-[11px] font-mono text-typography-faint">
            <button
              type="button"
              data-cursor="COPY"
              onClick={copyEmail}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer"
              title="Copy direct email"
            >
              {copiedEmail ? (
                <>
                  <Check className="w-3 h-3 text-accent-android" />
                  <span className="text-accent-android">Copied to clipboard</span>
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3" />
                  <span>vaidik.gandhi1@gmail.com</span>
                </>
              )}
            </button>

            <span className="hidden md:inline text-white/15">·</span>

            <button
              type="button"
              data-cursor={isDisconnected ? "RESTORE" : "PULL PLUG"}
              onClick={() => {
                const next = !isPlugPulled;
                togglePlug();
                if (next) {
                  toast.success(
                    "Sovereign Offline Mode Active",
                    "Cloud severed. All local shaders & engines stay live."
                  );
                } else {
                  toast.success("Cloud Link Restored", "Ambient spectrum reset to teal.");
                }
              }}
              className={`hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border transition-all cursor-pointer ${
                isDisconnected
                  ? "bg-[#F0A35D]/15 border-[#F0A35D]/60 text-[#F0A35D]"
                  : "bg-[#0C1524]/80 border-[rgba(145,161,181,0.18)] text-[#91A1B5] hover:border-[#F0A35D]/50 hover:text-[#F0A35D]"
              }`}
            >
              <Power className="w-3 h-3" />
              <span>{isDisconnected ? "Offline Mode · Restore" : "Pull the Plug"}</span>
            </button>
          </div>
        </motion.div>

        {/* Tablet Dedicated Framed Portrait Split (768px - 1023px) */}
        <div className="hero-landscape-stage hidden md:flex lg:hidden md:col-span-5 justify-end">
          <div className="hero-landscape-portrait relative w-[275px] h-[335px] rounded-2xl border border-[rgba(145,161,181,0.18)] bg-[#0C1524] overflow-hidden shadow-[0_24px_60px_-24px_rgba(0,0,0,0.9)] tech-frame specular-edge">
            <Image
              src="/assets/vaidik_hero_portrait.jpg"
              alt="Vaidik Gandhi studio portrait"
              fill
              sizes="275px"
              className="object-cover object-top"
              priority
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[48%] z-10 bg-gradient-to-t from-[#070C15] via-[#070C15]/70 to-transparent"
            />
            <div className="absolute bottom-3 inset-x-3 z-20">
              <div className="p-3 rounded-xl obsidian-glass-strong">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-heading font-bold text-xs text-[#F1F5F9]">Vaidik Gandhi</span>
                  <span className="px-1.5 py-0.5 rounded-full bg-[#39D0BD]/15 border border-[#39D0BD]/35 text-[9px] font-mono text-[#39D0BD]">
                    IST
                  </span>
                </div>
                <div className="mt-1.5 flex flex-wrap gap-1 text-[9px] font-mono text-[#CBD5E1]">
                  {IDENTITY_TRAITS.slice(0, 3).map((trait) => (
                    <span key={trait} className="px-1.5 py-0.5 rounded bg-[#132238]/80 border border-[rgba(145,161,181,0.16)]">
                      {trait}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right 5 Cols: Desktop Framed Studio Portrait Monolith + Orbital Radar Telemetry */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : { duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }
          }
          style={
            !shouldReduceMotion && isDesktop
              ? { y: portraitParallaxY, scale: portraitParallaxScale }
              : undefined
          }
          className="hidden lg:flex lg:col-span-5 justify-end relative will-change-transform"
        >
          <HeroOmniStage
            traits={IDENTITY_TRAITS}
            onOpenPalette={() => setPaletteOpen(true)}
          />
        </motion.div>
      </motion.div>

      {/* Compact Shipped Apps Quick-Jump Bar (Liquid-Glass Micro Cards with Spec Pills) */}
      <div className="relative z-10 pt-4 mt-3 md:mt-0 lg:pl-52 pointer-events-auto flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-t border-[rgba(145,161,181,0.12)]">
        <span className="text-[10px] font-mono uppercase tracking-widest text-[#708198] inline-flex items-center gap-2">
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              isDisconnected ? "bg-[#F0A35D]" : "bg-[#39D0BD]"
            }`}
          />
          <span>Shipped on Google Play</span>
        </span>
        <div className="grid grid-cols-3 sm:flex sm:flex-wrap items-center gap-2">
          {HERO_FLAGSHIPS.map((app) => (
            <Link
              key={app.id}
              href={app.href}
              data-cursor="OPEN"
              onClick={() => proceduralAudio.tick()}
              className="group inline-flex items-center justify-center sm:justify-start gap-1.5 sm:gap-2 px-2.5 sm:px-3 min-h-[40px] sm:min-h-0 sm:py-1.5 rounded-full obsidian-glass border border-[rgba(145,161,181,0.18)] hover:border-[#39D0BD]/55 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.97]"
            >
              <span className="relative w-4 h-4 rounded overflow-hidden flex-shrink-0">
                <Image
                  src={app.icon}
                  alt={`${app.name} icon`}
                  fill
                  sizes="16px"
                  className="object-cover"
                />
              </span>
              <span className="text-[10px] sm:text-[11px] font-mono font-semibold text-[#F1F5F9] truncate">
                {app.name.split(" ")[0]}
              </span>
              <span
                className="hidden md:inline-block px-1.5 py-0.5 rounded bg-[#070C15]/80 text-[9px] font-mono leading-none"
                style={{ color: app.accent }}
              >
                {HERO_FLAGSHIPS_META[app.id]}
              </span>
              <span
                className="hidden sm:inline-block w-1.5 h-1.5 rounded-full"
                style={{ backgroundColor: app.accent }}
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
