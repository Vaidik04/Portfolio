"use client";

import React, { useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { Magnetic } from "@/components/ui/Magnetic";
import { toast } from "@/components/ds/Toast";
import { proceduralAudio } from "@/lib/proceduralAudio";
import { useWorldStore } from "@/store/useWorldStore";
import TextPressure from "@/components/reactbits/TextPressure";

const Aurora = dynamic(() => import("@/components/reactbits/Aurora"), { ssr: false });

export const ClosingStatementSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const { displayMode, isPlugPulled, isOffline } = useWorldStore();
  const [copied, setCopied] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const disconnected = isPlugPulled || isOffline;

  React.useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px) and (pointer: fine)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const handleCopy = async () => {
    proceduralAudio.tick();
    try {
      await navigator.clipboard.writeText("vaidik.gandhi1@gmail.com");
      setCopied(true);
      toast.success("Email copied", "vaidik.gandhi1@gmail.com");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="closing"
      aria-label="Contact call to action"
      className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-[1280px] 2xl:max-w-[1440px] mx-auto w-full z-10 pointer-events-auto border-t border-[rgba(145,161,181,0.12)]"
    >
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : { duration: 0.55, ease: [0.16, 1, 0.3, 1] }
        }
        className="relative rounded-3xl border border-[rgba(145,161,181,0.18)] bg-[#0C1524] overflow-hidden px-6 sm:px-10 md:px-14 py-12 sm:py-16 md:py-20 text-center tech-frame specular-edge"
      >
        {/* Live WebGL2 Aurora Horizon Shader (Desktop Only — never washes out mobile GPU cards!) */}
        {isDesktop && !shouldReduceMotion && displayMode === "experience" && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-35 mix-blend-screen"
          >
            <Aurora
              colorStops={
                disconnected
                  ? ["#F0A35D", "#D6B56E", "#F43F5E"]
                  : ["#39D0BD", "#65CFE5", "#79A9ED"]
              }
              amplitude={1.0}
              blend={0.7}
              speed={0.45}
              height={0.46}
              glow={0.8}
              brightness={0.85}
              layers={2}
              direction="bottom"
              mouseInteraction
              dpr={1.25}
            />
          </div>
        )}
        {/* Subtle Teal Horizon Radial Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: disconnected
              ? "radial-gradient(ellipse 70% 55% at 50% 108%, rgba(240, 163, 93, 0.2) 0%, rgba(214, 181, 110, 0.06) 45%, transparent 72%)"
              : "radial-gradient(ellipse 70% 55% at 50% 108%, rgba(57, 208, 189, 0.16) 0%, rgba(101, 207, 229, 0.05) 45%, transparent 72%)",
          }}
        />
        {/* Crisp Hairline Architectural Arc */}
        <svg
          aria-hidden="true"
          viewBox="0 0 800 260"
          fill="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-auto opacity-35"
        >
          <path
            d="M 40 260 A 360 200 0 0 1 760 260"
            stroke="rgba(57,208,189,0.28)"
            strokeWidth="1"
            strokeDasharray="4 8"
          />
          <path
            d="M 150 260 A 250 135 0 0 1 650 260"
            stroke="rgba(101,207,229,0.22)"
            strokeWidth="1"
          />
        </svg>

        <div className="relative z-10 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#070C15] border border-[rgba(145,161,181,0.18)] text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.16em] text-[#39D0BD] mb-6">
            <span className="relative flex h-1.5 w-1.5">
              {!shouldReduceMotion && (
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#39D0BD] opacity-75" />
              )}
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#39D0BD]" />
            </span>
            <span>07 // Available for Collaboration</span>
          </div>

          {/* Mobile Kinetic Brand Banner */}
          <div className="md:hidden mb-4 text-[11px] font-mono uppercase tracking-[0.28em] font-bold">
            <span className={disconnected ? "text-[#F0A35D]" : "text-teal-sheen"}>
              BUILD · SHIP · OFFLINE-FIRST
            </span>
          </div>

          {/* Interactive Variable-Font TextPressure Wordmark */}
          <div className="hidden md:block w-full max-w-2xl mx-auto mb-6 h-20 select-none">
            <TextPressure
              text="BUILD OFFLINE"
              flex
              alpha={false}
              stroke={false}
              width
              weight
              italic
              textColor="#F1F5F9"
              pressureColor={disconnected ? "#F0A35D" : "#39D0BD"}
              minFontSize={36}
              idle="wave"
              idleSpeed={0.8}
              clickRipple
            />
          </div>

          <h2 className="swiss-display font-heading font-bold text-[#F1F5F9]">
            <span className="block">Built to run offline.</span>
            <span className="block font-editorial-serif text-teal-sheen mt-1 tracking-[-0.015em]">
              Ready to build together.
            </span>
          </h2>

          <p className="mt-5 text-sm sm:text-base text-[#91A1B5] font-sans leading-relaxed max-w-xl mx-auto">
            Looking for an engineer who cares about deterministic math, clean Android architecture, and crisp interface craft? Let&apos;s talk systems.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Magnetic strength={0.14} className="w-full sm:w-auto">
              <Link
                href="/contact"
                data-cursor="ENQUIRE"
                onClick={() => proceduralAudio.tick()}
                className="btn-chrome-sweep w-full sm:w-auto justify-center inline-flex items-center gap-2 px-7 min-h-[48px] rounded-full bg-[#39D0BD] hover:bg-[#57E0CF] text-[#070C15] font-mono font-bold text-xs uppercase tracking-wider shadow-[0_0_32px_-8px_rgba(57,208,189,0.55)] transition-transform duration-150 hover:-translate-y-0.5 active:scale-[0.98]"
              >
                <span>Start an Enquiry</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </Magnetic>

            <button
              type="button"
              data-cursor="COPY EMAIL"
              onClick={handleCopy}
              className="w-full sm:w-auto justify-center inline-flex items-center gap-2 px-6 min-h-[48px] rounded-full bg-[#070C15] hover:bg-[#132238] border border-[rgba(145,161,181,0.22)] hover:border-[#39D0BD]/45 text-[#F1F5F9] font-mono text-xs transition-colors cursor-pointer active:scale-[0.98]"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#39D0BD]" />
                  <span className="text-[#39D0BD]">Copied to clipboard</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#91A1B5]" />
                  <span>vaidik.gandhi1@gmail.com</span>
                </>
              )}
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
