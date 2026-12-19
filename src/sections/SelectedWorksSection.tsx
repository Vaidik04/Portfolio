"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Play, ZoomIn } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { proceduralAudio } from "@/lib/proceduralAudio";
import { MediaLightbox, type LightboxSlide } from "@/components/ui/MediaLightbox";
import SpotlightCard from "@/components/reactbits/SpotlightCard";

interface FlagshipCard {
  id: string;
  num: string;
  name: string;
  domain: string;
  tagline: string;
  accent: string;
  spotlight: string;
  icon: string;
  screen: string;
  screenLabel: string;
  playUrl: string;
}

const FLAGSHIPS: FlagshipCard[] = [
  {
    id: "girvi",
    num: "01",
    name: "Girvi (गिरवी)",
    domain: "Amber · FinTech Ledger",
    tagline: "Offline pawn & loan ledger with deterministic 64-bit paise math.",
    accent: "#F0A35D",
    spotlight: "rgba(240, 163, 93, 0.18)",
    icon: "/assets/apps/girvi/logo.png",
    screen: "/assets/apps/girvi/01_dashboard.png",
    screenLabel: "Business Dashboard",
    playUrl: "https://play.google.com/store/apps/details?id=com.girvi.app",
  },
  {
    id: "jewelbill",
    num: "02",
    name: "JewelBill",
    domain: "Gold · Jewellery POS",
    tagline: "Jewellery billing, split GST invoices, and 240ms thermal receipts.",
    accent: "#D6B56E",
    spotlight: "rgba(214, 181, 110, 0.18)",
    icon: "/assets/apps/jewelbill/logo.png",
    screen: "/assets/apps/jewelbill/04_view_invoice.png",
    screenLabel: "PDF Tax Invoice",
    playUrl: "https://play.google.com/store/apps/details?id=com.jewellery.invoice",
  },
  {
    id: "advokosh",
    num: "03",
    name: "AdvoKosh (एडवोकोश)",
    domain: "Blue · Legal Suite",
    tagline: "Encrypted case diary, client trust ledger, and BNS converter.",
    accent: "#79A9ED",
    spotlight: "rgba(121, 169, 237, 0.18)",
    icon: "/assets/apps/advokosh/logo.png",
    screen: "/assets/apps/advokosh/08_bns_converter.png",
    screenLabel: "BNS Section Converter",
    playUrl: "https://play.google.com/store/apps/details?id=com.vakalat.app",
  },
];

