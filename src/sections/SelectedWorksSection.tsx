"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Play, ZoomIn } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { proceduralAudio } from "@/lib/proceduralAudio";
import { MediaLightbox, type LightboxSlide } from "@/components/ui/MediaLightbox";
import SpotlightCard from "@/components/reactbits/SpotlightCard";

interface FlagshipScreen {
  src: string;
  label: string;
}

interface FlagshipCard {
  id: string;
  num: string;
  name: string;
  domain: string;
  tagline: string;
  spec: string;
  accent: string;
  spotlight: string;
  icon: string;
  screens: FlagshipScreen[];
  playUrl: string;
}

const FLAGSHIPS: FlagshipCard[] = [
  {
    id: "girvi",
    num: "01",
    name: "Girvi",
    domain: "Amber · FinTech",
    tagline: "Offline pawn & loan ledger with deterministic 64-bit paise math.",
    spec: "0 paise drift",
    accent: "#F0A35D",
    spotlight: "rgba(240, 163, 93, 0.22)",
    icon: "/assets/apps/girvi/logo.png",
    screens: [
      { src: "/assets/apps/girvi/01_dashboard.png", label: "Dashboard" },
      { src: "/assets/apps/girvi/03_calculator_compound.png", label: "Compound" },
      { src: "/assets/apps/girvi/06_reports.png", label: "Reports" },
    ],
    playUrl: "https://play.google.com/store/apps/details?id=com.girvi.app",
  },
  {
    id: "jewelbill",
    num: "02",
    name: "JewelBill",
    domain: "Gold · Jewellery",
    tagline: "Jewellery billing, split GST invoices, and 240ms thermal receipts.",
    spec: "240ms ESC/POS",
    accent: "#D6B56E",
    spotlight: "rgba(214, 181, 110, 0.22)",
    icon: "/assets/apps/jewelbill/logo.png",
    screens: [
      { src: "/assets/apps/jewelbill/04_view_invoice.png", label: "Invoice" },
      { src: "/assets/apps/jewelbill/01_dashboard.png", label: "Dashboard" },
      { src: "/assets/apps/jewelbill/08_karigar_workshop.png", label: "Karigar" },
    ],
    playUrl: "https://play.google.com/store/apps/details?id=com.jewellery.invoice",
  },
  {
    id: "advokosh",
    num: "03",
    name: "AdvoKosh",
    domain: "Blue · Legal Suite",
    tagline: "Encrypted case diary, client trust ledger, and BNS converter.",
    spec: "AES-256 Vault",
    accent: "#79A9ED",
    spotlight: "rgba(121, 169, 237, 0.22)",
    icon: "/assets/apps/advokosh/logo.png",
    screens: [
      { src: "/assets/apps/advokosh/08_bns_converter.png", label: "BNS Map" },
      { src: "/assets/apps/advokosh/06_calendar_court_board.png", label: "Court" },
      { src: "/assets/apps/advokosh/13_client_trust_ledger.png", label: "Trust" },
    ],
    playUrl: "https://play.google.com/store/apps/details?id=com.vakalat.app",
  },
];

