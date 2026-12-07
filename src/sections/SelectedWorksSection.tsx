"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Expand,
  Github,
  Globe,
  Play,
} from "lucide-react";
import { PROJECTS, Project } from "@/data/projects";
import { proceduralAudio } from "@/lib/proceduralAudio";
import { Magnetic } from "@/components/ui/Magnetic";
import { MediaLightbox, type LightboxSlide } from "@/components/ui/MediaLightbox";
import SpotlightCard from "@/components/reactbits/SpotlightCard";
import GlareHover from "@/components/reactbits/GlareHover";

type FilterCategory = "all" | "ai" | "systems" | "commercial";

const FEATURED_IDS = [
  "girvi",
  "jewelbill",
  "advokosh",
  "nodemeld",
  "vaidiktech",
  "vaidikratnam",
  "qroute",
  "ai-disaster-sos",
  "jarvis-ai",
];

const FLEX_FLAGSHIP_IDS = ["girvi", "jewelbill", "advokosh", "nodemeld", "vaidikratnam"];

const CATEGORY_LABELS: Record<FilterCategory, string> = {
  all: "All (09)",
  systems: "Systems & Mesh",
  ai: "AI & Routing",
  commercial: "Shipped",
};

const PREFERRED_LEAD_SCREEN: Record<string, string> = {
  girvi: "/assets/apps/girvi/03_calculator_compound.png",
  jewelbill: "/assets/apps/jewelbill/04_view_invoice.png",
  advokosh: "/assets/apps/advokosh/08_bns_converter.png",
};

function orderScreenshots(project: Project): string[] {
  const raw = (project.screenshots || []).filter((s) => !s.endsWith(".svg"));
  const preferred = PREFERRED_LEAD_SCREEN[project.id];
  if (!preferred || !raw.includes(preferred)) return raw;
  return [preferred, ...raw.filter((s) => s !== preferred)];
}

