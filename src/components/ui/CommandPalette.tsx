"use client";

import React, { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useWorldStore } from "@/store/useWorldStore";
import { proceduralAudio } from "@/lib/proceduralAudio";
import { PROJECTS } from "@/data/projects";
import { CERTIFICATES } from "@/data/certificates";
import { ATLAS_NODES } from "@/data/atlas";
import {
  Search,
  Sparkles,
  Layers,
  Award,
  Cpu,
  Mail,
  Play,
  X,
  ShieldCheck,
  GitBranch,
  FlaskConical,
  BookOpen,
  Terminal,
  Compass,
  Code2,
} from "lucide-react";

const PAGE_ENTRIES = [
  { label: "00 // Engineering Atlas", path: "/atlas", icon: Compass, color: "text-[#39D0BD]" },
  { label: "01 // Home & Overview", path: "/", icon: Sparkles, color: "text-[#39D0BD]" },
  { label: "02 // Selected Works & Apps", path: "/projects", icon: Layers, color: "text-[#65CFE5]" },
  { label: "03 // Systems Architecture", path: "/architecture", icon: GitBranch, color: "text-[#79A9ED]" },
  { label: "04 // AI & Systems Lab", path: "/lab", icon: FlaskConical, color: "text-[#65CFE5]" },
  { label: "05 // Live Math & Cipher Proof", path: "/proof", icon: Cpu, color: "text-[#F0A35D]" },
  { label: "06 // About Vaidik & Experience", path: "/about", icon: BookOpen, color: "text-[#91A1B5]" },
  { label: "07 // Verified IIT Credentials", path: "/credentials", icon: Award, color: "text-[#65CFE5]" },
  { label: "08 // Direct Contact", path: "/contact", icon: Mail, color: "text-[#39D0BD]" },
  { label: "09 // Engineering Stack", path: "/skills", icon: Code2, color: "text-[#D6B56E]" },
];

