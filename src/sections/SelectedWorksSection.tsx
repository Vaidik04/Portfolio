"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Globe } from "lucide-react";
import { PROJECTS, Project } from "@/data/projects";
import { proceduralAudio } from "@/lib/proceduralAudio";
import { ScrollShowreel, type ShowreelTile } from "@/components/ui/ScrollShowreel";
import { MediaLightbox, type LightboxSlide } from "@/components/ui/MediaLightbox";

const FLEX_FLAGSHIP_IDS = ["girvi", "jewelbill", "advokosh", "nodemeld", "vaidikratnam"];

const SHOWREEL_ROW_A: ShowreelTile[] = [
  {
    id: "girvi-calc",
    title: "Girvi (गिरवी)",
    tag: "Offline FinTech App",
    accent: "#3DDC84",
    image: "/assets/apps/girvi/03_calculator_compound.png",
    href: "/projects/girvi",
  },
  {
    id: "vaidiktech",
    title: "VaidikTech.app",
    tag: "Studio & Flagship",
    accent: "#3DDC84",
    href: "/projects/vaidiktech",
    domainUrl: "vaidiktech.app",
  },
  {
    id: "jewelbill-inv",
    title: "JewelBill POS",
    tag: "Retail Billing & POS",
    accent: "#F5C26B",
    image: "/assets/apps/jewelbill/04_view_invoice.png",
    href: "/projects/jewelbill",
  },
  {
    id: "nodemeld",
    title: "NodeMeld Mesh",
    tag: "Mesh Communication",
    accent: "#22D3EE",
    href: "/projects/nodemeld",
    domainUrl: "P2P MESH",
  },
];

const SHOWREEL_ROW_B: ShowreelTile[] = [
  {
    id: "advokosh-bns",
    title: "AdvoKosh (एडवोकोश)",
    tag: "Encrypted Legal Suite",
    accent: "#7C5CFF",
    image: "/assets/apps/advokosh/08_bns_converter.png",
    href: "/projects/advokosh",
  },
  {
    id: "vaidikratnam",
    title: "VaidikRatnam.com",
    tag: "E-Commerce Platform",
    accent: "#F5C26B",
    href: "/projects/vaidikratnam",
    domainUrl: "vaidikratnam.com",
  },
  {
    id: "girvi-reports",
    title: "Girvi Reports",
    tag: "Instant Ledger Insights",
    accent: "#3DDC84",
    image: "/assets/apps/girvi/06_reports.png",
    href: "/projects/girvi",
  },
  {
    id: "qroute",
    title: "Q-Route Engine",
    tag: "Route Optimization",
    accent: "#38BDF8",
    href: "/projects/qroute",
    domainUrl: "OPTIMIZATION",
  },
];