const ProjectraGraphMini: React.FC<{ reduceMotion: boolean }> = ({ reduceMotion }) => {
  const nodes = [
    { x: 24, y: 20, label: "GIT", color: "#39D0BD" },
    { x: 86, y: 12, label: "API", color: "#65CFE5" },
    { x: 86, y: 44, label: "VEC", color: "#D6B56E" },
    { x: 148, y: 28, label: "IDE", color: "#79A9ED" },
  ];

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 176 58"
      fill="none"
      className="hidden sm:block w-[168px] h-[54px] flex-shrink-0 rounded-lg bg-[#070C15]/90 border border-[rgba(145,161,181,0.14)] p-1"
    >
      {/* Edges */}
      <path d="M 24 20 L 86 12 L 148 28" stroke="rgba(57,208,189,0.28)" strokeWidth="1.2" />
      <path d="M 24 20 L 86 44 L 148 28" stroke="rgba(101,207,229,0.26)" strokeWidth="1.2" />
      <line x1="86" y1="12" x2="86" y2="44" stroke="rgba(145,161,181,0.22)" strokeWidth="1" strokeDasharray="2 3" />

      {/* Travelling Packets */}
      {!reduceMotion && (
        <>
          <circle r="2.2" fill="#39D0BD">
            <animateMotion
              dur="2.8s"
              repeatCount="indefinite"
              path="M 24 20 L 86 12 L 148 28"
            />
          </circle>
          <circle r="2.2" fill="#D6B56E">
            <animateMotion
              dur="3.4s"
              repeatCount="indefinite"
              path="M 24 20 L 86 44 L 148 28"
            />
          </circle>
        </>
      )}

      {/* Nodes */}
      {nodes.map((node) => (
        <g key={node.label}>
          <circle
            cx={node.x}
            cy={node.y}
            r="5.5"
            fill="#0C1524"
            stroke={node.color}
            strokeWidth="1.4"
          />
          <text
            x={node.x}
            y={node.y + 13}
            textAnchor="middle"
            fill="rgba(145,161,181,0.75)"
            fontSize="6.5"
            fontFamily="var(--font-mono), monospace"
          >
            {node.label}
          </text>
        </g>
      ))}
    </svg>
  );
};