export const CommandPalette: React.FC = () => {
  const { paletteOpen, setPaletteOpen, openTerminal } = useWorldStore();
  const [query, setQuery] = useState("");
  const router = useRouter();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isEditable =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable);

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        if (isEditable && !paletteOpen) return;
        e.preventDefault();
        proceduralAudio.tick();
        setPaletteOpen(!paletteOpen);
      }
      if (e.key === "Escape" && paletteOpen) {
        e.preventDefault();
        setPaletteOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [paletteOpen, setPaletteOpen]);

  const q = query.toLowerCase().trim();

  const filteredPages = useMemo(
    () =>
      q
        ? PAGE_ENTRIES.filter(
            (p) => p.label.toLowerCase().includes(q) || p.path.toLowerCase().includes(q)
          )
        : PAGE_ENTRIES,
    [q]
  );

  const filteredAtlasNodes = useMemo(
    () =>
      q
        ? ATLAS_NODES.filter(
            (n) =>
              n.label.toLowerCase().includes(q) ||
              n.description.toLowerCase().includes(q) ||
              n.territory.toLowerCase().includes(q)
          )
        : [],
    [q]
  );

  const filteredProjects = useMemo(
    () =>
      PROJECTS.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.tagline.toLowerCase().includes(q) ||
          p.techStack.some((t) => t.toLowerCase().includes(q))
      ),
    [q]
  );

  const filteredCerts = useMemo(
    () =>
      CERTIFICATES.filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.issuer.toLowerCase().includes(q) ||
          c.skillsLearned.some((s) => s.toLowerCase().includes(q))
      ),
    [q]
  );

  const navigateToPage = (path: string) => {
    proceduralAudio.tick();
    setPaletteOpen(false);
    setQuery("");
    router.push(path);
  };

  const hasAnyResults =
    filteredPages.length > 0 ||
    filteredAtlasNodes.length > 0 ||
    filteredProjects.length > 0 ||
    filteredCerts.length > 0;

  return (
    <AnimatePresence>
      {paletteOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          onClick={() => setPaletteOpen(false)}
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.16 }}
          className="fixed inset-0 z-[120] flex items-start justify-center pt-16 sm:pt-24 px-3 sm:px-4 bg-[#070C15]/85 backdrop-blur-xl font-mono"
        >
          <motion.div
            onClick={(e) => e.stopPropagation()}
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: -8 }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { type: "spring", stiffness: 400, damping: 32 }
            }
            className="relative w-full max-w-xl rounded-2xl bg-[#0C1524] border border-[rgba(145,161,181,0.22)] shadow-[0_24px_80px_rgba(0,0,0,0.85)] overflow-hidden flex flex-col max-h-[82vh] sm:max-h-[560px]"
          >
        {/* Search Input Bar */}
        <div className="flex items-center px-5 py-4 border-b border-[rgba(145,161,181,0.14)] gap-3 bg-[#132238]/60">
          <Search className="w-4 h-4 text-[#39D0BD] flex-shrink-0" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search portfolio pages, Atlas nodes, projects, and certificates"
            placeholder="Search Atlas, projects, architecture, IIT certs, pages..."
            className="flex-1 bg-transparent text-sm text-[#F1F5F9] focus:outline-none placeholder:text-[#708198] font-sans"
          />
          <button
            type="button"
            onClick={() => {
              proceduralAudio.tick();
              setPaletteOpen(false);
              openTerminal();
            }}
            className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-[rgba(145,161,181,0.18)] bg-[#0A1320] hover:border-[#65CFE5]/60 text-[10px] font-mono text-[#65CFE5] cursor-pointer transition-colors"
            title="Switch to CLI Shell (`)"
          >
            <Terminal className="w-3 h-3" />
            <span>CLI Shell</span>
          </button>
          <button
            type="button"
            onClick={() => setPaletteOpen(false)}
            aria-label="Close command palette"
            className="min-w-[32px] min-h-[32px] inline-flex items-center justify-center rounded-lg text-[#91A1B5] hover:text-[#F1F5F9] hover:bg-white/5 cursor-pointer transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results Body */}
        <div className="overflow-y-auto p-4 space-y-5 text-xs">
          {!hasAnyResults && (
            <div className="py-10 text-center space-y-2">
              <p className="text-sm font-sans text-[#91A1B5]">
                No matches found for &ldquo;{query}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => setQuery("")}
                className="text-xs font-mono text-[#39D0BD] hover:underline cursor-pointer"
              >
                Reset search
              </button>
            </div>
          )}

          {/* Quick Jump Navigation */}
          {filteredPages.length > 0 && (
            <div>
              <span className="text-[10px] text-[#708198] uppercase px-2 tracking-wider">
                Explore Pages &amp; Routes
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
                {filteredPages.map((page) => {
                  const Icon = page.icon;
                  return (
                    <button
                      key={page.path}
                      type="button"
                      onClick={() => navigateToPage(page.path)}
                      className="flex items-center gap-2.5 p-2.5 rounded-xl bg-[#0A1320]/60 hover:bg-[#1A2A40] text-left text-[#91A1B5] hover:text-[#F1F5F9] border border-[rgba(145,161,181,0.12)] hover:border-[#39D0BD]/40 transition-colors cursor-pointer"
                    >
                      <Icon className={`w-3.5 h-3.5 shrink-0 ${page.color}`} />
                      <span className="truncate">{page.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Engineering Atlas Nodes */}
          {filteredAtlasNodes.length > 0 && (
            <div>
              <span className="text-[10px] text-[#708198] uppercase px-2 tracking-wider">
                Engineering Atlas Nodes ({filteredAtlasNodes.length})
              </span>
              <div className="space-y-1.5 mt-2">
                {filteredAtlasNodes.slice(0, 4).map((node) => (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => navigateToPage("/atlas")}
                    className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-[#1A2A40] text-left group border border-transparent hover:border-[rgba(145,161,181,0.18)] transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Compass className="w-3.5 h-3.5 text-[#39D0BD] shrink-0" />
                      <span className="text-[#F1F5F9] font-semibold truncate group-hover:text-[#39D0BD]">
                        {node.label}
                      </span>
                      <span className="text-[#708198] truncate text-[11px] hidden sm:inline">
                        - {node.description}
                      </span>
                    </div>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-[#132238] text-[#91A1B5] uppercase shrink-0">
                      Atlas
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Filtered Projects */}
          {filteredProjects.length > 0 && (
            <div>
              <span className="text-[10px] text-[#708198] uppercase px-2 tracking-wider">
                Systems, AI &amp; Products ({filteredProjects.length})
              </span>
              <div className="space-y-1.5 mt-2">
                {filteredProjects.slice(0, 6).map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => navigateToPage(`/projects/${p.id}`)}
                    className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-[#1A2A40] text-left group border border-transparent hover:border-[rgba(145,161,181,0.18)] transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      {p.links.playStore ? (
                        <Play className="w-3.5 h-3.5 text-[#39D0BD] fill-current flex-shrink-0" />
                      ) : (
                        <ShieldCheck className="w-3.5 h-3.5 text-[#708198] flex-shrink-0" />
                      )}
                      <span className="text-[#F1F5F9] font-bold truncate group-hover:text-[#39D0BD]">
                        {p.name}
                      </span>
                      <span className="text-[#708198] truncate text-[11px] hidden sm:inline">
                        - {p.tagline}
                      </span>
                    </div>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-[#132238] text-[#91A1B5] font-bold uppercase shrink-0">
                      {p.badge}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Filtered Certifications */}
          {filteredCerts.length > 0 && (
            <div>
              <span className="text-[10px] text-[#708198] uppercase px-2 tracking-wider">
                IIT Certifications &amp; Honors ({filteredCerts.length})
              </span>
              <div className="space-y-1.5 mt-2">
                {filteredCerts.slice(0, 3).map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => navigateToPage("/credentials")}
                    className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-[#1A2A40] text-left group border border-transparent hover:border-[rgba(145,161,181,0.18)] transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Award className="w-3.5 h-3.5 text-[#65CFE5] flex-shrink-0" />
                      <span className="text-[#F1F5F9] font-bold truncate group-hover:text-[#65CFE5]">
                        {c.title}
                      </span>
                    </div>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-[#65CFE5]/10 text-[#65CFE5] font-bold shrink-0">
                      {c.badge || "Verified"}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
