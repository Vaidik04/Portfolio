"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Eye, GraduationCap, MapPin, Building2, Award } from "lucide-react";
import { CERTIFICATES } from "@/data/certificates";
import { proceduralAudio } from "@/lib/proceduralAudio";
import { ScrollWordReveal } from "@/components/ui/ScrollWordReveal";
import { MediaLightbox, type LightboxSlide } from "@/components/ui/MediaLightbox";
import TiltedCard from "@/components/reactbits/TiltedCard";
import { FlowingMenu, type FlowingMenuItem } from "@/components/reactbits/FlowingMenu";

const DOMAIN_MENU: FlowingMenuItem[] = [
  {
    num: "01",
    label: "Offline-First Mobile",
    marquee: "Kotlin 2.0 · Room WAL · Zero Network Permissions · ESC/POS 240ms",
    meta: "Girvi · JewelBill · AdvoKosh",
    href: "/projects",
    accent: "#3DDC84",
  },
  {
    num: "02",
    label: "Crypto & StrongBox",
    marquee: "SQLCipher AES-256 · Android Keystore TEE · 64,000 PBKDF2",
    meta: "Zero-Telemetry Storage",
    href: "/architecture",
    accent: "#7C5CFF",
  },
  {
    num: "03",
    label: "Applied AI & Mesh",
    marquee: "NodeMeld P2P_CLUSTER · Adaptive D-QPSO · ML Kit & YOLOv8 Edge",
    meta: "R&D Lab & Sandboxes",
    href: "/lab",
    accent: "#22D3EE",
  },
  {
    num: "04",
    label: "Full-Stack Web",
    marquee: "Next.js 16 App Router · LibSQL & Supabase RLS · Cloudflare Pages",
    meta: "vaidiktech.app · vaidikratnam.com",
    href: "/projects/vaidikratnam",
    accent: "#F5C26B",
  },
];

