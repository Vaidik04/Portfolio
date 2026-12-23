"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Play,
  Github,
  ArrowUpRight,
  ArrowLeft,
  LayoutGrid,
  List,
  Layers,
  Radio,
  Cpu,
  RotateCcw,
} from "lucide-react";
import { Navbar } from "@/components/navbar/Navbar";
import { FooterSection } from "@/sections/FooterSection";
import { PROJECTS } from "@/data/projects";
import { proceduralAudio } from "@/lib/proceduralAudio";
import {
  Badge,
  Button,
  MetricCard,
  Reveal,
  SearchInput,
  Tabs,
} from "@/components/ds";

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const shouldReduceMotion = useReducedMotion();

  const playStoreCount = useMemo(
    () => PROJECTS.filter((p) => Boolean(p.links.playStore)).length,
    []
  );
  const liveWebCount = useMemo(
    () => PROJECTS.filter((p) => Boolean(p.links.demo)).length,
    []
  );
  const aiCount = useMemo(
    () => PROJECTS.filter((p) => p.category === "ai").length,
    []
  );

  const categories = [
    { id: "all", label: "All", count: PROJECTS.length },
    { id: "playstore", label: "Google Play", count: playStoreCount },
    { id: "liveweb", label: "Live Web", count: liveWebCount },
    { id: "commercial", label: "Commercial", count: PROJECTS.filter((p) => p.category === "commercial").length },
    { id: "systems", label: "Systems", count: PROJECTS.filter((p) => p.category === "systems").length },
    { id: "ai", label: "Edge AI", count: aiCount },
    { id: "tools", label: "Dev Tools", count: PROJECTS.filter((p) => p.category === "tools").length },
  ];

  const filtered = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return PROJECTS.filter((p) => {
      let matchCat = true;
      if (selectedCategory === "playstore") {
        matchCat = Boolean(p.links.playStore);
      } else if (selectedCategory === "liveweb") {
        matchCat = Boolean(p.links.demo);
      } else if (selectedCategory !== "all") {
        matchCat = p.category === selectedCategory;
      }

      if (!q) return matchCat;
      const inName = p.name.toLowerCase().includes(q);
      const inTagline = p.tagline.toLowerCase().includes(q);
      const inTech = p.techStack.some((t) => t.toLowerCase().includes(q));
      const inProblem = p.problem.toLowerCase().includes(q);
      return matchCat && (inName || inTagline || inTech || inProblem);
    });
  }, [selectedCategory, searchQuery]);

  const resetFilters = () => {
    proceduralAudio.tick();
    setSearchQuery("");
    setSelectedCategory("all");
  };

  return (
    <div className="min-h-screen bg-[#070C15] text-[#F1F5F9] flex flex-col selection:bg-[#39D0BD] selection:text-[#070C15] relative">
      <Navbar />

      <main className="relative z-10 flex-1 max-w-6xl mx-auto px-4 sm:px-6 pt-24 sm:pt-28 pb-20 w-full">
        <Reveal>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-mono text-[#91A1B5] hover:text-[#39D0BD] transition-colors mb-6"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </Link>

          <div className="pb-8 border-b border-[rgba(145,161,181,0.15)]">
            <div className="text-[11px] font-mono uppercase tracking-widest text-[#39D0BD] mb-2">
              01 // Full Engineering Catalog
            </div>
            <h1 className="swiss-display font-heading font-bold text-[#F1F5F9]">
              Applications &amp; Systems
            </h1>
            <p className="text-[#91A1B5] text-sm sm:text-base max-w-2xl mt-3 font-sans leading-relaxed">
              Verified production Android applications on Google Play, air-gapped wireless mesh protocols, on-device vision systems, and deterministic financial software.
            </p>
          </div>
        </Reveal>

        {/* Animated KPI Summary Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 my-6">
          <MetricCard
            label="Canonical Builds"
            value={PROJECTS.length}
            numericValue={PROJECTS.length}
            helper="Documented in registry"
            accentColor="#39D0BD"
            icon={<Layers className="w-4 h-4" />}
          />
          <MetricCard
            label="Google Play"
            value={playStoreCount}
            numericValue={playStoreCount}
            helper="Published Android apps"
            accentColor="#F0A35D"
            icon={<Play className="w-4 h-4 fill-current" />}
          />
          <MetricCard
            label="Live Web"
            value={liveWebCount}
            numericValue={liveWebCount}
            helper="Deployed web platforms"
            accentColor="#65CFE5"
            icon={<Radio className="w-4 h-4" />}
          />
          <MetricCard
            label="Edge AI & ML"
            value={aiCount}
            numericValue={aiCount}
            helper="Vision & inference builds"
            accentColor="#79A9ED"
            icon={<Cpu className="w-4 h-4" />}
          />
        </div>

        {/* Filter & Search Toolbar (Wrapping Tabs — Zero Mobile Scroll Trap) */}
        <div className="flex flex-col gap-4 p-4 rounded-2xl bg-[#0C1524] border border-[rgba(145,161,181,0.16)] mb-6">
          <Tabs
            ariaLabel="Filter applications by category"
            variant="pill"
            value={selectedCategory}
            onChange={(val) => {
              proceduralAudio.tick();
              setSelectedCategory(val);
            }}
            options={categories}
          />

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-3 border-t border-[rgba(145,161,181,0.12)]">
            <div className="w-full sm:w-80">
              <SearchInput
                placeholder="Search projects or tech..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onClear={() => setSearchQuery("")}
                aria-label="Search applications and systems"
              />
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-3">
              <span className="text-xs font-mono text-[#91A1B5] tabular-nums">
                {filtered.length} / {PROJECTS.length} shown
              </span>
              <Tabs
                variant="segmented"
                ariaLabel="Toggle project layout view"
                value={viewMode}
                onChange={(val) => {
                  proceduralAudio.tick();
                  setViewMode(val);
                }}
                options={[
                  { id: "grid", label: "Grid", icon: <LayoutGrid className="w-3.5 h-3.5" /> },
                  { id: "list", label: "List", icon: <List className="w-3.5 h-3.5" /> },
                ]}
              />
            </div>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="p-10 rounded-2xl border border-[rgba(145,161,181,0.16)] bg-[#0C1524] text-center flex flex-col items-center gap-4">
            <p className="text-sm font-mono text-[#F1F5F9]">
              No projects matched &ldquo;{searchQuery || selectedCategory}&rdquo;.
            </p>
            <Button
              type="button"
              variant="primary"
              size="sm"
              onClick={resetFilters}
              leadingIcon={<RotateCcw className="w-3.5 h-3.5" />}
            >
              Reset Search &amp; Filters
            </Button>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            {viewMode === "grid" ? (
              <motion.div
                key="projects-grid"
                initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.22 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
              >
                {filtered.map((project, idx) => {
                  const hasPlayStore = Boolean(project.links.playStore);
                  const hasLiveDemo = Boolean(project.links.demo);
                  const accent = project.accentColor || (hasPlayStore ? "#39D0BD" : hasLiveDemo ? "#65CFE5" : "#91A1B5");
                  return (
                    <motion.div
                      key={project.id}
                      initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : { duration: 0.28, delay: Math.min(idx * 0.025, 0.24), ease: [0.16, 1, 0.3, 1] }
                      }
                      className="relative overflow-hidden p-5 rounded-2xl bg-[#0C1524] border border-[rgba(145,161,181,0.16)] card-telemetry-glow flex flex-col justify-between group"
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] opacity-60 group-hover:opacity-100 transition-opacity"
                        style={{
                          background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
                        }}
                      />

                      <div className="flex flex-col gap-3.5">
                        <div className="flex items-start justify-between gap-3">
                          <div className="w-11 h-11 rounded-xl bg-[#070C15] border border-[rgba(145,161,181,0.18)] p-1.5 flex items-center justify-center overflow-hidden flex-shrink-0 transition-transform duration-300 group-hover:scale-105">
                            <Image
                              src={project.icon}
                              alt={project.name}
                              width={36}
                              height={36}
                              className="w-full h-full object-contain"
                            />
                          </div>
                          <Badge
                            status={hasPlayStore ? "published" : hasLiveDemo ? "deployed" : "neutral"}
                            accentColor={hasPlayStore ? accent : undefined}
                          >
                            {project.badge}
                          </Badge>
                        </div>

                        <div>
                          <Link
                            href={`/projects/${project.id}`}
                            onClick={() => proceduralAudio.tick()}
                            className="text-base sm:text-lg font-heading font-bold text-[#F1F5F9] group-hover:text-[#39D0BD] transition-colors block"
                          >
                            {project.name}
                          </Link>
                          <p className="text-xs text-[#91A1B5] mt-1.5 line-clamp-2 leading-relaxed font-sans">
                            {project.tagline}
                          </p>
                        </div>

                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {project.techStack.slice(0, 3).map((t, i) => (
                            <span
                              key={i}
                              className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-[#132238] text-[#91A1B5] border border-[rgba(145,161,181,0.14)]"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="pt-4 mt-5 border-t border-[rgba(145,161,181,0.12)] flex items-center justify-between gap-2">
                        <span className="text-[11px] font-mono text-[#708198] tabular-nums">
                          {project.timeline}
                        </span>
                        <div className="flex items-center gap-1.5">
                          {project.links.playStore && (
                            <a
                              href={project.links.playStore}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-2 rounded-lg bg-[#132238] text-[#39D0BD] hover:bg-[#39D0BD]/20 transition-colors"
                              title="View on Google Play"
                              aria-label={`${project.name} on Google Play`}
                            >
                              <Play className="w-3.5 h-3.5 fill-current" />
                            </a>
                          )}
                          {project.links.demo && (
                            <a
                              href={project.links.demo}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-2 rounded-lg bg-[#132238] text-[#65CFE5] hover:bg-[#65CFE5]/20 transition-colors"
                              title="Visit Live Website"
                              aria-label={`${project.name} live website`}
                            >
                              <Radio className="w-3.5 h-3.5" />
                            </a>
                          )}
                          {project.links.github && (
                            <a
                              href={project.links.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-2 rounded-lg bg-[#132238] text-[#91A1B5] hover:text-[#F1F5F9] transition-colors"
                              title="Source Code"
                              aria-label={`${project.name} GitHub repository`}
                            >
                              <Github className="w-3.5 h-3.5" />
                            </a>
                          )}
                          <Link
                            href={`/projects/${project.id}`}
                            onClick={() => proceduralAudio.tick()}
                            className="p-2 rounded-lg bg-[#132238] text-[#91A1B5] hover:text-[#39D0BD] transition-colors"
                            title="Architecture & Case Study"
                            aria-label={`${project.name} case study`}
                          >
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            ) : (
              <motion.div
                key="projects-list"
                initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.22 }}
                className="flex flex-col divide-y divide-[rgba(145,161,181,0.12)] rounded-2xl border border-[rgba(145,161,181,0.16)] bg-[#0C1524] overflow-hidden"
              >
                {filtered.map((project) => (
                  <div
                    key={project.id}
                    className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#132238]/60 transition-colors"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-[#070C15] border border-[rgba(145,161,181,0.18)] p-1.5 flex-shrink-0 flex items-center justify-center">
                        <Image
                          src={project.icon}
                          alt={project.name}
                          width={32}
                          height={32}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div className="min-w-0">
                        <Link
                          href={`/projects/${project.id}`}
                          onClick={() => proceduralAudio.tick()}
                          className="font-heading font-bold text-sm text-[#F1F5F9] hover:text-[#39D0BD] transition-colors block truncate"
                        >
                          {project.name}
                        </Link>
                        <p className="text-xs text-[#91A1B5] line-clamp-1 font-sans">
                          {project.tagline}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 self-end sm:self-center flex-shrink-0">
                      <span className="text-xs font-mono text-[#708198] tabular-nums">
                        {project.timeline}
                      </span>
                      {project.links.playStore && (
                        <a
                          href={project.links.playStore}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-lg bg-[#132238] text-[#39D0BD] hover:bg-[#39D0BD]/20 transition-colors"
                          title="Google Play"
                        >
                          <Play className="w-3.5 h-3.5 fill-current" />
                        </a>
                      )}
                      {project.links.demo && (
                        <a
                          href={project.links.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-lg bg-[#132238] text-[#65CFE5] hover:bg-[#65CFE5]/20 transition-colors"
                          title="Visit Live Website"
                        >
                          <Radio className="w-3.5 h-3.5" />
                        </a>
                      )}
                      <Link
                        href={`/projects/${project.id}`}
                        onClick={() => proceduralAudio.tick()}
                        className="p-2 rounded-lg border border-[rgba(145,161,181,0.18)] hover:border-[#39D0BD] text-[#91A1B5] hover:text-[#39D0BD] transition-colors"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </main>

      <FooterSection />
    </div>
  );
}
