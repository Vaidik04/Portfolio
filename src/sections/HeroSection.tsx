"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Check, Command, Copy } from "lucide-react";
import { useWorldStore } from "@/store/useWorldStore";
import { proceduralAudio } from "@/lib/proceduralAudio";
import { Magnetic } from "@/components/ui/Magnetic";
import TiltedCard from "@/components/reactbits/TiltedCard";
import BlurText from "@/components/reactbits/BlurText";
import ShinyText from "@/components/reactbits/ShinyText";
import DotGrid from "@/components/reactbits/DotGrid";
import StarBorder from "@/components/reactbits/StarBorder";
import Aurora from "@/components/reactbits/Aurora";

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
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) return;
    const id = setInterval(() => {
      setFocusIdx((prev) => (prev + 1) % FOCUS_TOPICS.length);
    }, 2400);
    return () => clearInterval(id);
  }, [shouldReduceMotion]);
  const sectionRef = useRef<HTMLElement>(null);
  const isHeroInView = useInView(sectionRef, { amount: 0.05 });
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
      ref={sectionRef}
      id="hero"
      onMouseMove={(e) => {
        if (shouldReduceMotion || !spotlightRef.current) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        spotlightRef.current.style.background = `radial-gradient(620px circle at ${x}% ${y}%, rgba(57, 208, 189, 0.08), rgba(101, 207, 229, 0.035) 40%, transparent 72%)`;
      }}
      className="relative min-h-[100dvh] flex flex-col justify-between pt-16 sm:pt-24 pb-[calc(5.25rem+env(safe-area-inset-bottom))] lg:pb-7 px-4 sm:px-6 lg:px-8 max-w-7xl 2xl:max-w-[1440px] mx-auto w-full z-10 pointer-events-auto"
    >
      {/* Volumetric WebGL Aurora + Interactive DotGrid + Coordinate Backdrop */}
      <div
        aria-hidden="true"
        className="hero-coord-grid pointer-events-none absolute inset-0 z-0"
      />
      {/* Lightweight CSS Radial Aura on Mobile, WebGL Aurora on Tablet/Desktop (paused offscreen) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 md:hidden"
        style={{
          background:
            "radial-gradient(ellipse 85% 55% at 30% 15%, rgba(57, 208, 189, 0.16), rgba(101, 207, 229, 0.05) 50%, transparent 75%)",
        }}
      />
      {!shouldReduceMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden hidden md:block"
        >
          <Aurora
            colorStops={["#39D0BD", "#65CFE5", "#132238"]}
            amplitude={0.72}
            blend={0.6}
            speed={0.35}
            height={0.5}
            glow={0.82}
            layers={1}
            opacity={0.28}
            dpr={1}
            intro={false}
            mouseInteraction={false}
            paused={!isHeroInView}
          />
        </div>
      )}
      {!shouldReduceMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 opacity-80 hidden md:block"
        >
          <DotGrid
            dotSize={2.5}
            gap={34}
            baseColor="#132238"
            activeColor="#39D0BD"
            proximity={135}
            shockRadius={220}
            shockStrength={3}
            glow={0.55}
            fade={0.35}
            opacity={0.62}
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
          style={{
            background: "radial-gradient(620px circle at 50% 35%, rgba(57, 208, 189, 0.08), rgba(101, 207, 229, 0.035) 40%, transparent 72%)",
          }}
        />
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 right-[4%] w-[460px] h-[460px] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.065)_0%,rgba(59,130,246,0.025)_42%,transparent_72%)] blur-2xl z-0 hidden lg:block"
      />

      {/* Responsive Asymmetric Monolith: 1-Col Mobile, 7+5 Split Tablet/Desktop/Ultrawide */}
      <motion.div
        className="relative z-10 my-auto py-2 sm:py-6 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8 lg:gap-12 items-center pointer-events-auto"
      >
        {/* Mobile Compact Portrait Card (< md / < 768px) */}
        <div className="md:hidden relative flex items-center gap-3.5 p-3 rounded-2xl border border-[#E2E8F0]/[0.12] bg-[#0B101B]/85 backdrop-blur-md overflow-hidden">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#38BDF8]/60 to-transparent"
          />
          <div className="relative w-14 h-14 rounded-xl overflow-hidden border border-[#38BDF8]/25 bg-[#111827] flex-shrink-0">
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
              <span className="text-[#F8FAFC] font-semibold truncate">Vaidik Gandhi</span>
              <span className="text-[#38BDF8] flex-shrink-0 text-[10px]">Bhopal, IN</span>
            </div>
            <div className="mt-1.5 flex flex-wrap gap-1 text-[9px] font-mono text-[#94A3B8]">
              {IDENTITY_TRAITS.slice(0, 3).map((trait) => (
                <span
                  key={trait}
                  className="px-1.5 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.08]"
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
          className="md:col-span-7 flex flex-col"
        >
          <div className="mb-5 inline-flex flex-wrap items-center gap-2 w-fit max-w-full px-3 sm:px-3.5 py-1.5 rounded-2xl sm:rounded-full bg-white/[0.03] border border-white/[0.09] backdrop-blur-md text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.12em] sm:tracking-[0.15em] text-typography-muted">
            <span
              className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                isDisconnected ? "bg-accent-android animate-ping" : "bg-[#38BDF8] shadow-[0_0_8px_#38BDF8]"
              }`}
            />
            <ShinyText
              text="Vaidik Gandhi · Bhopal, IN"
              color="#94A3B8"
              shineColor="#38BDF8"
              speed={3.2}
              className="font-medium"
            />
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#3B82F6]/12 border border-[#38BDF8]/35 text-[#38BDF8] text-[10px] font-mono tracking-wider min-w-[96px] justify-center overflow-hidden">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={FOCUS_TOPICS[focusIdx]}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 6, filter: "blur(4px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6, filter: "blur(4px)" }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="inline-block whitespace-nowrap"
                >
                  {FOCUS_TOPICS[focusIdx]}
                </motion.span>
              </AnimatePresence>
            </span>
          </div>

          <h1 className="swiss-display font-heading font-bold text-white">
            <BlurText
              text="Quietly focused."
              trigger="load"
              delay={60}
              animateBy="words"
              direction="bottom"
              blur={8}
              distance={22}
              className="block"
            />
            <BlurText
              text="Restlessly curious."
              trigger="load"
              delay={75}
              animateBy="words"
              direction="bottom"
              blur={8}
              distance={22}
              className="font-editorial-serif text-slate-300 tracking-[-0.015em] text-[1.04em] mt-2"
            />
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
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <Magnetic strength={0.16}>
              <button
                type="button"
                onClick={() => {
                  proceduralAudio.tick();
                  document.getElementById("about-me")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="btn-chrome-sweep inline-flex items-center gap-2 sm:gap-2.5 px-5 sm:px-6 py-3 sm:py-3.5 rounded-full bg-gradient-to-r from-[#F8FAFC] via-[#F1F5F9] to-[#DBEAFE] text-[#06080D] font-mono font-bold text-xs uppercase tracking-wider shadow-[0_0_32px_-8px_rgba(56,189,248,0.55)] transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6]" />
                <span>Who I Am</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </button>
            </Magnetic>

            <Magnetic strength={0.16}>
              <StarBorder
                as={Link}
                href="/atlas"
                onClick={() => proceduralAudio.tick()}
                color="#39D0BD"
                trailColor="#65CFE5"
                duration={4.2}
                radius={999}
                backgroundColor="rgba(12, 21, 36, 0.88)"
                borderColor="rgba(145, 161, 181, 0.2)"
                className="!px-5 sm:!px-6 !py-3 sm:!py-3.5 font-mono text-xs uppercase tracking-wider text-[#F1F5F9] backdrop-blur-md hover:!bg-[#132238] transition-colors"
              >
                <span>Engineering Atlas</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#39D0BD]" />
              </StarBorder>
            </Magnetic>

            <Magnetic strength={0.12}>
              <Link
                href="/contact"
                onClick={() => proceduralAudio.tick()}
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-full border border-[#91A1B5]/20 hover:border-[#65CFE5]/50 text-[#91A1B5] hover:text-[#F1F5F9] font-mono text-xs uppercase tracking-wider transition-colors"
              >
                <span>Say Hello</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </Magnetic>
          </motion.div>

          {/* Quiet Inline Email */}
          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] font-mono text-typography-faint">
            <button
              type="button"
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
          <div className="relative w-[275px] h-[335px] rounded-2xl border border-[#E2E8F0]/15 bg-[#0B101B] overflow-hidden shadow-[0_24px_60px_-24px_rgba(0,0,0,0.9)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[1px] z-30 bg-gradient-to-r from-transparent via-[#38BDF8]/70 to-transparent"
            />
            <span aria-hidden="true" className="pointer-events-none absolute top-2.5 left-2.5 w-2.5 h-2.5 border-t border-l border-[#38BDF8]/70 z-30 rounded-tl-sm" />
            <span aria-hidden="true" className="pointer-events-none absolute top-2.5 right-2.5 w-2.5 h-2.5 border-t border-r border-[#3B82F6]/70 z-30 rounded-tr-sm" />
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
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[48%] z-10 bg-gradient-to-t from-[#06080D] via-[#06080D]/70 to-transparent"
            />
            <div className="absolute bottom-3 inset-x-3 z-20">
              <div className="p-3 rounded-xl obsidian-glass-strong">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-heading font-bold text-xs text-white">Vaidik Gandhi</span>
                  <span className="px-1.5 py-0.5 rounded-full bg-[#38BDF8]/15 border border-[#38BDF8]/35 text-[9px] font-mono text-[#38BDF8]">
                    IST
                  </span>
                </div>
                <div className="mt-1.5 flex flex-wrap gap-1 text-[9px] font-mono text-slate-300">
                  {IDENTITY_TRAITS.slice(0, 3).map((trait) => (
                    <span key={trait} className="px-1.5 py-0.5 rounded bg-white/[0.05] border border-white/[0.08]">
                      {trait}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right 5 Cols: Desktop Framed Studio Portrait Monolith + Orbital Motion Graphics */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : { duration: 0.52, delay: 0.08, ease: [0.16, 1, 0.3, 1] }
          }
          className="hidden lg:flex lg:col-span-5 justify-end relative"
        >
          {/* Rotating Orbital SVG Blueprint Rings (Dual Counter-Orbit) */}
          {!shouldReduceMotion && (
            <>
              <motion.svg
                aria-hidden="true"
                viewBox="0 0 460 460"
                animate={{ rotate: 360 }}
                transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
                className="pointer-events-none absolute -top-6 -right-8 w-[450px] h-[450px] opacity-40"
              >
                <circle
                  cx="230"
                  cy="230"
                  r="214"
                  fill="none"
                  stroke="#38BDF8"
                  strokeOpacity="0.25"
                  strokeWidth="1"
                  strokeDasharray="4 10"
                />
                <circle
                  cx="230"
                  cy="230"
                  r="182"
                  fill="none"
                  stroke="#3B82F6"
                  strokeOpacity="0.3"
                  strokeWidth="1"
                  strokeDasharray="24 14 6 14"
                />
              </motion.svg>
              <motion.svg
                aria-hidden="true"
                viewBox="0 0 460 460"
                animate={{ rotate: -360 }}
                transition={{ duration: 34, repeat: Infinity, ease: "linear" }}
                className="pointer-events-none absolute -top-6 -right-8 w-[450px] h-[450px] opacity-30"
              >
                <circle
                  cx="230"
                  cy="230"
                  r="152"
                  fill="none"
                  stroke="#38BDF8"
                  strokeOpacity="0.22"
                  strokeWidth="1"
                  strokeDasharray="2 16"
                />
              </motion.svg>
            </>
          )}
          <motion.div
            aria-hidden="true"
            animate={
              shouldReduceMotion
                ? undefined
                : { opacity: [0.65, 0.95, 0.65], scale: [1, 1.04, 1] }
            }
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute -inset-4 rounded-3xl bg-[radial-gradient(circle_at_60%_35%,rgba(59,130,246,0.16),rgba(56,189,248,0.06)_45%,transparent_72%)] blur-2xl"
          />
          <TiltedCard
            containerHeight={450}
            containerWidth={390}
            imageHeight={450}
            imageWidth={390}
            rotateAmplitude={6}
            scaleOnHover={1.015}
            glare={0.14}
            showTooltip={false}
            radius={16}
            className="w-[390px] h-[450px] rounded-2xl border border-white/[0.12] bg-[#090B10] overflow-hidden shadow-[0_28px_80px_-28px_rgba(0,0,0,0.95)]"
          >
            <div className="relative w-[390px] h-[450px] bg-[#111827]">
              {/* Top Specular Edge & Futuristic Corner Reticles */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[1px] z-30 bg-gradient-to-r from-transparent via-[#38BDF8]/70 to-transparent"
              />
              <span aria-hidden="true" className="pointer-events-none absolute top-2.5 left-2.5 w-2.5 h-2.5 border-t border-l border-[#38BDF8]/70 z-30 rounded-tl-sm" />
              <span aria-hidden="true" className="pointer-events-none absolute top-2.5 right-2.5 w-2.5 h-2.5 border-t border-r border-[#3B82F6]/70 z-30 rounded-tr-sm" />
              <Image
                src="/assets/vaidik_hero_portrait.jpg"
                alt="Vaidik Gandhi studio portrait"
                fill
                sizes="390px"
                className="object-cover object-top"
                priority
              />

              {/* Seamless Bottom Charcoal-to-Obsidian Fade */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[48%] z-10 bg-gradient-to-t from-[#050608] via-[#050608]/65 to-transparent"
              />

              {/* Top Corner Micro-Badges */}
              <div className="absolute top-3.5 inset-x-3.5 z-20 flex items-center justify-between gap-2 text-[10px] font-mono">
                <span className="px-2.5 py-1 rounded-full obsidian-glass text-white/85 tracking-wider">
                  01 // BHOPAL, IN
                </span>
                <button
                  type="button"
                  onClick={() => {
                    proceduralAudio.tick();
                    setPaletteOpen(true);
                  }}
                  className="px-2.5 py-1 rounded-full obsidian-glass text-white/80 hover:text-accent-android transition-colors inline-flex items-center gap-1 cursor-pointer"
                >
                  <Command className="w-2.5 h-2.5" />
                  <span>K</span>
                </button>
              </div>

              {/* Inset Bottom Glass Identity Strip */}
              <div className="absolute bottom-3.5 inset-x-3.5 z-20">
                <div className="p-3.5 rounded-xl obsidian-glass-strong">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <div className="font-heading font-bold text-sm text-white leading-tight">
                        Vaidik Gandhi
                      </div>
                      <div className="text-[10px] font-mono text-typography-muted mt-0.5">
                        Still early · Building with intent
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-accent-android/15 border border-accent-android/35 text-[9px] font-mono text-accent-android uppercase tracking-wider inline-flex items-center gap-1.5">
                      <span className="relative flex h-1.5 w-1.5">
                        {!shouldReduceMotion && (
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-android opacity-75" />
                        )}
                        <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-accent-android" />
                      </span>
                      <span>IST</span>
                    </span>
                  </div>

                  <div className="mt-2.5 pt-2.5 border-t border-white/[0.08] flex flex-wrap gap-1.5 text-[10px] font-mono text-slate-300">
                    {IDENTITY_TRAITS.map((trait) => (
                      <span
                        key={trait}
                        className="px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.08]"
                      >
                        {trait}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </TiltedCard>
        </motion.div>
      </motion.div>

      {/* Mobile Compact Identity Card (< md) */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.4, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
        className="md:hidden relative z-10 mt-5 p-3.5 rounded-2xl bg-[#0C1524]/90 border border-[rgba(145,161,181,0.18)] backdrop-blur-md flex items-center gap-3.5"
      >
        <div className="relative w-12 h-12 rounded-xl overflow-hidden border border-[#39D0BD]/40 flex-shrink-0 bg-[#070C15]">
          <Image
            src="/assets/vaidik_hero_portrait.jpg"
            alt="Vaidik Gandhi portrait"
            fill
            sizes="48px"
            className="object-cover object-top"
            priority
          />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <span className="font-heading font-bold text-sm text-[#F1F5F9] truncate">
              Vaidik Gandhi
            </span>
            <span className="px-2 py-0.5 rounded-full bg-[#39D0BD]/15 border border-[#39D0BD]/35 text-[9px] font-mono text-[#39D0BD] inline-flex items-center gap-1 shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-[#39D0BD]" />
              <span>IST</span>
            </span>
          </div>
          <div className="mt-1 flex flex-wrap gap-1 text-[9px] font-mono text-[#91A1B5]">
            {IDENTITY_TRAITS.slice(0, 3).map((trait) => (
              <span key={trait} className="px-1.5 py-0.5 rounded bg-[#132238] border border-[rgba(145,161,181,0.14)]">
                {trait}
              </span>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Compact Shipped Apps Quick-Jump Bar (Zero-Repetition First-Screen Presence) */}
      <div className="relative z-10 pt-3 pointer-events-auto flex flex-wrap items-center justify-between gap-3 border-t border-[rgba(145,161,181,0.12)]">
        <span className="text-[10px] font-mono uppercase tracking-widest text-[#708198]">
          Shipped on Google Play
        </span>
        <div className="flex flex-wrap items-center gap-2">
          {HERO_FLAGSHIPS.map((app) => (
            <Link
              key={app.id}
              href={app.href}
              onClick={() => proceduralAudio.tick()}
              className="group inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0C1524] hover:bg-[#132238] border border-[rgba(145,161,181,0.16)] hover:border-[#39D0BD]/45 transition-colors"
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
              <span className="text-[11px] font-mono font-semibold text-[#F1F5F9]">
                {app.name}
              </span>
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ backgroundColor: app.accent }}
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