export const AboutCredentialsSection: React.FC = () => {
  const [avatarMode, setAvatarMode] = useState<"authentic" | "avatar">("authentic");
  const [certLightboxIdx, setCertLightboxIdx] = useState<number | null>(null);
  const topCerts = useMemo(
    () => CERTIFICATES.filter((c) => c.category === "nptel").slice(0, 4),
    []
  );

  const certSlides: LightboxSlide[] = useMemo(
    () =>
      topCerts.map((c) => ({
        src: c.fileUrl,
        alt: c.title,
        caption: `${c.issuer} · ${c.date} · ${c.score || c.badge}`,
      })),
    [topCerts]
  );

  return (
    <section
      id="about-me"
      className="relative py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full z-10 pointer-events-auto"
    >
      {/* Header */}
      <div className="pb-6 border-b border-white/[0.08] flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="max-w-2xl">
          <div className="text-[11px] font-mono uppercase tracking-widest text-typography-faint mb-2">
            04 // Who I Am &amp; Core Domains
          </div>
          <h2 className="swiss-heading font-heading font-bold text-white">
            Still early. Building from Bhopal with intent.
          </h2>
        </div>

        <Link
          href="/about"
          onClick={() => proceduralAudio.tick()}
          className="inline-flex items-center gap-1.5 text-xs font-mono text-white hover:text-accent-android transition-colors self-start lg:self-auto"
        >
          <span>Full Story &amp; Timeline</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Interactive Domain FlowingMenu */}
      <div className="mb-4">
        <FlowingMenu items={DOMAIN_MENU} />
      </div>

      {/* Main 12-Col Hairline Spread */}
      <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-white/[0.08]">
        {/* Left 7 Cols: Personal Story + Verified Credentials */}
        <div className="lg:col-span-7 py-7 lg:pr-10 flex flex-col justify-between gap-8">
          <div className="space-y-4 text-sm sm:text-base text-typography-muted font-sans leading-relaxed">
            <ScrollWordReveal
              text="I'm Vaidik Gandhi: quietly focused by nature, and restlessly curious whenever something doesn't make sense yet. When things get messy or unfamiliar, I don't panic; I break the problem down step by step until I actually understand it from the inside out."
              className="text-base sm:text-lg font-sans leading-relaxed"
            />
            <p>
              What keeps me up at 2 AM isn&apos;t buzzwords. It&apos;s figuring out hard problems nobody handed me a manual for, pushing myself past what I knew yesterday, and seeing something real work in the hands of ordinary people around me in Bhopal.
            </p>

            {/* Clean Metadata Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-5 border-t border-white/[0.08] text-xs">
              <div className="flex items-start gap-2.5">
                <GraduationCap className="w-4 h-4 text-sky-400 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-white block">Education</span>
                  <span className="font-mono text-[11px] text-typography-faint">B.Tech CSE (AI &amp; ML) &apos;26</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Building2 className="w-4 h-4 text-accent-android flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-white block">Independent Venture</span>
                  <span className="font-mono text-[11px] text-typography-faint">Founder @ VaidikTech</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-typography-muted flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-white block">Base</span>
                  <span className="font-mono text-[11px] text-typography-faint">Bhopal, India (IST)</span>
                </div>
              </div>
            </div>
          </div>

          {/* NPTEL / IIT Verified Credentials Ledger (Click to inspect in Lightbox) */}
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
              <span className="text-[11px] font-mono uppercase tracking-widest text-typography-faint flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-sky-400" />
                <span>Proctored IIT / NPTEL Credentials</span>
              </span>
              <Link
                href="/credentials"
                onClick={() => proceduralAudio.tick()}
                className="text-[11px] font-mono text-sky-400 hover:underline"
              >
                All {CERTIFICATES.length} Credentials →
              </Link>
            </div>

            <div className="divide-y divide-white/[0.06]">
              {topCerts.map((cert, idx) => (
                <button
                  key={cert.id}
                  type="button"
                  onClick={() => {
                    proceduralAudio.tick();
                    setCertLightboxIdx(idx);
                  }}
                  className="w-full py-2.5 flex items-center justify-between gap-4 hover:bg-white/[0.02] transition-colors group text-left cursor-pointer"
                >
                  <div className="min-w-0">
                    <div className="text-xs sm:text-sm font-medium text-white group-hover:text-accent-android transition-colors truncate">
                      {cert.title}
                    </div>
                    <div className="text-[11px] font-mono text-typography-faint truncate">
                      {cert.issuer} · {cert.date}
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5 flex-shrink-0">
                    <span className="text-[10px] font-mono text-sky-400">
                      {cert.score || cert.badge}
                    </span>
                    <Eye className="w-3.5 h-3.5 text-typography-faint group-hover:text-white transition-colors" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right 5 Cols: Crisp Compact High-Res Portrait */}
        <div className="lg:col-span-5 lg:border-l border-t lg:border-t-0 border-white/[0.08] py-7 lg:pl-10 flex flex-col justify-between gap-6">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-mono uppercase tracking-widest text-typography-faint">
                Portrait // Bhopal, IN
              </span>

              <div className="flex items-center p-0.5 rounded-md border border-white/10 bg-white/[0.02] text-[10px] font-mono">
                <button
                  type="button"
                  onClick={() => {
                    proceduralAudio.tick();
                    setAvatarMode("authentic");
                  }}
                  className={`px-2.5 py-1 rounded transition-colors cursor-pointer ${
                    avatarMode === "authentic"
                      ? "bg-[#F4F4F5] text-[#050608] font-bold"
                      : "text-typography-faint hover:text-white"
                  }`}
                >
                  Photo
                </button>
                <button
                  type="button"
                  onClick={() => {
                    proceduralAudio.tick();
                    setAvatarMode("avatar");
                  }}
                  className={`px-2.5 py-1 rounded transition-colors cursor-pointer ${
                    avatarMode === "avatar"
                      ? "bg-[#F4F4F5] text-[#050608] font-bold"
                      : "text-typography-faint hover:text-white"
                  }`}
                >
                  3D Twin
                </button>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-start gap-5">
              <TiltedCard
                containerHeight={240}
                containerWidth={240}
                rotateAmplitude={5}
                scaleOnHover={1.015}
                glare={0.1}
                showTooltip={false}
                radius={12}
                className="flex-shrink-0 border border-white/15 bg-[#080A0F] rounded-xl overflow-hidden"
              >
                <div className="relative w-60 h-60">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={avatarMode}
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      className="relative w-60 h-60"
                    >
                      <Image
                        src={
                          avatarMode === "authentic"
                            ? "/assets/vaidik_portrait_square.jpg"
                            : "/assets/vaidik_3d_avatar_square.jpg"
                        }
                        alt="Vaidik Gandhi"
                        fill
                        sizes="240px"
                        className="object-cover object-top"
                        priority
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </TiltedCard>

              <div className="space-y-2 text-xs">
                <div className="font-heading font-bold text-base text-white">Vaidik Gandhi</div>
                <p className="text-typography-muted font-sans leading-relaxed">
                  Systems, AI/ML &amp; offline-first engineering. Certified across NPTEL/IIT coursework, HackerRank, and production mobile delivery.
                </p>
                <div className="pt-1 font-mono text-[11px] text-accent-android">
                  github.com/Vaidik04
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between text-[11px] font-mono text-typography-faint">
            <span>Kotlin · Python · C++ · TypeScript · SQL</span>
            <Link href="/skills" className="text-white hover:text-sky-400 transition-colors">
              Skills Matrix →
            </Link>
          </div>
        </div>
      </div>

      <MediaLightbox
        slides={certSlides}
        activeIndex={certLightboxIdx}
        onClose={() => setCertLightboxIdx(null)}
        onIndexChange={setCertLightboxIdx}
      />
    </section>
  );
};
