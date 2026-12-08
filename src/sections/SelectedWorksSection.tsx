"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Play, Cpu, FlaskConical, ShieldCheck, ZoomIn } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { proceduralAudio } from "@/lib/proceduralAudio";
import { MediaLightbox, type LightboxSlide } from "@/components/ui/MediaLightbox";

interface BentoProduct {
  id: string;
  name: string;
  devanagari?: string;
  outcome: string;
  accent: string;
  icon: string;
  screen: string;
  screenLabel: string;
  chips: string[];
  playUrl: string;
  featured?: boolean;
}

const BENTO_PRODUCTS: BentoProduct[] = [
  {
    id: "girvi",
    name: "Girvi",
    devanagari: "गिरवी",
    outcome: "Offline pawn & pledge ledger running real shops with zero-drift 64-bit paise math.",
    accent: "#F59E0B",
    icon: "/assets/apps/girvi/logo.png",
    screen: "/assets/apps/girvi/01_dashboard.png",
    screenLabel: "Business Dashboard",
    chips: ["Kotlin", "Room WAL", "64-bit Paise"],
    playUrl: "https://play.google.com/store/apps/details?id=com.girvi.app",
    featured: true,
  },
  {
    id: "jewelbill",
    name: "JewelBill",
    outcome: "Jewellery billing, split GST invoices, and 240ms Bluetooth thermal receipts.",
    accent: "#F5C26B",
    icon: "/assets/apps/jewelbill/logo.png",
    screen: "/assets/apps/jewelbill/04_view_invoice.png",
    screenLabel: "PDF Tax Invoice",
    chips: ["Java / Kotlin", "ESC/POS", "Split GST"],
    playUrl: "https://play.google.com/store/apps/details?id=com.jewellery.invoice",
  },
  {
    id: "advokosh",
    name: "AdvoKosh",
    devanagari: "एडवोकोश",
    outcome: "Encrypted advocate case diary, client trust ledger, and offline BNS converter.",
    accent: "#3B82F6",
    icon: "/assets/apps/advokosh/logo.png",
    screen: "/assets/apps/advokosh/08_bns_converter.png",
    screenLabel: "BNS Section Converter",
    chips: ["SQLCipher", "StrongBox", "BNS Bridge"],
    playUrl: "https://play.google.com/store/apps/details?id=com.advokosh.app",
  },
];

const FEATURE_TILES = [
  {
    title: "Architecture",
    subtitle: "Interactive 5-layer Android stack, Room WAL, and Keystore enclave.",
    href: "/architecture",
    icon: Cpu,
  },
  {
    title: "Lab",
    subtitle: `Explore all ${PROJECTS.length} documented builds, prototypes, and experiments.`,
    href: "/lab",
    icon: FlaskConical,
  },
  {
    title: "Live Proof",
    subtitle: "Reproducible math, float drift provers, and measured verification.",
    href: "/proof",
    icon: ShieldCheck,
  },
];

