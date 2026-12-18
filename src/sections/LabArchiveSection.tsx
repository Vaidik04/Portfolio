"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Github, Play, ChevronRight, LayoutGrid, Table as TableIcon, RotateCcw } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { proceduralAudio } from "@/lib/proceduralAudio";
import { Badge, Button, SearchInput, Tabs } from "@/components/ds";

type CategoryFilter = "all" | "commercial" | "systems" | "ai" | "tools";

export const LabArchiveSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "table">("grid");
  const shouldReduceMotion = useReducedMotion();

  const categories: { id: CategoryFilter; label: string; count: number }[] = [
    { id: "all", label: "All Projects", count: PROJECTS.length },
    { id: "commercial", label: "Commercial Sovereign", count: PROJECTS.filter((p) => p.category === "commercial").length },
    { id: "systems", label: "Systems & Mesh", count: PROJECTS.filter((p) => p.category === "systems").length },
    { id: "ai", label: "Edge AI & Vision", count: PROJECTS.filter((p) => p.category === "ai").length },
    { id: "tools", label: "Developer Tools", count: PROJECTS.filter((p) => p.category === "tools").length },
  ];

  const filteredProjects = useMemo(() => {
    return PROJECTS.filter((project) => {
      const matchesCategory = activeCategory === "all" || project.category === activeCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        project.name.toLowerCase().includes(q) ||
        project.tagline.toLowerCase().includes(q) ||
        project.techStack.some((t) => t.toLowerCase().includes(q)) ||
        project.problem.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const resetFilters = () => {
    proceduralAudio.tick();
    setActiveCategory("all");
    setSearchQuery("");
  };

  return (
    <section
      id="lab"
      className="relative py-8 sm:py-10 w-full z-10 pointer-events-auto"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <p className="text-sm sm:text-base text-[#91A1B5] font-sans max-w-2xl">
          Production Android apps, local-first systems, edge AI, and developer tooling across {PROJECTS.length} documented builds.
        </p>

        <div className="flex items-center gap-2 text-xs font-mono text-[#91A1B5]">
          <Badge status="verified">
            {PROJECTS.length} Canonical Records
          </Badge>
          {filteredProjects.length !== PROJECTS.length && (
            <Badge status="deployed">
              Showing {filteredProjects.length}
            </Badge>
          )}
        </div>
      </div>

      {/* Control Bar: Categories + Search + View Mode */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 p-3.5 rounded-2xl bg-[#0C1524] border border-[rgba(145,161,181,0.16)] mb-8">
        <Tabs
          options={categories}
          value={activeCategory}
          onChange={(val) => {
            proceduralAudio.tick();
            setActiveCategory(val);
          }}
          ariaLabel="Filter R&D projects by category"
        />

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
          <div className="w-full sm:w-60">
            <SearchInput
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onClear={() => setSearchQuery("")}
              placeholder="Filter tech, keyword..."
              aria-label="Filter projects by keyword or technology"
            />
          </div>

          <Tabs
            variant="segmented"
            ariaLabel="Toggle view mode"
            value={viewMode}
            onChange={(val) => {
              proceduralAudio.tick();
              setViewMode(val);
            }}
            options={[
              { id: "grid", label: "Grid", icon: <LayoutGrid className="w-3.5 h-3.5" /> },
              { id: "table", label: "Table", icon: <TableIcon className="w-3.5 h-3.5" /> },
            ]}
          />
        </div>
      </div>

      {/* Empty State */}
      {filteredProjects.length === 0 ? (
        <div className="rounded-2xl border border-[rgba(145,161,181,0.16)] bg-[#0C1524] p-12 text-center flex flex-col items-center gap-4">
          <p className="text-sm font-sans text-[#91A1B5] max-w-md">
            No projects match the current filter criteria. Clear your search or switch back to all categories.
          </p>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={resetFilters}
            leadingIcon={<RotateCcw className="w-3.5 h-3.5" />}
          >
            Reset Filters
          </Button>
        </div>
      ) : (
        <AnimatePresence mode="wait">
          {viewMode === "grid" ? (
            <motion.div
              key="lab-grid"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.22 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              {filteredProjects.map((project, idx) => (
                <motion.div
                  key={project.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                  transition={
                    shouldReduceMotion
                      ? { duration: 0 }
                      : { duration: 0.28, delay: Math.min(idx * 0.025, 0.25), ease: [0.16, 1, 0.3, 1] }
                  }
                  className="group p-5 rounded-2xl bg-[#0C1524] border border-[rgba(145,161,181,0.14)] hover:border-[#39D0BD]/40 transition-colors duration-300 flex flex-col justify-between hover:shadow-[0_12px_36px_rgba(0,0,0,0.45)] relative overflow-hidden"
                >
              <div
                className="absolute top-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ backgroundColor: project.accentColor || "#39D0BD" }}
              />

              <div>
                <div className="flex items-center justify-between text-[11px] font-mono text-[#708198] mb-3">
                  <Badge status="neutral">{project.category}</Badge>
                  <span className="tabular-nums">{project.timeline.split(" - ")[0]}</span>
                </div>

                <h3 className="text-base font-heading font-bold text-[#F1F5F9] group-hover:text-[#39D0BD] transition-colors">
                  {project.name}
                </h3>

                <p className="text-xs text-[#91A1B5] font-sans leading-relaxed mt-2 line-clamp-2">
                  {project.tagline}
                </p>

                <p className="text-[11px] text-[#708198] font-sans leading-relaxed mt-2.5 line-clamp-2 border-l-2 border-[rgba(145,161,181,0.2)] pl-2.5">
                  {project.problem}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-[rgba(145,161,181,0.1)] flex flex-col gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.slice(0, 3).map((tech, i) => (
                    <span
                      key={i}
                      className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#132238] border border-[rgba(145,161,181,0.14)] text-[#91A1B5]"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 3 && (
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#132238] text-[#708198]">
                      +{project.techStack.length - 3}
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between pt-1">
                  <div className="flex items-center gap-2">
                    {project.links.playStore && (
                      <a
                        href={project.links.playStore}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg bg-[#132238] hover:bg-[#39D0BD]/20 text-[#91A1B5] hover:text-[#39D0BD] transition-colors"
                        title="Google Play Store"
                        aria-label={`${project.name} on Google Play`}
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                      </a>
                    )}
                    {project.links.github && (
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg bg-[#132238] hover:bg-[#1A2A40] text-[#91A1B5] hover:text-[#F1F5F9] transition-colors"
                        title="GitHub Repository"
                        aria-label={`${project.name} on GitHub`}
                      >
                        <Github className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>

                  <Link
                    href={`/projects/${project.id}`}
                    className="inline-flex items-center gap-1 text-xs font-mono text-[#65CFE5] hover:text-[#39D0BD] hover:underline"
                  >
                    <span>Read Blueprint</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      ) : (
        <motion.div
          key="lab-table"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
          transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.22 }}
          className="rounded-2xl border border-[rgba(145,161,181,0.16)] overflow-hidden bg-[#0C1524]"
        >
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-mono">
              <thead className="bg-[#132238] text-[#91A1B5] border-b border-[rgba(145,161,181,0.16)] uppercase text-[10px] tracking-wider">
                <tr>
                  <th className="py-3.5 px-4">Year</th>
                  <th className="py-3.5 px-4">Project</th>
                  <th className="py-3.5 px-4 hidden md:table-cell">Category</th>
                  <th className="py-3.5 px-4 hidden lg:table-cell">Primary Stack</th>
                  <th className="py-3.5 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[rgba(145,161,181,0.1)]">
                {filteredProjects.map((p) => (
                  <tr key={p.id} className="hover:bg-[#132238]/60 transition-colors group">
                    <td className="py-3.5 px-4 text-[#708198] whitespace-nowrap tabular-nums">
                      {p.timeline.split(" - ")[0]}
                    </td>
                    <td className="py-3.5 px-4">
                      <Link
                        href={`/projects/${p.id}`}
                        className="font-bold text-[#F1F5F9] group-hover:text-[#39D0BD] transition-colors block"
                      >
                        {p.name}
                      </Link>
                      <span className="text-[11px] font-sans text-[#91A1B5] line-clamp-1">
                        {p.tagline}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 hidden md:table-cell uppercase text-[10px] text-[#91A1B5]">
                      {p.category}
                    </td>
                    <td className="py-3.5 px-4 hidden lg:table-cell">
                      <div className="flex flex-wrap gap-1">
                        {p.techStack.slice(0, 3).map((t, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-0.5 rounded bg-[#132238] text-[10px] text-[#91A1B5]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <Link
                        href={`/projects/${p.id}`}
                        className="text-[#65CFE5] hover:text-[#39D0BD] hover:underline inline-flex items-center gap-1"
                      >
                        <span>Inspect</span>
                        <ChevronRight className="w-3 h-3" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      )}
        </AnimatePresence>
      )}
    </section>
  );
};
