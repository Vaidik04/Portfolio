"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Play, ZoomIn } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { proceduralAudio } from "@/lib/proceduralAudio";
import { ScrollShowreel, type ShowreelTile } from "@/components/ui/ScrollShowreel";
import { MediaLightbox, type LightboxSlide } from "@/components/ui/MediaLightbox";

interface FlagshipShowcase {
  id: string;
  num: string;
  name: string;
  domain: string;
  summary: string;
  accent: string;
  icon: string;
  workflows: string[];
  screens: { src: string; label: string }[];
  playUrl?: string;
  flipLayout?: boolean;
}

const FLAGSHIP_SHOWCASES: FlagshipShowcase[] = [
  {
    id: "girvi",
    num: "01",
    name: "Girvi (गिरवी)",
    domain: "Warm Amber · Financial Workflow",
    summary:
      "Native offline-first pawn & pledge ledger running real shops with deterministic 64-bit paise math, customer records, and Nayi Bahi year-end rollovers.",
    accent: "#F59E0B",
    icon: "/assets/apps/girvi/logo.png",
    workflows: ["Customer Management", "Loan & Pledge Records", "Simple & Compound Interest"],
    screens: [
      { src: "/assets/apps/girvi/01_dashboard.png", label: "Business Dashboard" },
      { src: "/assets/apps/girvi/03_calculator_compound.png", label: "Compound Interest Engine" },
    ],
    playUrl: "https://play.google.com/store/apps/dev?id=vaidiktech",
  },
  {
    id: "jewelbill",
    num: "02",
    name: "JewelBill",
    domain: "Champagne Gold · Jewellery Retail",
    summary:
      "Precision jewellery retail billing & workshop POS featuring rapid product entry, split GST calculation, PDF tax invoices, and Bluetooth thermal printing.",
    accent: "#F5C26B",
    icon: "/assets/apps/jewelbill/logo.png",
    workflows: ["Jewellery Product Entry", "Split GST Calculation", "PDF & Thermal Invoice"],
    screens: [
      { src: "/assets/apps/jewelbill/02_create_invoice.png", label: "Invoice Builder" },
      { src: "/assets/apps/jewelbill/04_view_invoice.png", label: "PDF Tax Invoice" },
    ],
    playUrl: "https://play.google.com/store/apps/dev?id=vaidiktech",
    flipLayout: true,
  },
  {
    id: "advokosh",
    num: "03",
    name: "AdvoKosh (एडवोकोश)",
    domain: "Professional Blue · Legal Practice",
    summary:
      "Structured legal practice workspace with SQLCipher-encrypted case files, client trust ledgers, court date calendars, and an offline IPC-to-BNS converter.",
    accent: "#3B82F6",
    icon: "/assets/apps/advokosh/logo.png",
    workflows: ["Case & Court Calendar", "Client Trust Records", "IPC ↔ BNS Converter"],
    screens: [
      { src: "/assets/apps/advokosh/01_dashboard.png", label: "Practice Dashboard" },
      { src: "/assets/apps/advokosh/08_bns_converter.png", label: "BNS Section Converter" },
    ],
    playUrl: "https://play.google.com/store/apps/dev?id=vaidiktech",
  },
];

const SHOWREEL_ROW_A: ShowreelTile[] = [
  {
    id: "girvi-calc",
    title: "Girvi (गिरवी)",
    tag: "Offline FinTech App",
    accent: "#F59E0B",
    image: "/assets/apps/girvi/03_calculator_compound.png",
    href: "/projects/girvi",
  },
  {
    id: "vaidiktech",
    title: "VaidikTech.app",
    tag: "Studio & Flagship",
    accent: "#36CDBB",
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
    accent: "#58D9E8",
    href: "/projects/nodemeld",
    domainUrl: "P2P MESH",
  },
];

const SHOWREEL_ROW_B: ShowreelTile[] = [
  {
    id: "advokosh-bns",
    title: "AdvoKosh (एडवोकोश)",
    tag: "Encrypted Legal Suite",
    accent: "#3B82F6",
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
    accent: "#F59E0B",
    image: "/assets/apps/girvi/06_reports.png",
    href: "/projects/girvi",
  },
  {
    id: "qroute",
    title: "Q-Route Engine",
    tag: "Route Optimization",
    accent: "#58D9E8",
    href: "/projects/qroute",
    domainUrl: "OPTIMIZATION",
  },
];