export const SelectedWorksSection: React.FC = () => {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const lightboxSlides: LightboxSlide[] = BENTO_PRODUCTS.map((app) => ({
    src: app.screen,
    alt: `${app.name} — ${app.screenLabel}`,
    caption: `${app.name} / ${app.screenLabel}`,
  }));

  return (
    <section
      id="selected-works"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-[1280px] mx-auto w-full z-10 pointer-events-auto border-t border-[var(--border)]"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[var(--border)]">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[var(--accent)] mb-2">
            03 // Selected Work
          </div>
          <h2 className="swiss-heading font-heading font-bold text-[var(--text)]">
            Published Android products.
          </h2>
        </div>

        <Link
          href="/projects"
          onClick={() => proceduralAudio.tick()}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--surface-2)] hover:bg-[var(--accent)] border border-[var(--border)] text-[var(--text)] hover:text-[#EDEEF2] font-mono font-semibold text-xs uppercase tracking-wider self-start sm:self-auto transition-colors"
        >
          <span>Full {PROJECTS.length}-Build Archive</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Bento Grid: 1 Large Featured Card + 2 Smaller Cards */}
      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-5">
        {BENTO_PRODUCTS.map((app, idx) => (
          <motion.article
            key={app.id}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1], delay: idx * 0.06 }}
            className={`group relative rounded-2xl bg-[var(--surface-1)] border border-[var(--border)] p-6 flex flex-col justify-between gap-6 overflow-hidden transition-colors duration-300 ${
              app.featured ? "lg:col-span-6 lg:row-span-2" : "lg:col-span-6"
            }`}
          >
            {/* App-Scoped Glow ONLY inside this card */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                background: `radial-gradient(420px circle at 85% 20%, ${app.accent}18, transparent 70%)`,
              }}
            />

            <div className="relative z-10 flex flex-col gap-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="relative w-11 h-11 rounded-xl overflow-hidden border border-[var(--border)] bg-[var(--surface-2)] flex-shrink-0">
                    <Image
                      src={app.icon}
                      alt={`${app.name} icon`}
                      fill
                      sizes="44px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="text-xl font-heading font-bold text-[var(--text)] flex items-baseline gap-2">
                      <span>{app.name}</span>
                      {app.devanagari && (
                        <span className="font-devanagari text-sm font-normal text-[var(--text-muted)]">
                          ({app.devanagari})
                        </span>
                      )}
                    </h3>
                    <div className="mt-1 flex flex-wrap gap-1.5">
                      {app.chips.map((chip) => (
                        <span
                          key={chip}
                          className="px-2 py-0.5 rounded bg-[var(--surface-2)] border border-[var(--border)] text-[10px] font-mono text-[var(--text-muted)]"
                        >
                          {chip}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <span
                  className="px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider border flex-shrink-0"
                  style={{
                    color: app.accent,
                    borderColor: `${app.accent}45`,
                    backgroundColor: `${app.accent}12`,
                  }}
                >
                  Published
                </span>
              </div>

              <p className="text-sm text-[var(--text-muted)] font-sans leading-relaxed">
                {app.outcome}
              </p>
            </div>

            {/* Floating Phone Mockup Preview */}
            <button
              type="button"
              onClick={() => {
                proceduralAudio.tick();
                setLightboxIdx(idx);
              }}
              className={`group/shot relative w-full rounded-xl overflow-hidden border border-[var(--border)] bg-[var(--surface-2)] text-left cursor-pointer ${
                app.featured ? "aspect-[16/11]" : "aspect-[16/8]"
              }`}
            >
              <Image
                src={app.screen}
                alt={`${app.name} ${app.screenLabel}`}
                fill
                sizes="(max-width: 1024px) 92vw, 560px"
                className="object-cover object-top transition-transform duration-500 ease-out group-hover/shot:scale-[1.03]"
              />
              <div className="absolute inset-x-0 bottom-0 px-3 py-2 bg-gradient-to-t from-[#07080C] via-[#07080C]/75 to-transparent flex items-center justify-between text-[10px] font-mono text-[#EDEEF2]">
                <span>{app.screenLabel}</span>
                <ZoomIn className="w-3.5 h-3.5" style={{ color: app.accent }} />
              </div>
            </button>

            {/* Two Actions: Case Study + Direct App Play Store Listing */}
            <div className="relative z-10 flex items-center justify-between pt-1 text-xs font-mono">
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
                className="inline-flex items-center gap-1.5 text-[var(--text-muted)] hover:text-[var(--text)] transition-colors"
              >
                <Play className="w-3 h-3 fill-current" style={{ color: app.accent }} />
                <span>Play Store</span>
              </a>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Three Destination Feature Tiles: Architecture, Lab, Live Proof */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        {FEATURE_TILES.map((tile) => {
          const Icon = tile.icon;
          return (
            <Link
              key={tile.href}
              href={tile.href}
              onClick={() => proceduralAudio.tick()}
              className="group rounded-2xl bg-[var(--surface-1)] hover:bg-[var(--surface-2)] border border-[var(--border)] hover:border-[var(--border-hover)] p-5 flex flex-col justify-between gap-4 transition-colors duration-200"
            >
              <div className="flex items-center justify-between">
                <Icon className="w-5 h-5 text-[var(--accent)]" />
                <ArrowUpRight className="w-4 h-4 text-[var(--text-faint)] group-hover:text-[var(--accent)] transition-colors" />
              </div>
              <div>
                <h3 className="text-base font-heading font-bold text-[var(--text)]">
                  {tile.title}
                </h3>
                <p className="mt-1 text-xs text-[var(--text-muted)] font-sans leading-relaxed">
                  {tile.subtitle}
                </p>
              </div>
            </Link>
          );
        })}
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