export const SelectedWorksSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const lightboxSlides: LightboxSlide[] = FLAGSHIPS.map((app) => ({
    src: app.screen,
    alt: `${app.name} — ${app.screenLabel}`,
    caption: `${app.name} / ${app.screenLabel}`,
  }));

  return (
    <section
      id="selected-works"
      className="relative py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-[1280px] 2xl:max-w-[1440px] mx-auto w-full z-10 pointer-events-auto border-t border-[#E2E8F0]/[0.1]"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#E2E8F0]/[0.1]">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-widest text-[#39D0BD] mb-2">
            03 // Published Products
          </div>
          <h2 className="swiss-heading font-heading font-bold text-[#F1F5F9]">
            Three launched Android apps.
          </h2>
        </div>

        <Link
          href="/projects"
          onClick={() => proceduralAudio.tick()}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#39D0BD] hover:bg-[#57E0CF] text-[#070C15] font-mono font-bold text-xs uppercase tracking-wider self-start sm:self-auto transition-colors"
        >
          <span>All {PROJECTS.length} Builds</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* 1-Col Stack on Mobile (Zero Horizontal Scroll Trap), 3-Col Grid on Tablet/Desktop */}
      <div className="mt-6 md:mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
        {FLAGSHIPS.map((app, idx) => (
          <motion.div
            key={app.id}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={shouldReduceMotion ? undefined : { y: -4 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { duration: 0.38, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }
            }
            className="w-full"
          >
            <SpotlightCard
              spotlightColor={app.spotlight}
              intensity={0.16}
              borderGlow={0.35}
              className="group relative h-full !rounded-2xl !bg-[#0C1524] border border-[rgba(145,161,181,0.16)] hover:border-[#39D0BD]/45 !p-4 sm:!p-5 flex flex-col justify-between gap-4 overflow-hidden transition-colors duration-300"
            >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] opacity-80"
              style={{
                background: `linear-gradient(90deg, transparent, ${app.accent}, transparent)`,
              }}
            />

            <div>
              <div className="flex items-center gap-3">
                <div className="relative w-10 h-10 rounded-xl overflow-hidden border border-white/15 bg-[#070C15] flex-shrink-0">
                  <Image
                    src={app.icon}
                    alt={`${app.name} icon`}
                    fill
                    sizes="40px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <div
                    className="text-[10px] font-mono uppercase tracking-wider truncate"
                    style={{ color: app.accent }}
                  >
                    {app.num} // {app.domain}
                  </div>
                  <h3 className="text-lg font-heading font-bold text-[#F1F5F9] truncate">
                    {app.name}
                  </h3>
                </div>
              </div>

              <p className="mt-3 text-xs sm:text-sm text-[#91A1B5] font-sans leading-relaxed line-clamp-2">
                {app.tagline}
              </p>
            </div>

            {/* Framed Portrait Phone Showcase (Never Crops Into Status Bar) */}
            <button
              type="button"
              onClick={() => {
                proceduralAudio.tick();
                setLightboxIdx(idx);
              }}
              className="group/shot relative w-full rounded-xl border border-[rgba(145,161,181,0.16)] bg-[#070C15] overflow-hidden text-left cursor-pointer"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-30"
                style={{
                  background: `radial-gradient(circle at 50% 35%, ${app.spotlight}, transparent 70%)`,
                }}
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-2.5 left-2.5 w-2.5 h-2.5 border-t border-l opacity-60 group-hover/shot:opacity-100 transition-opacity"
                style={{ borderColor: app.accent }}
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-2.5 right-2.5 w-2.5 h-2.5 border-t border-r opacity-60 group-hover/shot:opacity-100 transition-opacity"
                style={{ borderColor: app.accent }}
              />
              <div className="relative pt-4 pb-2 px-4 flex justify-center">
                <div className="relative w-[142px] sm:w-[152px] aspect-[9/17] rounded-2xl overflow-hidden border border-white/15 bg-[#0C1524] shadow-[0_14px_34px_rgba(0,0,0,0.65)] transition-transform duration-300 group-hover/shot:scale-[1.03] group-hover/shot:-translate-y-0.5">
                  <Image
                    src={app.screen}
                    alt={`${app.name} ${app.screenLabel}`}
                    fill
                    sizes="160px"
                    className="object-cover object-top"
                  />
                </div>
              </div>
              <div className="relative px-3.5 py-2.5 bg-[#0C1524]/95 border-t border-[rgba(145,161,181,0.12)] flex items-center justify-between text-[10px] font-mono text-[#F1F5F9]">
                <span>{app.screenLabel}</span>
                <ZoomIn className="w-3.5 h-3.5 text-[#39D0BD]" />
              </div>
            </button>

            <div className="flex items-center justify-between pt-1 text-xs font-mono">
              <Link
                href={`/projects/${app.id}`}
                onClick={() => proceduralAudio.tick()}
                className="inline-flex items-center gap-1.5 font-semibold hover:underline"
                style={{ color: app.accent }}
              >
                <span>Case Study</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>

              <a
                href={app.playUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
              >
                <Play className="w-3 h-3 fill-current" />
                <span>Play Store</span>
              </a>
            </div>
          </SpotlightCard>
          </motion.div>
        ))}
      </div>

      {/* Featured Systems & AI Monorepo Strip: Projectra */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="mt-5"
      >
        <SpotlightCard
          spotlightColor="rgba(57, 208, 189, 0.16)"
          intensity={0.16}
          borderGlow={0.35}
          className="group relative !rounded-2xl !bg-[#0C1524] border border-[rgba(145,161,181,0.16)] hover:border-[#39D0BD]/45 !p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 overflow-hidden transition-colors"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] opacity-75"
            style={{
              background: "linear-gradient(90deg, transparent, #38BDF8, #3B82F6, transparent)",
            }}
          />
          <div className="flex items-start sm:items-center gap-3.5 min-w-0">
            <div className="relative w-10 h-10 rounded-xl overflow-hidden border border-[#38BDF8]/30 bg-[#06080D] flex-shrink-0 p-1.5">
              <Image
                src="/assets/vaidiktech_symbol.svg"
                alt="Projectra icon"
                fill
                sizes="40px"
                className="object-contain p-1.5"
              />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono uppercase tracking-wider text-[#38BDF8]">
                <span>04 // Systems &amp; Applied AI</span>
                <span className="text-[#64748B]">·</span>
                <span className="text-[#94A3B8]">Next.js · FastAPI · pgvector · VS Code Ext</span>
              </div>
              <h3 className="text-base sm:text-lg font-heading font-bold text-[#F8FAFC] mt-0.5">
                Projectra · Personal Developer Operating System
              </h3>
              <p className="text-xs sm:text-sm text-[#94A3B8] font-sans mt-0.5 line-clamp-1">
                Reconstructs multi-repo engineering state in seconds via a 4-layer memory graph, GitHub webhooks, and citation-checked AI.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-mono flex-shrink-0">
            <Link
              href="/projects/projectra"
              onClick={() => proceduralAudio.tick()}
              className="inline-flex items-center gap-1.5 font-semibold text-[#38BDF8] hover:underline"
            >
              <span>Case Study</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
            <a
              href="https://github.com/Vaidik04/Projectra"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#111827] hover:bg-[#1A2336] border border-[#E2E8F0]/15 text-[#F8FAFC] transition-colors"
            >
              <span>GitHub</span>
              <ArrowUpRight className="w-3 h-3 text-[#38BDF8]" />
            </a>
          </div>
        </SpotlightCard>
      </motion.div>

      <MediaLightbox
        slides={lightboxSlides}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onIndexChange={setLightboxIdx}
      />
    </section>
  );
};
