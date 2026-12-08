"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Check, Copy } from "lucide-react";
import { useWorldStore } from "@/store/useWorldStore";
import { proceduralAudio } from "@/lib/proceduralAudio";
import { Magnetic } from "@/components/ui/Magnetic";
import TiltedCard from "@/components/reactbits/TiltedCard";
import StarBorder from "@/components/reactbits/StarBorder";

const DynamicHero3DField = dynamic(
  () => import("@/components/canvas/Hero3DField").then((m) => m.Hero3DField),
  { ssr: false }
);

const IDENTITY_TRAITS = ["Curious", "First Principles", "Patient", "Independent"];

export const HeroSection: React.FC = () => {
  const { displayMode, scrollProgress, theme } = useWorldStore();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const check = () => setIsDesktop(window.innerWidth >= 1024);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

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

  const easeOut = [0.16, 1, 0.3, 1] as const;

  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] flex flex-col justify-between pt-20 sm:pt-24 pb-8 px-4 sm:px-6 lg:px-8 max-w-[1280px] mx-auto w-full z-10 pointer-events-none"
    >
      {/* Coordinate Grid + Optional Lightweight 3D Instanced Field (2D/Reduced-Motion safe) */}
      <div
        aria-hidden="true"
        className="hero-coord-grid pointer-events-none absolute inset-0 z-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 right-[8%] w-[460px] h-[460px] rounded-full blur-3xl z-0"
        style={{
          background:
            theme === "dark"
              ? "radial-gradient(circle, rgba(108, 124, 255, 0.14) 0%, rgba(56, 225, 255, 0.05) 45%, transparent 72%)"
              : "radial-gradient(circle, rgba(79, 95, 232, 0.1) 0%, rgba(8, 145, 178, 0.04) 45%, transparent 72%)",
        }}
      />
      {displayMode === "experience" && isDesktop && !shouldReduceMotion && (
        <DynamicHero3DField scrollProgress={scrollProgress} />
      )}

      {/* Main 12-Column Asymmetric Hero */}
      <div className="relative z-10 my-auto py-4 sm:py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pointer-events-auto">
        {/* Mobile Compact Portrait Card (< lg) */}
        <div className="lg:hidden flex items-center gap-3.5 p-3 rounded-xl border border-[var(--border)] bg-[var(--surface-1)]/90 backdrop-blur-md">
          <div className="relative w-14 h-14 rounded-lg overflow-hidden border border-[var(--border)] bg-[var(--surface-2)] flex-shrink-0">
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
              <span className="text-[var(--text)] font-semibold truncate">Vaidik Gandhi</span>
              <span className="inline-flex items-center gap-1.5 text-[var(--accent-cyan)] flex-shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-cyan)]" />
                <span>Open to Work</span>
              </span>
            </div>
            <div className="mt-1.5 flex flex-wrap gap-1 text-[10px] font-mono text-[var(--text-muted)]">
              {IDENTITY_TRAITS.map((trait) => (
                <span
                  key={trait}
                  className="px-1.5 py-0.5 rounded bg-[var(--surface-2)] border border-[var(--border)]"
                >
                  {trait}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Left 7 Cols: Section Label, Headline, Value Prop, 2 CTAs */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.45, ease: easeOut }}
          className="lg:col-span-7 flex flex-col"
        >
          <div className="mb-5 inline-flex items-center gap-2.5 w-fit px-3.5 py-1.5 rounded-full bg-[var(--surface-1)] border border-[var(--border)] text-[11px] font-mono uppercase tracking-[0.16em] text-[var(--text-muted)]">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-cyan)] shadow-[0_0_8px_var(--accent-cyan)]" />
            <span>01 // Vaidik Gandhi · Bhopal, IN</span>
          </div>

          <h1
            aria-label="Quietly focused. Restlessly curious."
            className="swiss-display font-heading font-bold text-[var(--text)]"
          >
            <span className="block">Quietly focused.</span>
            <span className="font-editorial-serif text-[var(--accent)] tracking-[-0.015em] text-[1.03em] block mt-1.5">
              Restlessly curious.
            </span>
          </h1>

          <p className="mt-5 text-base sm:text-lg text-[var(--text-muted)] font-sans leading-relaxed max-w-[34rem]">
            I build native, offline-first Android apps that run businesses.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Magnetic strength={0.16}>
              <button
                type="button"
                onClick={() => {
                  proceduralAudio.tick();
                  document.getElementById("selected-works")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[#EDEEF2] font-mono font-semibold text-xs uppercase tracking-wider shadow-[0_12px_32px_-10px_rgba(108,124,255,0.55)] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
              >
                <span>View Work</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </button>
            </Magnetic>

            <Magnetic strength={0.16}>
              <StarBorder
                as={Link}
                href="/contact"
                onClick={() => proceduralAudio.tick()}
                color="#6C7CFF"
                trailColor="#38E1FF"
                duration={4.2}
                radius={999}
                backgroundColor="var(--surface-1)"
                borderColor="var(--border)"
                className="!px-6 !py-3.5 font-mono text-xs uppercase tracking-wider !text-[var(--text)] hover:!bg-[var(--surface-2)] transition-colors"
              >
                <span>Say Hello</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[var(--accent-cyan)]" />
              </StarBorder>
            </Magnetic>
          </div>

          <div className="mt-6 flex items-center gap-3 text-xs font-mono text-[var(--text-faint)]">
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-1.5 hover:text-[var(--text)] transition-colors cursor-pointer"
              title="Copy direct email"
            >
              {copiedEmail ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[var(--accent-cyan)]" />
                  <span className="text-[var(--accent-cyan)]">Copied vaidik.gandhi1@gmail.com</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>vaidik.gandhi1@gmail.com</span>
                </>
              )}
            </button>
          </div>
        </motion.div>

        {/* Right 5 Cols: Interactive 3D Framed Portrait */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            shouldReduceMotion ? { duration: 0 } : { duration: 0.5, delay: 0.08, ease: easeOut }
          }
          className="hidden lg:flex lg:col-span-5 justify-end"
        >
          <TiltedCard
            containerHeight={440}
            containerWidth={380}
            imageHeight={440}
            imageWidth={380}
            rotateAmplitude={6}
            scaleOnHover={1.015}
            glare={0.12}
            showTooltip={false}
            radius={18}
            className="w-[380px] h-[440px] rounded-2xl border border-[var(--border)] bg-[var(--surface-1)] overflow-hidden shadow-[0_28px_80px_-28px_rgba(7,8,12,0.85)]"
          >
            <div className="relative w-[380px] h-[440px] bg-[var(--surface-2)]">
              <Image
                src="/assets/vaidik_hero_portrait.jpg"
                alt="Vaidik Gandhi studio portrait"
                fill
                sizes="380px"
                className="object-cover object-top"
                priority
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[46%] z-10 bg-gradient-to-t from-[#07080C] via-[#07080C]/65 to-transparent"
              />

              {/* Single Clear Status Strip */}
              <div className="absolute bottom-3.5 inset-x-3.5 z-20">
                <div className="p-3.5 rounded-xl bg-[#0D0F16]/85 backdrop-blur-xl border border-white/[0.1]">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <div className="font-heading font-bold text-sm text-[#EDEEF2] leading-tight">
                        Vaidik Gandhi
                      </div>
                      <div className="text-[10px] font-mono text-[#9AA0B4] mt-0.5">
                        Systems &amp; Android Engineer
                      </div>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#38E1FF]/10 border border-[#38E1FF]/35 text-[9px] font-mono text-[#38E1FF] uppercase tracking-wider inline-flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#38E1FF]" />
                      <span>Open to Work</span>
                    </span>
                  </div>

                  <div className="mt-2.5 pt-2.5 border-t border-white/[0.08] flex flex-wrap gap-1.5 text-[10px] font-mono text-[#9AA0B4]">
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
    </section>
  );
};
