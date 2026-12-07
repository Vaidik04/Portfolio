"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Check, Command, Copy } from "lucide-react";
import { useWorldStore } from "@/store/useWorldStore";
import { proceduralAudio } from "@/lib/proceduralAudio";
import { Magnetic } from "@/components/ui/Magnetic";
import TiltedCard from "@/components/reactbits/TiltedCard";

const IDENTITY_TRAITS = ["Curious", "First Principles", "Patient", "Independent"];

export const HeroSection: React.FC = () => {
  const { isPlugPulled, isOffline, setPaletteOpen } = useWorldStore();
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
      className="relative min-h-[100dvh] flex flex-col justify-between pt-16 sm:pt-24 pb-5 lg:pb-7 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full z-10 pointer-events-none"
    >
      {/* Subtle 48px Architectural Coordinate Backdrop + Charcoal Falloff */}
      <div
        aria-hidden="true"
        className="hero-coord-grid pointer-events-none absolute inset-0 z-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 right-[4%] w-[460px] h-[460px] rounded-full bg-[radial-gradient(circle,rgba(61,220,132,0.06)_0%,rgba(255,255,255,0.025)_42%,transparent_72%)] blur-2xl z-0 hidden lg:block"
      />

      {/* Main 7 + 5 Asymmetric Editorial & Portrait Monolith */}
      <div className="relative z-10 my-auto py-2 sm:py-6 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-12 items-center pointer-events-auto">
        {/* Mobile Compact Portrait Banner (< lg) */}
        <div className="lg:hidden flex items-center gap-3.5 p-3 rounded-xl border border-white/[0.1] bg-[#090B10]/90">
          <div className="relative w-16 h-16 rounded-lg overflow-hidden border border-white/[0.12] bg-[#14171F] flex-shrink-0">
            <Image
              src="/assets/vaidik_hero_portrait.jpg"
              alt="Vaidik Gandhi"
              fill
              sizes="64px"
              className="object-cover object-top"
              priority
            />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2 text-[10px] font-mono text-typography-faint">
              <span className="text-white font-semibold truncate">Vaidik Gandhi</span>
              <span className="text-accent-android flex-shrink-0">Bhopal, IN</span>
            </div>
            <div className="mt-1.5 flex flex-wrap gap-1 text-[10px] font-mono text-slate-300">
              {IDENTITY_TRAITS.map((trait) => (
                <span
                  key={trait}
                  className="px-1.5 py-0.5 rounded bg-white/[0.04] border border-white/[0.08]"
                >
                  {trait}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Left 7 Cols: Identity Eyebrow, Personal H1, Human Lede, Story & Contact Actions */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={entryTransition}
          className="lg:col-span-7 flex flex-col"
        >
          <div className="mb-5 flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.15em] text-typography-muted">
            <span
              className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                isDisconnected ? "bg-accent-android animate-ping" : "bg-accent-android"
              }`}
            />
            <span className="text-white/90 font-medium">
              Vaidik Gandhi · Thinker &amp; Builder · Bhopal, India
            </span>
          </div>

          <h1 className="swiss-display font-heading font-bold text-white">
            <span className="block">Quietly focused.</span>
            <span className="font-editorial-serif text-slate-300 tracking-[-0.015em] text-[1.04em] block mt-2">
              Restlessly curious.
            </span>
          </h1>

          <p className="mt-6 text-sm sm:text-base text-slate-300/90 font-sans leading-relaxed max-w-[33rem]">
            I&apos;m <strong className="text-white font-semibold">Vaidik</strong>. I slow
            down when things get noisy, like taking unfamiliar problems apart until
            every layer makes sense, and learn best by building things that genuinely
            help the people around me.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Magnetic strength={0.16}>
              <button
                type="button"
                onClick={() => {
                  proceduralAudio.tick();
                  document.getElementById("about-me")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#F4F4F5] hover:bg-white text-[#050608] font-mono font-bold text-xs uppercase tracking-wider border border-white/80 transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Who I Am</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </button>
            </Magnetic>

            <Magnetic strength={0.16}>
              <Link
                href="/contact"
                onClick={() => proceduralAudio.tick()}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#090B10] hover:bg-[#0F121A] border border-white/[0.14] hover:border-white/30 text-white font-mono text-xs uppercase tracking-wider transition-colors"
              >
                <span>Say Hello</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-accent-android" />
              </Link>
            </Magnetic>
          </div>

          {/* Quiet Inline Email & Quick Navigation Row */}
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

            <span className="text-white/15">·</span>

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
              <span>Search &amp; Index</span>
            </button>
          </div>
        </motion.div>

        {/* Right 5 Cols: Desktop Framed Studio Portrait Monolith */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : { duration: 0.52, delay: 0.08, ease: [0.16, 1, 0.3, 1] }
          }
          className="hidden lg:flex lg:col-span-5 justify-end"
        >
          <TiltedCard
            containerHeight={450}
            containerWidth={390}
            imageHeight={450}
            imageWidth={390}
            rotateAmplitude={3.5}
            scaleOnHover={1.01}
            glare={0.08}
            showTooltip={false}
            radius={16}
            className="w-[390px] h-[450px] rounded-2xl border border-white/[0.12] bg-[#090B10] overflow-hidden shadow-[0_28px_80px_-28px_rgba(0,0,0,0.95)]"
          >
            <div className="relative w-[390px] h-[450px] bg-[#181A20]">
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
                    <span className="px-2 py-0.5 rounded-full bg-accent-android/15 border border-accent-android/35 text-[9px] font-mono text-accent-android uppercase tracking-wider inline-flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent-android" />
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
      </div>

      {/* Bottom Scannable Personal Principles & Story Strip */}
      <div className="relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 border-t border-white/[0.08] pt-5 pointer-events-auto">
        <button
          type="button"
          onClick={() => {
            proceduralAudio.tick();
            document.getElementById("about-me")?.scrollIntoView({ behavior: "smooth" });
          }}
          className="text-left group cursor-pointer"
        >
          <div className="text-[10px] font-mono uppercase tracking-widest text-typography-faint group-hover:text-accent-android transition-colors">
            01 // Temperament
          </div>
          <div className="text-xs sm:text-sm font-sans font-semibold text-white mt-1">
            Calm under chaos
          </div>
          <div className="text-[11px] font-sans text-typography-muted">
            Think slow, inspect every layer
          </div>
        </button>

        <Link
          href="/about"
          onClick={() => proceduralAudio.tick()}
          className="text-left group"
        >
          <div className="text-[10px] font-mono uppercase tracking-widest text-typography-faint group-hover:text-accent-android transition-colors">
            02 // Habit ↗
          </div>
          <div className="text-xs sm:text-sm font-sans font-semibold text-white mt-1">
            Learn by building
          </div>
          <div className="text-[11px] font-sans text-typography-muted">
            Action first, no shortcuts
          </div>
        </Link>

        <button
          type="button"
          onClick={() => {
            proceduralAudio.tick();
            document.getElementById("engineering-craft")?.scrollIntoView({ behavior: "smooth" });
          }}
          className="text-left group cursor-pointer"
        >
          <div className="text-[10px] font-mono uppercase tracking-widest text-typography-faint group-hover:text-accent-android transition-colors">
            03 // Roots
          </div>
          <div className="text-xs sm:text-sm font-sans font-semibold text-white mt-1">
            Bhopal, India
          </div>
          <div className="text-[11px] font-sans text-typography-muted">
            B.Tech CSE (AI &amp; ML) &apos;26
          </div>
        </button>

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
          <div className="text-xs sm:text-sm font-mono font-bold text-accent-android mt-1">
            See what curiosity built
          </div>
          <div className="text-[11px] font-sans text-typography-muted">
            39 projects &amp; experiments
          </div>
        </button>
      </div>
    </section>
  );
};
