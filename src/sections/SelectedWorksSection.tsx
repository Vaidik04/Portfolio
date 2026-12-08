"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Play, ZoomIn } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { proceduralAudio } from "@/lib/proceduralAudio";
import { MediaLightbox, type LightboxSlide } from "@/components/ui/MediaLightbox";

interface FlagshipCard {
  id: string;
  num: string;
  name: string;
  domain: string;
  tagline: string;
  accent: string;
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
    accent: "#F59E0B",
    icon: "/assets/apps/girvi/logo.png",
    screen: "/assets/apps/girvi/01_dashboard.png",
    screenLabel: "Business Dashboard",
    playUrl: "https://play.google.com/store/apps/dev?id=vaidiktech",
  },
  {
    id: "jewelbill",
    num: "02",
    name: "JewelBill",
    domain: "Gold · Jewellery POS",
    tagline: "Jewellery billing, split GST invoices, and 240ms thermal receipts.",
    accent: "#F5C26B",
    icon: "/assets/apps/jewelbill/logo.png",
    screen: "/assets/apps/jewelbill/04_view_invoice.png",
    screenLabel: "PDF Tax Invoice",
    playUrl: "https://play.google.com/store/apps/dev?id=vaidiktech",
  },
  {
    id: "advokosh",
    num: "03",
    name: "AdvoKosh (एडवोकोश)",
    domain: "Blue · Legal Suite",
    tagline: "Encrypted case diary, client trust ledger, and BNS converter.",
    accent: "#3B82F6",
    icon: "/assets/apps/advokosh/logo.png",
    screen: "/assets/apps/advokosh/08_bns_converter.png",
    screenLabel: "BNS Section Converter",
    playUrl: "https://play.google.com/store/apps/dev?id=vaidiktech",
  },
];

export const SelectedWorksSection: React.FC = () => {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const lightboxSlides: LightboxSlide[] = FLAGSHIPS.map((app) => ({
    src: app.screen,
    alt: `${app.name} — ${app.screenLabel}`,
    caption: `${app.name} / ${app.screenLabel}`,
  }));

  return (
    <section
      id="selected-works"
      className="relative py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-[1280px] mx-auto w-full z-10 pointer-events-auto border-t border-[#9BAABD]/[0.13]"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#9BAABD]/[0.13]">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-widest text-[#36CDBB] mb-2">
            03 // Published Products
          </div>
          <h2 className="swiss-heading font-heading font-bold text-[#F3F6FA]">
            Three launched Android apps.
          </h2>
        </div>

        <Link
          href="/projects"
          onClick={() => proceduralAudio.tick()}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F3F6FA] hover:bg-[#36CDBB] text-[#080E18] font-mono font-bold text-xs uppercase tracking-wider self-start sm:self-auto transition-colors"
        >
          <span>All {PROJECTS.length} Builds</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Balanced 3-Column Flagship Product Grid */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
        {FLAGSHIPS.map((app, idx) => (
          <article
            key={app.id}
            className="group relative rounded-2xl bg-[#0C1422]/90 border border-[#9BAABD]/[0.14] hover:border-[#9BAABD]/30 backdrop-blur-md p-5 flex flex-col justify-between gap-4 overflow-hidden transition-colors"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] opacity-75"
              style={{
                background: `linear-gradient(90deg, transparent, ${app.accent}, transparent)`,
              }}
            />

            <div>
              <div className="flex items-center gap-3">
                <div className="relative w-10 h-10 rounded-xl overflow-hidden border border-white/15 bg-[#080E18] flex-shrink-0">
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
                  <h3 className="text-lg font-heading font-bold text-[#F3F6FA] truncate">
                    {app.name}
                  </h3>
                </div>
              </div>

              <p className="mt-3 text-xs sm:text-sm text-[#9BAABD] font-sans leading-relaxed line-clamp-2">
                {app.tagline}
              </p>
            </div>

            {/* Compact Click-to-Zoom Screenshot */}
            <button
              type="button"
              onClick={() => {
                proceduralAudio.tick();
                setLightboxIdx(idx);
              }}
              className="group/shot relative w-full aspect-[16/10] rounded-xl overflow-hidden border border-[#9BAABD]/20 bg-[#080E18] text-left cursor-pointer"
            >
              <Image
                src={app.screen}
                alt={`${app.name} ${app.screenLabel}`}
                fill
                sizes="(max-width: 768px) 92vw, 380px"
                className="object-cover object-top transition-transform duration-300 group-hover/shot:scale-[1.03]"
              />
              <div className="absolute inset-x-0 bottom-0 px-3 py-2 bg-gradient-to-t from-[#080E18] via-[#080E18]/80 to-transparent flex items-center justify-between text-[10px] font-mono text-[#F3F6FA]">
                <span>{app.screenLabel}</span>
                <ZoomIn className="w-3.5 h-3.5 text-[#36CDBB]" />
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
                className="inline-flex items-center gap-1.5 text-[#9BAABD] hover:text-[#F3F6FA] transition-colors"
              >
                <Play className="w-3 h-3 fill-current" />
                <span>Play Store</span>
              </a>
            </div>
          </article>
        ))}
      </div>

      {/* Compact Destination Row */}
      <div className="mt-6 pt-5 border-t border-[#9BAABD]/[0.13] flex flex-wrap items-center justify-between gap-4 text-xs font-mono">
        <span className="text-[#9BAABD]">
          Explore the 3D stack, {PROJECTS.length}-project R&amp;D archive, or live benchmarks.
        </span>
        <div className="flex flex-wrap items-center gap-5">
          <Link
            href="/architecture"
            onClick={() => proceduralAudio.tick()}
            className="text-[#F3F6FA] hover:text-[#36CDBB] transition-colors"
          >
            3D Architecture →
          </Link>
          <Link
            href="/lab"
            onClick={() => proceduralAudio.tick()}
            className="text-[#9BAABD] hover:text-[#F3F6FA] transition-colors"
          >
            R&amp;D Lab →
          </Link>
          <Link
            href="/proof"
            onClick={() => proceduralAudio.tick()}
            className="text-[#36CDBB] hover:underline"
          >
            Live Proof →
          </Link>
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