export const SelectedWorksSection: React.FC = () => {
  const [lightboxSlides, setLightboxSlides] = useState<LightboxSlide[]>([]);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const openTileZoom = (src: string, title: string, caption: string) => {
    setLightboxSlides([{ src, alt: title, caption }]);
    setLightboxIdx(0);
  };

  const openProductGallery = (app: FlagshipShowcase, startIdx: number) => {
    proceduralAudio.tick();
    setLightboxSlides(
      app.screens.map((s) => ({
        src: s.src,
        alt: `${app.name} — ${s.label}`,
        caption: `${app.name} / ${s.label}`,
      }))
    );
    setLightboxIdx(startIdx);
  };

  return (
    <section
      id="selected-works"
      className="relative py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-[1280px] mx-auto w-full z-10 pointer-events-auto border-t border-[#9BAABD]/[0.13]"
    >
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[#9BAABD]/[0.13]">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-widest text-[#36CDBB] mb-2">
            03 // Published Products &amp; Systems
          </div>
          <h2 className="swiss-heading font-heading font-bold text-[#F3F6FA]">
            Three launched Android systems.
          </h2>
        </div>

        <Link
          href="/projects"
          onClick={() => proceduralAudio.tick()}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F3F6FA] hover:bg-[#36CDBB] text-[#080E18] font-mono font-bold text-xs uppercase tracking-wider self-start lg:self-auto transition-colors"
        >
          <span>All {PROJECTS.length} Builds</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Product-Specific Flagship Showcases (Distinct Compositions) */}
      <div className="mt-8 space-y-6">
        {FLAGSHIP_SHOWCASES.map((app) => (
          <article
            key={app.id}
            className="group relative rounded-2xl bg-[#0C1422]/90 border border-[#9BAABD]/[0.14] hover:border-[#9BAABD]/30 backdrop-blur-md p-6 sm:p-8 overflow-hidden transition-colors"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-65"
              style={{
                background: `radial-gradient(480px circle at ${app.flipLayout ? "15% 30%" : "85% 30%"}, ${app.accent}14, transparent 70%)`,
              }}
            />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Text & Workflow Side */}
              <div
                className={`lg:col-span-6 space-y-5 ${
                  app.flipLayout ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <div className="relative w-12 h-12 rounded-xl overflow-hidden border border-white/15 bg-[#080E18] flex-shrink-0">
                    <Image
                      src={app.icon}
                      alt={`${app.name} icon`}
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <div
                      className="text-[10px] font-mono uppercase tracking-widest font-semibold"
                      style={{ color: app.accent }}
                    >
                      {app.num} // {app.domain}
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-heading font-bold text-[#F3F6FA] tracking-tight">
                      {app.name}
                    </h3>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-[#9BAABD] font-sans leading-relaxed max-w-xl">
                  {app.summary}
                </p>

                <div className="flex flex-wrap gap-2">
                  {app.workflows.map((wf) => (
                    <span
                      key={wf}
                      className="px-2.5 py-1 rounded-md bg-[#101B2B] border border-[#9BAABD]/[0.15] text-[11px] font-mono text-[#F3F6FA]"
                    >
                      {wf}
                    </span>
                  ))}
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <Link
                    href={`/projects/${app.id}`}
                    onClick={() => proceduralAudio.tick()}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider text-[#080E18] transition-transform hover:-translate-y-0.5"
                    style={{ backgroundColor: app.accent }}
                  >
                    <span>Case Study</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>

                  {app.playUrl && (
                    <a
                      href={app.playUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#101B2B] hover:bg-[#19263A] border border-[#9BAABD]/20 text-xs font-mono text-[#F3F6FA] transition-colors"
                    >
                      <Play className="w-3 h-3 fill-current" style={{ color: app.accent }} />
                      <span>Google Play</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Authentic Device Screenshots Composition */}
              <div
                className={`lg:col-span-6 grid grid-cols-2 gap-4 items-center ${
                  app.flipLayout ? "lg:order-1" : "lg:order-2"
                }`}
              >
                {app.screens.map((screen, sIdx) => (
                  <button
                    key={screen.src}
                    type="button"
                    onClick={() => openProductGallery(app, sIdx)}
                    className={`group/shot relative rounded-2xl overflow-hidden border border-[#9BAABD]/20 bg-[#080E18] aspect-[9/17] text-left cursor-pointer transition-transform duration-300 hover:-translate-y-1 ${
                      sIdx === 1 ? "sm:translate-y-3" : ""
                    }`}
                  >
                    <Image
                      src={screen.src}
                      alt={`${app.name} ${screen.label}`}
                      fill
                      sizes="(max-width: 768px) 44vw, 240px"
                      className="object-cover object-top"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-2.5 bg-gradient-to-t from-[#080E18] via-[#080E18]/80 to-transparent flex items-center justify-between gap-1">
                      <span className="text-[10px] font-mono text-[#F3F6FA] truncate">
                        {screen.label}
                      </span>
                      <ZoomIn className="w-3 h-3 text-[#9BAABD] group-hover/shot:text-[#36CDBB] flex-shrink-0" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Opposing Scroll-Scrubbed Visual Showreel */}
      <div className="mt-10">
        <ScrollShowreel
          rowA={SHOWREEL_ROW_A}
          rowB={SHOWREEL_ROW_B}
          onZoomImage={openTileZoom}
        />
      </div>

      {/* Bottom Engineering Destinations */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-[#9BAABD]/[0.13] text-xs font-mono">
        <span className="text-[#9BAABD]">
          Inspect the 5-layer architecture, full {PROJECTS.length}-project R&amp;D archive, or live verification suite.
        </span>
        <div className="flex flex-wrap items-center gap-5">
          <Link
            href="/architecture"
            onClick={() => proceduralAudio.tick()}
            className="inline-flex items-center gap-1.5 text-[#F3F6FA] hover:text-[#36CDBB] transition-colors"
          >
            <span>3D Architecture</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            href="/lab"
            onClick={() => proceduralAudio.tick()}
            className="inline-flex items-center gap-1.5 text-[#9BAABD] hover:text-[#F3F6FA] transition-colors"
          >
            <span>R&amp;D Lab</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            href="/proof"
            onClick={() => proceduralAudio.tick()}
            className="inline-flex items-center gap-1.5 text-[#36CDBB] hover:underline"
          >
            <span>Live Proof</span>
            <ArrowRight className="w-3.5 h-3.5" />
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