export const SelectedWorksSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [screenMap, setScreenMap] = useState<Record<string, number>>({
    girvi: 0,
    jewelbill: 0,
    advokosh: 0,
  });

  const lightboxSlides: LightboxSlide[] = FLAGSHIPS.flatMap((app) =>
    app.screens.map((sc) => ({
      src: sc.src,
      alt: `${app.name} — ${sc.label}`,
      caption: `${app.name} / ${sc.label}`,
    }))
  );

  const openScreenInLightbox = (appIdx: number, screenIdx: number) => {
    let offset = 0;
    for (let i = 0; i < appIdx; i++) offset += FLAGSHIPS[i].screens.length;
    setLightboxIdx(offset + screenIdx);
  };

  return (
    <section
      id="selected-works"
      className="relative py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-[1280px] 2xl:max-w-[1440px] mx-auto w-full z-10 pointer-events-auto border-t border-[rgba(145,161,181,0.12)]"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[rgba(145,161,181,0.12)]">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-widest text-[#39D0BD] mb-2 inline-flex items-center gap-2">
            <span className="w-4 h-[1px] bg-[#39D0BD]" />
            <span>03 // Published Products</span>
          </div>
          <h2 className="swiss-heading font-heading font-bold text-[#F1F5F9]">
            Three launched Android apps.
          </h2>
        </div>

        <Link
          href="/projects"
          data-cursor="CATALOG"
          onClick={() => proceduralAudio.tick()}
          className="btn-chrome-sweep inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#39D0BD] hover:bg-[#57E0CF] text-[#070C15] font-mono font-bold text-xs uppercase tracking-wider self-start sm:self-auto transition-all hover:-translate-y-0.5 shadow-[0_0_24px_-8px_rgba(57,208,189,0.5)]"
        >
          <span>All {PROJECTS.length} Builds</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* 1-Col Stack on Mobile (Zero Horizontal Scroll Trap), 3-Col Grid on Tablet/Desktop */}
      <div className="mt-6 md:mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
        {FLAGSHIPS.map((app, idx) => {
          const activeScreenIdx = screenMap[app.id] ?? 0;
          const activeScreen = app.screens[activeScreenIdx] || app.screens[0];
          return (
          <motion.div
            key={app.id}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={shouldReduceMotion ? undefined : { y: -6 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { duration: 0.44, delay: idx * 0.09, ease: [0.16, 1, 0.3, 1] }
            }
            className="w-full"
          >
            <SpotlightCard
              spotlightColor={app.spotlight}
              intensity={0.2}
              borderGlow={0.42}
              className="group relative h-full !rounded-2xl !bg-[#0C1524] border border-[rgba(145,161,181,0.16)] !p-4 sm:!p-5 flex flex-col justify-between gap-4 overflow-hidden card-telemetry-glow"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] opacity-85"
                style={{
                  background: `linear-gradient(90deg, transparent, ${app.accent}, transparent)`,
                }}
              />

              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className="relative w-10 h-10 rounded-xl overflow-hidden border bg-[#070C15] flex-shrink-0 transition-transform duration-300 group-hover:scale-105"
                      style={{ borderColor: `${app.accent}45` }}
                    >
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
                </div>

                <p className="mt-3 text-xs sm:text-sm text-[#91A1B5] font-sans leading-relaxed line-clamp-2">
                  {app.tagline}
                </p>

                <div className="mt-2.5 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#070C15] border border-[rgba(145,161,181,0.14)] text-[10px] font-mono">
                  <span
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: app.accent }}
                  />
                  <span className="text-[#CBD5E1]">{app.spec}</span>
                </div>
                {/* Interactive Multi-Screen Switcher Pills */}
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {app.screens.map((sc, sIdx) => {
                    const isSelected = sIdx === activeScreenIdx;
                    return (
                      <button
                        key={sc.src}
                        type="button"
                        onClick={() => {
                          proceduralAudio.tick();
                          setScreenMap((prev) => ({ ...prev, [app.id]: sIdx }));
                        }}
                        className={`px-2 py-1 rounded-md text-[9px] font-mono uppercase tracking-wider border whitespace-nowrap transition-all cursor-pointer ${
                          isSelected
                            ? "bg-[#132238] text-[#F1F5F9]"
                            : "bg-[#070C15] border-[rgba(145,161,181,0.14)] text-[#708198] hover:text-[#F1F5F9]"
                        }`}
                        style={isSelected ? { borderColor: `${app.accent}85`, color: app.accent } : undefined}
                      >
                        {sc.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Framed Portrait Hardware Phone Showcase with Dynamic Island & Live Crossfade */}
              <button
                type="button"
                data-cursor="INSPECT"
                onClick={() => {
                  proceduralAudio.tick();
                  openScreenInLightbox(idx, activeScreenIdx);
                }}
                className="group/shot relative w-full rounded-xl border border-[rgba(145,161,181,0.16)] bg-[#070C15] overflow-hidden text-left cursor-pointer tech-frame active:scale-[0.99] transition-transform"
              >
                {/* Radial ambient product backlight */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-35 group-hover/shot:opacity-60 transition-opacity duration-500"
                  style={{
                    background: `radial-gradient(circle at 50% 40%, ${app.spotlight}, transparent 68%)`,
                  }}
                />
                {/* Subtle Blueprint Grid Floor */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-30"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, rgba(145,161,181,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(145,161,181,0.08) 1px, transparent 1px)",
                    backgroundSize: "20px 20px",
                  }}
                />

                <div className="relative pt-4 pb-2.5 px-4 flex justify-center">
                  {/* Machined Phone Chassis */}
                  <div className="relative w-[146px] sm:w-[156px] p-[4px] rounded-[22px] bg-gradient-to-b from-white/25 via-white/10 to-white/5 shadow-[0_20px_44px_rgba(0,0,0,0.75)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/shot:scale-[1.045] group-hover/shot:-translate-y-1.5">
                    <div className="relative w-full aspect-[9/17] rounded-[18px] overflow-hidden bg-[#0C1524]">
                      {/* Dynamic Island Camera Pill */}
                      <span
                        aria-hidden="true"
                        className="absolute top-1.5 left-1/2 -translate-x-1/2 w-10 h-2 rounded-full bg-[#070C15]/95 border border-white/10 z-20"
                      />
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={activeScreen.src}
                          initial={shouldReduceMotion ? false : { opacity: 0, scale: 1.04 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
                          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                          className="absolute inset-0"
                        >
                          <Image
                            src={activeScreen.src}
                            alt={`${app.name} ${activeScreen.label}`}
                            fill
                            sizes="164px"
                            className="object-cover object-top"
                          />
                        </motion.div>
                      </AnimatePresence>
                      {/* Specular Diagonal Glass Glare on Hover */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/18 to-transparent -translate-x-full group-hover/shot:translate-x-full transition-transform duration-700 ease-out z-10"
                      />
                    </div>
                  </div>
                </div>

                <div className="relative px-3.5 py-2.5 bg-[#0C1524]/95 border-t border-[rgba(145,161,181,0.12)] flex items-center justify-between text-[10px] font-mono text-[#F1F5F9]">
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ backgroundColor: app.accent }}
                    />
                    <span>{activeScreen.label}</span>
                  </span>
                  <ZoomIn className="w-3.5 h-3.5 text-[#39D0BD] transition-transform group-hover/shot:scale-110" />
                </div>
              </button>

              <div className="flex items-center justify-between pt-1 text-xs font-mono">
                <Link
                  href={`/projects/${app.id}`}
                  data-cursor="CASE STUDY"
                  onClick={() => proceduralAudio.tick()}
                  className="inline-flex items-center gap-1.5 font-semibold hover:underline"
                  style={{ color: app.accent }}
                >
                  <span>Case Study</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>

                <a
                  href={app.playUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="PLAY STORE"
                  className="inline-flex items-center gap-1.5 text-[#91A1B5] hover:text-[#F1F5F9] transition-colors"
                >
                  <Play className="w-3 h-3 fill-current" />
                  <span>Play Store</span>
                </a>
              </div>
            </SpotlightCard>
          </motion.div>
          );
        })}
      </div>

      {/* Featured Systems & AI Monorepo Strip: Projectra */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.08 }}
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : { duration: 0.45, ease: [0.16, 1, 0.3, 1] }
        }
        className="mt-5"
      >
        <SpotlightCard
          spotlightColor="rgba(57, 208, 189, 0.18)"
          intensity={0.18}
          borderGlow={0.38}
          className="group relative !rounded-2xl !bg-[#0C1524] border border-[rgba(145,161,181,0.16)] !p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 overflow-hidden card-telemetry-glow specular-edge"
        >
          <div className="flex items-start sm:items-center gap-3.5 min-w-0 flex-1">
            <div className="relative w-11 h-11 rounded-xl overflow-hidden border border-[#39D0BD]/35 bg-[#070C15] flex-shrink-0 p-1.5 transition-transform duration-300 group-hover:scale-105">
              <Image
                src="/assets/vaidiktech_symbol.svg"
                alt="Projectra icon"
                fill
                sizes="44px"
                className="object-contain p-1.5"
              />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono uppercase tracking-wider text-[#39D0BD]">
                <span>04 // Systems &amp; Applied AI</span>
                <span className="text-[#687B92]">·</span>
                <span className="text-[#91A1B5]">Next.js · FastAPI · pgvector · VS Code Ext</span>
              </div>
              <h3 className="text-base sm:text-lg font-heading font-bold text-[#F1F5F9] mt-0.5">
                Projectra · Personal Developer Operating System
              </h3>
              <p className="text-xs sm:text-sm text-[#91A1B5] font-sans mt-0.5 line-clamp-1">
                Reconstructs multi-repo engineering state in seconds via a 4-layer memory graph, GitHub webhooks, and citation-checked AI.
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between lg:justify-end gap-4 flex-shrink-0">
            <ProjectraGraphMini reduceMotion={Boolean(shouldReduceMotion)} />

            <div className="flex flex-wrap items-center gap-3.5 text-xs font-mono flex-shrink-0">
              <Link
                href="/projects/projectra"
                data-cursor="CASE STUDY"
                onClick={() => proceduralAudio.tick()}
                className="inline-flex items-center gap-1.5 font-semibold text-[#39D0BD] hover:text-[#65CFE5] hover:underline"
              >
                <span>Case Study</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <a
                href="https://github.com/Vaidik04/Projectra"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="GITHUB"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#132238] hover:bg-[#1A2A40] border border-[rgba(145,161,181,0.2)] hover:border-[#39D0BD]/45 text-[#F1F5F9] transition-colors"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-3 h-3 text-[#65CFE5]" />
              </a>
            </div>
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
