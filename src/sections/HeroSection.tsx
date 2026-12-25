"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, Check, Copy } from "lucide-react";
import { useWorldStore } from "@/store/useWorldStore";
import { proceduralAudio } from "@/lib/proceduralAudio";
import { Magnetic } from "@/components/ui/Magnetic";
import { toast } from "@/components/ds/Toast";
import DotGrid from "@/components/reactbits/DotGrid";
import StarBorder from "@/components/reactbits/StarBorder";
import { SystemsSchematic } from "@/components/graphics/SystemsSchematic";
import { TopoField } from "@/components/graphics/TopoField";
import { PortraitTelemetryFrame } from "@/components/graphics/PortraitTelemetryFrame";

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
  const { isPlugPulled, isOffline, setPaletteOpen } = useWorldStore();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const spotlightRef = useRef<HTMLDivElement>(null);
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

  return (
    <section
      ref={sectionRef}
      id="hero"
      onMouseMove={(e) => {
        if (shouldReduceMotion || !spotlightRef.current) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        spotlightRef.current.style.background = `radial-gradient(520px circle at ${x}% ${y}%, rgba(57, 208, 189, 0.05), transparent 65%)`;
      }}
      className="relative md:min-h-[100dvh] flex flex-col justify-between pt-[calc(4.75rem+env(safe-area-inset-top))] sm:pt-24 pb-6 md:pb-7 px-4 sm:px-6 lg:px-8 max-w-7xl 2xl:max-w-[1440px] mx-auto w-full z-10 pointer-events-auto"
    >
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

      {/* Responsive Asymmetric Monolith: 1-Col Mobile, 7+5 Split Tablet/Desktop/Ultrawide */}
      <motion.div
        className="relative z-10 my-auto py-2 sm:py-6 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8 lg:gap-12 items-center pointer-events-auto"
      >
        {/* Mobile Compact Portrait Card (< md / < 768px) */}
        <div className="md:hidden relative flex items-center gap-3.5 p-3.5 rounded-2xl border border-[rgba(145,161,181,0.18)] bg-[#0C1524] overflow-hidden">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#39D0BD]/70 to-transparent"
          />
          <div className="relative w-14 h-14 rounded-xl overflow-hidden border border-[#39D0BD]/35 bg-[#070C15] flex-shrink-0">
            <Image
              src="/assets/vaidik_hero_portrait.jpg"
              alt="Vaidik Gandhi"
              fill
              sizes="56px"
              className="object-cover object-top"
              priority
            />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
              <span className="text-[#F1F5F9] font-semibold truncate">Vaidik Gandhi</span>
              <span className="text-[#39D0BD] flex-shrink-0 text-[10px]">Bhopal, IN</span>
            </div>
            <div className="mt-1.5 flex flex-wrap gap-1 text-[9px] font-mono text-[#91A1B5]">
              {IDENTITY_TRAITS.slice(0, 3).map((trait) => (
                <span
                  key={trait}
                  className="px-1.5 py-0.5 rounded-md bg-[#132238] border border-[rgba(145,161,181,0.16)]"
                >
                  {trait}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Left 7 Cols: Identity Eyebrow, Personal H1, 1-Sentence Lede, CTAs */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={entryTransition}
          style={!shouldReduceMotion && isDesktop ? { y: textParallaxY } : undefined}
          className="md:col-span-7 flex flex-col will-change-transform"
        >
          <div className="mb-4 sm:mb-5 inline-flex flex-wrap items-center gap-2 w-fit max-w-full px-3 sm:px-3.5 py-1.5 rounded-2xl sm:rounded-full bg-[#0C1524] border border-[rgba(145,161,181,0.18)] text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.12em] sm:tracking-[0.15em] text-[#91A1B5]">
            <span
              className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                isDisconnected ? "bg-[#F0A35D] animate-ping" : "bg-[#39D0BD] shadow-[0_0_8px_#39D0BD]"
              }`}
            />
            <span className="font-medium text-[#91A1B5]">Vaidik Gandhi · Bhopal, IN</span>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#39D0BD]/12 border border-[#39D0BD]/35 text-[#39D0BD] text-[10px] font-mono tracking-wider overflow-hidden min-w-[152px] sm:min-w-[164px] justify-center">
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

          <h1 className="swiss-display font-heading font-bold text-[#F1F5F9]">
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
                className="block font-editorial-serif text-teal-sheen tracking-[-0.015em] text-[1.04em]"
              >
                Restlessly curious.
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.45, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 text-sm sm:text-base text-[#F3F6FA]/90 font-sans leading-relaxed max-w-[30rem]"
          >
            I&apos;m <strong className="text-white font-semibold">Vaidik Gandhi</strong>. I build
            native, offline-first Android apps that run businesses.
          </motion.p>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.45, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2.5 sm:gap-3.5"
          >
            <Magnetic strength={0.16} className="w-full sm:w-auto">
              <button
                type="button"
                data-cursor="EXPLORE"
                onClick={() => {
                  proceduralAudio.tick();
                  document.getElementById("selected-works")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="btn-chrome-sweep w-full sm:w-auto justify-center inline-flex items-center gap-2 sm:gap-2.5 px-5 sm:px-6 min-h-[46px] rounded-full bg-[#39D0BD] hover:bg-[#57E0CF] text-[#070C15] font-mono font-bold text-xs uppercase tracking-wider shadow-[0_0_28px_-8px_rgba(57,208,189,0.5)] transition-transform duration-150 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer"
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

          {/* Quiet Inline Email */}
          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] font-mono text-typography-faint">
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
          </div>
        </motion.div>

        {/* Tablet Dedicated Framed Portrait Split (768px - 1023px) */}
        <div className="hidden md:flex lg:hidden md:col-span-5 justify-end">
          <div className="relative w-[275px] h-[335px] rounded-2xl border border-[rgba(145,161,181,0.18)] bg-[#0C1524] overflow-hidden shadow-[0_24px_60px_-24px_rgba(0,0,0,0.9)] tech-frame specular-edge">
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
          <PortraitTelemetryFrame
            traits={IDENTITY_TRAITS}
            onOpenPalette={() => setPaletteOpen(true)}
          />
        </motion.div>
      </motion.div>

      {/* Compact Shipped Apps Quick-Jump Bar (Balanced 3-Col Grid on Phones, Inline on Desktop) */}
      <div className="relative z-10 pt-3.5 pointer-events-auto flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-t border-[rgba(145,161,181,0.12)]">
        <span className="text-[10px] font-mono uppercase tracking-widest text-[#708198] inline-flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#39D0BD]" />
          <span>Shipped on Google Play</span>
        </span>
        <div className="grid grid-cols-3 sm:flex sm:flex-wrap items-center gap-2">
          {HERO_FLAGSHIPS.map((app) => (
            <Link
              key={app.id}
              href={app.href}
              data-cursor="OPEN"
              onClick={() => proceduralAudio.tick()}
              className="group inline-flex items-center justify-center sm:justify-start gap-1.5 sm:gap-2 px-2.5 sm:px-3 min-h-[38px] sm:min-h-0 sm:py-1.5 rounded-full bg-[#0C1524] hover:bg-[#132238] border border-[rgba(145,161,181,0.16)] hover:border-[#39D0BD]/45 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.97]"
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