export const SelectedWorksSection: React.FC = () => {
  const flexFlagships = useMemo(() => {
    return FLEX_FLAGSHIP_IDS.map((id) => PROJECTS.find((p) => p.id === id)).filter(
      (p): p is Project => Boolean(p)
    );
  }, []);

  const [hoveredFlexId, setHoveredFlexId] = useState<string>("girvi");
  const [lightboxSlides, setLightboxSlides] = useState<LightboxSlide[]>([]);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const openTileZoom = (src: string, title: string, caption: string) => {
    setLightboxSlides([{ src, alt: title, caption }]);
    setLightboxIdx(0);
  };

  return (
    <section
      id="selected-works"
      className="relative py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full z-10 pointer-events-auto border-t border-white/[0.08]"
    >
      {/* Minimal Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-white/[0.08]">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-widest text-sky-400 mb-2">
            03 // What Curiosity Led Me to Build
          </div>
          <h2 className="swiss-heading font-heading font-bold text-white">
            Showreel &amp; flagship systems.
          </h2>
        </div>

        <Link
          href="/projects"
          onClick={() => proceduralAudio.tick()}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#F4F4F5] hover:bg-white text-[#050608] font-mono font-bold text-xs uppercase tracking-wider self-start lg:self-auto transition-transform hover:-translate-y-0.5"
        >
          <span>All {PROJECTS.length} Builds</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Opposing Scroll-Scrubbed Visual Showreel */}
      <div className="my-6">
        <ScrollShowreel
          rowA={SHOWREEL_ROW_A}
          rowB={SHOWREEL_ROW_B}
          onZoomImage={openTileZoom}
        />
      </div>

      {/* Interactive Expanding Horizontal Flex Showcase (Zero Prose Walls) */}
      <div className="pt-4">
        <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-typography-faint mb-3">
          <span>Flagship Flex Deck · Hover to Expand</span>
          <span className="hidden sm:inline text-accent-android">Click any card for full case study</span>
        </div>

        {/* Desktop Expanding Flex Accordion */}
        <div className="hidden lg:flex items-stretch gap-2.5 h-[220px]">
          {flexFlagships.map((proj, idx) => {
            const isExpanded = hoveredFlexId === proj.id;
            const thumb = proj.screenshots?.find((s) => !s.endsWith(".svg"));
            return (
              <Link
                key={proj.id}
                href={`/projects/${proj.id}`}
                data-cursor="OPEN CASE STUDY"
                onMouseEnter={() => setHoveredFlexId(proj.id)}
                onFocus={() => setHoveredFlexId(proj.id)}
                onClick={() => proceduralAudio.tick()}
                className={`group relative rounded-2xl border overflow-hidden backdrop-blur-md transition-[flex-grow,border-color,background-color,box-shadow] duration-300 ease-out p-5 flex flex-col justify-between ${
                  isExpanded
                    ? "flex-[2.8] bg-[#0B0E15]/90 border-white/25 shadow-[0_20px_60px_-24px_rgba(0,0,0,0.9)]"
                    : "flex-1 bg-[#080A0F]/80 border-white/[0.08] hover:border-white/20"
                }`}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent"
                />
                {isExpanded && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-75 transition-opacity duration-300"
                    style={{
                      background: `radial-gradient(360px circle at 85% 20%, ${proj.accentColor || "#3DDC84"}18, transparent 70%)`,
                    }}
                  />
                )}
                <div className="flex items-center justify-between gap-2 relative z-10">
                  <span className="text-[11px] font-mono text-typography-faint tabular-mono">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div className="flex items-center gap-2">
                    <span
                      className="w-2 h-2 rounded-full flex-shrink-0"
                      style={{ backgroundColor: proj.accentColor || "#3DDC84" }}
                    />
                    <ArrowUpRight className="w-4 h-4 text-typography-faint group-hover:text-accent-android transition-colors" />
                  </div>
                </div>

                <div className="relative z-10 flex items-end justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <div className="text-base sm:text-lg font-heading font-bold text-white truncate">
                      {proj.name}
                    </div>
                    <p
                      className={`text-xs text-typography-muted font-sans mt-1 transition-opacity duration-200 ${
                        isExpanded ? "opacity-100 line-clamp-1" : "opacity-65 truncate"
                      }`}
                    >
                      {proj.tagline}
                    </p>
                    {isExpanded && (
                      <div className="mt-3 flex items-center gap-1.5 flex-wrap">
                        {proj.techStack.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 rounded bg-white/[0.05] border border-white/[0.08] text-[10px] font-mono text-slate-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {isExpanded && thumb && (
                    <div className="relative w-16 h-24 rounded-lg overflow-hidden border border-white/15 bg-black flex-shrink-0">
                      <Image
                        src={thumb}
                        alt={proj.name}
                        fill
                        sizes="64px"
                        className="object-cover object-top"
                      />
                    </div>
                  )}
                  {isExpanded && !thumb && proj.links.demo && (
                    <div className="px-2.5 py-1.5 rounded-lg bg-white/[0.04] border border-white/10 text-[10px] font-mono text-accent-android inline-flex items-center gap-1.5 flex-shrink-0">
                      <Globe className="w-3 h-3" />
                      <span>{proj.links.demo.replace("https://", "")}</span>
                    </div>
                  )}
                </div>
              </Link>
            );
          })}
        </div>

        {/* Mobile / Tablet Scroll-Snap Rail */}
        <div className="lg:hidden scroll-snap-rail gap-3 pb-2">
          {flexFlagships.map((proj, idx) => (
            <Link
              key={proj.id}
              href={`/projects/${proj.id}`}
              onClick={() => proceduralAudio.tick()}
              className="snap-start flex-shrink-0 w-[78vw] sm:w-[46vw] min-w-[240px] rounded-2xl border border-white/[0.08] bg-[#080A0F]/90 backdrop-blur-md p-4 flex flex-col justify-between gap-4"
            >
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="text-typography-faint tabular-mono">
                  {String(idx + 1).padStart(2, "0")} · {proj.badge}
                </span>
                <ArrowUpRight className="w-4 h-4 text-accent-android" />
              </div>
              <div>
                <div className="text-base font-heading font-bold text-white">{proj.name}</div>
                <p className="text-xs text-typography-muted font-sans mt-1 line-clamp-1">
                  {proj.tagline}
                </p>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-white/[0.06] text-xs font-mono">
          <span className="text-typography-faint">
            Deep engineering benchmarks &amp; live sandboxes live in the R&amp;D Lab.
          </span>
          <div className="flex items-center gap-5">
            <Link
              href="/lab"
              onClick={() => proceduralAudio.tick()}
              className="inline-flex items-center gap-1.5 text-typography-muted hover:text-white transition-colors"
            >
              <span>Interactive R&amp;D Lab</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/proof"
              onClick={() => proceduralAudio.tick()}
              className="inline-flex items-center gap-1.5 text-accent-android hover:underline"
            >
              <span>Proof Suite</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>

      <MediaLightbox
        slides={lightboxSlides}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onIndexChange={setLightboxIdx}
      />
    </section>
  );
};