export const SelectedWorksSection: React.FC = () => {
  const featuredProjects = useMemo(() => {
    return FEATURED_IDS.map((id) => PROJECTS.find((p) => p.id === id)).filter(
      (p): p is Project => Boolean(p)
    );
  }, []);

  const flexFlagships = useMemo(() => {
    return FLEX_FLAGSHIP_IDS.map((id) => PROJECTS.find((p) => p.id === id)).filter(
      (p): p is Project => Boolean(p)
    );
  }, []);

  const [filter, setFilter] = useState<FilterCategory>("all");
  const [selectedId, setSelectedId] = useState<string>(featuredProjects[0]?.id || "girvi");
  const [hoveredFlexId, setHoveredFlexId] = useState<string>("girvi");
  const [screenIdx, setScreenIdx] = useState<number>(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const visibleProjects = useMemo(() => {
    if (filter === "all") return featuredProjects;
    if (filter === "ai") {
      return featuredProjects.filter((p) => p.category === "ai" || p.id === "qroute");
    }
    if (filter === "systems") {
      return featuredProjects.filter((p) => p.category === "systems");
    }
    return featuredProjects.filter((p) => p.category === "commercial");
  }, [featuredProjects, filter]);

  const activeProject =
    visibleProjects.find((p) => p.id === selectedId) || visibleProjects[0] || featuredProjects[0];

  const validScreenshots = useMemo(
    () => (activeProject ? orderScreenshots(activeProject) : []),
    [activeProject]
  );

  const activeScreen = validScreenshots[screenIdx] || validScreenshots[0];

  const lightboxSlides: LightboxSlide[] = useMemo(
    () =>
      validScreenshots.slice(0, 6).map((src, i) => ({
        src,
        alt: `${activeProject?.name || "Project"} — Screen ${String(i + 1).padStart(2, "0")}`,
        caption: activeProject?.tagline,
      })),
    [validScreenshots, activeProject]
  );

  const handleSelectProject = (id: string) => {
    if (selectedId !== id) {
      setSelectedId(id);
      setHoveredFlexId(id);
      setScreenIdx(0);
      proceduralAudio.tick();
    }
  };

  return (
    <section
      id="selected-works"
      className="relative py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full z-10 pointer-events-auto"
    >
      {/* Swiss Section Header + Single-Row Filter Controls */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-6 border-b border-white/[0.08]">
        <div className="max-w-2xl">
          <div className="text-[11px] font-mono uppercase tracking-widest text-sky-400 mb-2">
            03 // What Curiosity Led Me to Build
          </div>
          <h2 className="swiss-heading font-heading font-bold text-white">
            AI systems, distributed meshes &amp; shipped software.
          </h2>
        </div>

        {/* Single-Row Hairline Filter Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar flex-nowrap">
          {(Object.keys(CATEGORY_LABELS) as FilterCategory[]).map((key) => {
            const active = filter === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => {
                  proceduralAudio.tick();
                  setFilter(key);
                  setScreenIdx(0);
                }}
                className={`px-3 py-1.5 rounded-md font-mono text-[11px] whitespace-nowrap flex-shrink-0 transition-colors cursor-pointer border ${
                  active
                    ? "bg-[#F4F4F5] text-[#050608] border-[#F4F4F5] font-bold"
                    : "bg-transparent text-typography-muted border-white/10 hover:border-white/30 hover:text-white"
                }`}
              >
                {CATEGORY_LABELS[key]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Expanding Horizontal Flex Showcase Strip (Desktop) + Scroll-Snap Rail (Mobile) */}
      <div className="py-5 border-b border-white/[0.08]">
        <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-typography-faint mb-3">
          <span>Flagship Flex Strip · Hover or Tap to Focus</span>
          <span className="hidden sm:inline text-accent-android">Click any build to inspect below</span>
        </div>

        {/* Desktop Expanding Flex Accordion */}
        <div className="hidden lg:flex items-stretch gap-2.5 h-[196px]">
          {flexFlagships.map((proj, idx) => {
            const isExpanded = hoveredFlexId === proj.id;
            const isSelected = activeProject?.id === proj.id;
            return (
              <button
                key={proj.id}
                type="button"
                onMouseEnter={() => setHoveredFlexId(proj.id)}
                onFocus={() => setHoveredFlexId(proj.id)}
                onClick={() => {
                  setFilter("all");
                  handleSelectProject(proj.id);
                }}
                className={`relative rounded-xl border text-left overflow-hidden transition-[flex-grow,border-color,background-color] duration-300 ease-out cursor-pointer p-4 flex flex-col justify-between ${
                  isExpanded
                    ? "flex-[2.8] bg-[#0B0E15] border-white/25"
                    : "flex-1 bg-[#080A0F] border-white/[0.08] hover:border-white/20"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-mono text-typography-faint tabular-mono">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span
                    className="w-2 h-2 rounded-full flex-shrink-0"
                    style={{ backgroundColor: proj.accentColor || "#3DDC84" }}
                  />
                </div>

                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-base font-heading font-bold text-white truncate">
                      {proj.name}
                    </span>
                    {isSelected && (
                      <span className="text-[9px] font-mono uppercase px-1.5 py-0.5 rounded bg-accent-android/15 text-accent-android border border-accent-android/30 flex-shrink-0">
                        Active
                      </span>
                    )}
                  </div>
                  <p
                    className={`text-xs text-typography-muted font-sans mt-1 transition-opacity duration-200 ${
                      isExpanded ? "opacity-100 line-clamp-2" : "opacity-65 truncate"
                    }`}
                  >
                    {proj.tagline}
                  </p>
                  {isExpanded && (
                    <div className="mt-3 space-y-2 border-t border-white/[0.06] pt-2">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        {proj.techStack.slice(0, 2).map((tag) => (
                          <span
                            key={tag}
                            className="px-1.5 py-0.5 rounded bg-white/[0.04] border border-white/[0.08] text-[9px] font-mono text-slate-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center justify-between gap-2 text-[10px] font-mono text-typography-faint">
                        <span className="truncate">{proj.platform}</span>
                        <span className="text-accent-android flex-shrink-0">Inspect →</span>
                      </div>
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Mobile / Tablet Scroll-Snap Rail */}
        <div className="lg:hidden scroll-snap-rail gap-3">
          {flexFlagships.map((proj, idx) => {
            const isSelected = activeProject?.id === proj.id;
            return (
              <button
                key={proj.id}
                type="button"
                onClick={() => {
                  setFilter("all");
                  handleSelectProject(proj.id);
                }}
                className={`snap-start flex-shrink-0 w-[78vw] sm:w-[46vw] rounded-xl border p-4 text-left flex flex-col justify-between gap-3 cursor-pointer ${
                  isSelected
                    ? "bg-[#0B0E15] border-accent-android/50"
                    : "bg-[#080A0F] border-white/[0.08]"
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className="text-typography-faint tabular-mono">
                    {String(idx + 1).padStart(2, "0")} · {proj.badge}
                  </span>
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: proj.accentColor || "#3DDC84" }}
                  />
                </div>
                <div>
                  <div className="text-base font-heading font-bold text-white">{proj.name}</div>
                  <p className="text-xs text-typography-muted font-sans mt-1 line-clamp-2">
                    {proj.tagline}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive 12-Column Split Index (Left List / Right Sticky Inspection Stage) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-white/[0.08] items-start">
        {/* Left 6 Cols: Interactive Project Index */}
        <div className="lg:col-span-6 divide-y divide-white/[0.08]">
          {visibleProjects.map((project, idx) => {
            const isSelected = activeProject?.id === project.id;
            const num = String(idx + 1).padStart(2, "0");

            return (
              <div
                key={project.id}
                className={`relative group flex items-center justify-between gap-3 px-3 sm:px-4 transition-colors ${
                  isSelected ? "bg-white/[0.04]" : "hover:bg-white/[0.02]"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="activeWorkBar"
                    transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    className="absolute left-0 inset-y-2 w-[2px] bg-accent-android rounded-full"
                  />
                )}
                <button
                  type="button"
                  onMouseEnter={() => handleSelectProject(project.id)}
                  onClick={() => handleSelectProject(project.id)}
                  className="flex-1 py-4 sm:py-4 text-left flex items-start gap-3.5 sm:gap-5 min-w-0 cursor-pointer focus-visible:outline-none"
                >
                  <span
                    className={`text-xs font-mono pt-1 tabular-mono transition-colors ${
                      isSelected ? "text-accent-android font-bold" : "text-typography-faint"
                    }`}
                  >
                    {num}
                  </span>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3
                        className={`text-base sm:text-lg font-heading font-bold tracking-tight transition-colors ${
                          isSelected ? "text-white" : "text-white/80 group-hover:text-white"
                        }`}
                      >
                        {project.name}
                      </h3>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-typography-faint">
                        · {project.badge}
                      </span>
                    </div>

                    <p className="text-xs text-typography-muted font-sans mt-0.5">
                      {project.tagline}
                    </p>
                  </div>
                </button>

                <Link
                  href={`/projects/${project.id}`}
                  onClick={() => proceduralAudio.tick()}
                  className={`w-8 h-8 rounded-md border flex items-center justify-center flex-shrink-0 transition-colors ${
                    isSelected
                      ? "border-accent-android/60 text-accent-android bg-accent-android/10"
                      : "border-white/10 text-typography-muted group-hover:border-white/30 group-hover:text-white"
                  }`}
                  aria-label={`Open ${project.name} case study`}
                >
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            );
          })}
        </div>

        {/* Right 6 Cols: Full Untruncated Sticky Inspection Stage */}
        {activeProject && (
          <div className="lg:col-span-6 lg:sticky lg:top-20 lg:border-l border-t lg:border-t-0 border-white/[0.08] p-4 sm:p-6">
            <SpotlightCard
              spotlightColor="rgba(61, 220, 132, 0.14)"
              intensity={0.14}
              borderGlow={0.35}
              className="!p-5 sm:!p-6 !rounded-xl !bg-[#080A0F]/95 border border-white/[0.08] flex flex-col justify-between"
            >
              <div>
                {/* Stage Header */}
                <div className="flex items-center justify-between gap-3 pb-3 border-b border-white/[0.08]">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-accent-android">
                    {activeProject.badge} · {activeProject.timeline}
                  </span>
                  <span className="text-[10px] font-mono text-typography-faint truncate">
                    {activeProject.platform}
                  </span>
                </div>

                {/* Visual Viewport: Hardware Phone Bezel + Lightbox, Browser Specimen, or Metrics */}
                {activeScreen ? (
                  <div className="mt-4">
                    <GlareHover
                      width="100%"
                      height="auto"
                      borderRadius="0.75rem"
                      borderColor="rgba(255,255,255,0.1)"
                      glareColor="#ffffff"
                      glareOpacity={0.12}
                      mode="hover"
                      className="w-full"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          proceduralAudio.tick();
                          setLightboxIdx(screenIdx);
                        }}
                        className="group/shot relative w-full py-4 rounded-xl bg-[#050608] flex items-center justify-center cursor-zoom-in overflow-hidden"
                        aria-label={`Inspect ${activeProject.name} screenshot full screen`}
                      >
                        <div className="relative w-[132px] sm:w-[144px] aspect-[9/19] rounded-[1.35rem] p-1.5 bg-[#0C0F16] border border-white/[0.16] shadow-2xl">
                          <div className="relative w-full h-full rounded-[1rem] overflow-hidden bg-black">
                            <Image
                              src={activeScreen}
                              alt={`${activeProject.name} screen ${screenIdx + 1}`}
                              fill
                              sizes="160px"
                              className="object-cover object-top"
                            />
                          </div>
                        </div>
                        <span className="absolute top-3 right-3 px-2 py-1 rounded-md obsidian-glass text-[10px] font-mono text-white/80 group-hover/shot:text-accent-android inline-flex items-center gap-1 transition-colors">
                          <Expand className="w-3 h-3" />
                          <span>Zoom</span>
                        </span>
                      </button>
                    </GlareHover>

                    {validScreenshots.length > 1 && (
                      <div className="mt-3 flex items-center justify-between gap-3">
                        <span className="text-[10px] font-mono text-typography-faint">
                          Screen {String(screenIdx + 1).padStart(2, "0")} /{" "}
                          {String(Math.min(validScreenshots.length, 5)).padStart(2, "0")}
                        </span>
                        <div className="flex items-center gap-1.5">
                          {validScreenshots.slice(0, 5).map((src, idx) => (
                            <button
                              key={src}
                              type="button"
                              onClick={() => {
                                proceduralAudio.tick();
                                setScreenIdx(idx);
                              }}
                              aria-label={`View screen ${idx + 1}`}
                              className={`relative w-8 h-12 rounded-md overflow-hidden border transition-all cursor-pointer ${
                                screenIdx === idx
                                  ? "border-accent-android ring-1 ring-accent-android/60 scale-105"
                                  : "border-white/10 opacity-55 hover:opacity-95 hover:border-white/30"
                              }`}
                            >
                              <Image
                                src={src}
                                alt={`${activeProject.name} thumbnail ${idx + 1}`}
                                fill
                                sizes="32px"
                                className="object-cover object-top"
                              />
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ) : activeProject.links.demo ? (
                  /* Browser Chrome Specimen for Live Web Platforms */
                  <div className="mt-4 rounded-xl border border-white/[0.1] bg-[#050608] overflow-hidden font-mono">
                    <div className="px-3.5 py-2 border-b border-white/[0.08] bg-[#0B0E14] flex items-center justify-between gap-2 text-[10px]">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-white/20" />
                        <span className="w-2 h-2 rounded-full bg-white/20" />
                        <span className="w-2 h-2 rounded-full bg-accent-android/70" />
                      </div>
                      <div className="px-3 py-0.5 rounded bg-white/[0.04] border border-white/[0.08] text-white/80 inline-flex items-center gap-1.5 truncate">
                        <Globe className="w-3 h-3 text-accent-android flex-shrink-0" />
                        <span className="truncate">{activeProject.links.demo.replace("https://", "")}</span>
                      </div>
                      <a
                        href={activeProject.links.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-accent-android hover:underline flex-shrink-0"
                      >
                        Open ↗
                      </a>
                    </div>
                    <div className="p-4 grid grid-cols-2 gap-3.5">
                      {activeProject.keyMetrics.slice(0, 4).map((metric) => (
                        <div key={metric.label}>
                          <div className="text-[10px] text-typography-faint uppercase">{metric.label}</div>
                          <div className="text-xs sm:text-sm font-bold text-white mt-0.5 tabular-mono">
                            {metric.value}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="mt-4 p-4 rounded-lg border border-white/[0.08] bg-[#050608] font-mono">
                    <div className="flex items-center justify-between text-[10px] text-typography-faint pb-2.5 border-b border-white/[0.06] mb-3">
                      <span>ARCHITECTURE &amp; BENCHMARK METRICS</span>
                      <span style={{ color: activeProject.accentColor || "#38BDF8" }}>VERIFIED SPEC</span>
                    </div>
                    <div className="grid grid-cols-2 gap-3.5">
                      {activeProject.keyMetrics.slice(0, 4).map((metric) => (
                        <div key={metric.label}>
                          <div className="text-[10px] text-typography-faint uppercase">{metric.label}</div>
                          <div className="text-xs sm:text-sm font-bold text-white mt-0.5 tabular-mono">
                            {metric.value}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Full Untruncated Engineering Breakdown */}
                <div className="mt-4 space-y-3">
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-wider text-typography-faint">
                      Problem
                    </div>
                    <p className="text-xs sm:text-sm text-typography-muted font-sans leading-relaxed mt-1">
                      {activeProject.problem}
                    </p>
                  </div>

                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-wider text-typography-faint">
                      How I Built It
                    </div>
                    <p className="text-xs sm:text-sm text-white/90 font-sans leading-relaxed mt-1">
                      {activeProject.solution}
                    </p>
                  </div>

                  {activeProject.highlights.length > 0 && (
                    <ul className="pt-2 space-y-1.5 text-xs text-typography-muted">
                      {activeProject.highlights.slice(0, 3).map((hl) => (
                        <li key={hl} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-accent-android flex-shrink-0 mt-0.5" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Tech Stack */}
                <div className="mt-4 pt-3 border-t border-white/[0.06] flex flex-wrap gap-1.5 text-[10px] font-mono text-slate-300">
                  {activeProject.techStack.slice(0, 5).map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.07]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="mt-5 pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
                <Magnetic strength={0.18}>
                  <Link
                    href={`/projects/${activeProject.id}`}
                    data-cursor="OPEN CASE STUDY"
                    onClick={() => proceduralAudio.tick()}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#F4F4F5] hover:bg-white text-[#050608] font-mono font-bold text-xs uppercase tracking-wider transition-transform hover:-translate-y-0.5"
                  >
                    <span>Full Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </Magnetic>

                <div className="flex flex-wrap items-center gap-2">
                  {activeProject.links.demo && (
                    <a
                      href={activeProject.links.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-accent-android/30 hover:border-accent-android text-xs font-mono text-accent-android transition-colors"
                    >
                      <ArrowUpRight className="w-3.5 h-3.5" />
                      <span>Live Site</span>
                    </a>
                  )}
                  {activeProject.links.github && (
                    <a
                      href={activeProject.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-white/10 hover:border-white/30 text-xs font-mono text-typography-muted hover:text-white transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>Repo</span>
                    </a>
                  )}
                  {activeProject.links.playStore && (
                    <a
                      href={activeProject.links.playStore}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-accent-android/30 hover:border-accent-android text-xs font-mono text-accent-android transition-colors"
                    >
                      <Play className="w-3 h-3 fill-current" />
                      <span>Google Play</span>
                    </a>
                  )}
                </div>
              </div>
            </SpotlightCard>
          </div>
        )}
      </div>

      {/* Bottom Archive Gateway */}
      <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs font-mono">
        <span className="text-typography-faint">
          Showing 09 featured works from {PROJECTS.length} documented projects (including ArthNirnay, GridCare, SkyCanvas &amp; Quantum Optimization Suite).
        </span>
        <div className="flex flex-wrap items-center gap-4">
          <Link
            href="/lab"
            onClick={() => proceduralAudio.tick()}
            className="inline-flex items-center gap-1.5 text-sky-400 hover:underline"
          >
            <span>Explore Interactive R&amp;D Lab</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            href="/projects"
            onClick={() => proceduralAudio.tick()}
            className="inline-flex items-center gap-1.5 text-accent-android hover:underline"
          >
            <span>Full Catalog ({PROJECTS.length})</span>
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
