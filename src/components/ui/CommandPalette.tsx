"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useWorldStore } from "@/store/useWorldStore";
import { proceduralAudio } from "@/lib/proceduralAudio";
import { PROJECTS } from "@/data/projects";
import { CERTIFICATES } from "@/data/certificates";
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
} from "lucide-react";

export const CommandPalette: React.FC = () => {
  const { paletteOpen, setPaletteOpen, openTerminal } = useWorldStore();
  const [query, setQuery] = useState("");
  const router = useRouter();

  // Toggle on Ctrl+K / Cmd+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        proceduralAudio.tick();
        setPaletteOpen(!paletteOpen);
      }
      if (e.key === "Escape" && paletteOpen) {
        setPaletteOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [paletteOpen, setPaletteOpen]);

  if (!paletteOpen) return null;

  const q = query.toLowerCase().trim();

  const filteredProjects = PROJECTS.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.tagline.toLowerCase().includes(q) ||
      p.techStack.some((t) => t.toLowerCase().includes(q))
  );

  const filteredCerts = CERTIFICATES.filter(
    (c) =>
      c.title.toLowerCase().includes(q) ||
      c.issuer.toLowerCase().includes(q) ||
      c.skillsLearned.some((s) => s.toLowerCase().includes(q))
  );

  const navigateToPage = (path: string) => {
    proceduralAudio.tick();
    setPaletteOpen(false);
    router.push(path);
  };

  return (
    <div className="fixed inset-0 z-[120] flex items-start justify-center pt-16 sm:pt-24 px-3 sm:px-4 bg-black/80 backdrop-blur-xl animate-fade-in font-mono">
      <div className="obsidian-glass-strong relative w-full max-w-xl rounded-2xl shadow-[0_0_80px_rgba(0,0,0,0.9)] overflow-hidden flex flex-col max-h-[82vh] sm:max-h-[540px]">
        {/* Search Input Bar */}
        <div className="flex items-center px-5 py-4 border-b border-white/[0.08] gap-3 bg-white/[0.02]">
          <Search className="w-4 h-4 text-accent-android flex-shrink-0" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects, architecture layers, IIT certs, pages..."
            className="flex-1 bg-transparent text-sm text-typography-primary focus:outline-none placeholder:text-typography-muted font-sans"
          />
          <button
            type="button"
            onClick={() => {
              proceduralAudio.tick();
              setPaletteOpen(false);
              openTerminal();
            }}
            className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-white/10 bg-white/[0.03] hover:border-sky-400/50 text-[10px] font-mono text-sky-400 cursor-pointer transition-colors"
            title="Switch to CLI Shell (`)"
          >
            <Terminal className="w-3 h-3" />
            <span>CLI Shell</span>
          </button>
          <button
            type="button"
            onClick={() => setPaletteOpen(false)}
            aria-label="Close command palette"
            className="text-typography-muted hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results Body */}
        <div className="overflow-y-auto p-4 space-y-4 text-xs">
          {/* Quick Jump Navigation */}
          <div>
            <span className="text-[10px] text-typography-muted uppercase px-2 tracking-wider">
              Explore Pages & Sections
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
              <button
                onClick={() => navigateToPage("/")}
                className="flex items-center gap-2 p-2.5 rounded-xl hover:bg-white/5 text-left text-typography-secondary hover:text-typography-primary border border-white/5"
              >
                <Sparkles className="w-3.5 h-3.5 text-accent-android" />
                <span>01 // Home & Overview</span>
              </button>

              <button
                onClick={() => navigateToPage("/projects")}
                className="flex items-center gap-2 p-2.5 rounded-xl hover:bg-white/5 text-left text-typography-secondary hover:text-typography-primary border border-white/5"
              >
                <Layers className="w-3.5 h-3.5 text-accent-cyan" />
                <span>02 // Selected Works & Apps</span>
              </button>

              <button
                onClick={() => navigateToPage("/architecture")}
                className="flex items-center gap-2 p-2.5 rounded-xl hover:bg-white/5 text-left text-typography-secondary hover:text-typography-primary border border-white/5"
              >
                <GitBranch className="w-3.5 h-3.5 text-accent-violet" />
                <span>03 // Systems Architecture</span>
              </button>

              <button
                onClick={() => navigateToPage("/lab")}
                className="flex items-center gap-2 p-2.5 rounded-xl hover:bg-white/5 text-left text-typography-secondary hover:text-typography-primary border border-white/5"
              >
                <FlaskConical className="w-3.5 h-3.5 text-accent-cyan" />
                <span>04 // AI & Systems Lab</span>
              </button>

              <button
                onClick={() => navigateToPage("/proof")}
                className="flex items-center gap-2 p-2.5 rounded-xl hover:bg-white/5 text-left text-typography-secondary hover:text-typography-primary border border-white/5"
              >
                <Cpu className="w-3.5 h-3.5 text-[#F5C26B]" />
                <span>05 // Live Math & Cipher Proof</span>
              </button>

              <button
                onClick={() => navigateToPage("/about")}
                className="flex items-center gap-2 p-2.5 rounded-xl hover:bg-white/5 text-left text-typography-secondary hover:text-typography-primary border border-white/5"
              >
                <BookOpen className="w-3.5 h-3.5 text-typography-secondary" />
                <span>06 // About Vaidik & Experience</span>
              </button>

              <button
                onClick={() => navigateToPage("/credentials")}
                className="flex items-center gap-2 p-2.5 rounded-xl hover:bg-white/5 text-left text-typography-secondary hover:text-typography-primary border border-white/5"
              >
                <Award className="w-3.5 h-3.5 text-accent-cyan" />
                <span>07 // Verified IIT Credentials</span>
              </button>

              <button
                onClick={() => navigateToPage("/contact")}
                className="flex items-center gap-2 p-2.5 rounded-xl hover:bg-white/5 text-left text-typography-secondary hover:text-typography-primary border border-white/5"
              >
                <Mail className="w-3.5 h-3.5 text-accent-android" />
                <span>08 // Direct Contact</span>
              </button>
            </div>
          </div>

          {/* Filtered Projects */}
          {filteredProjects.length > 0 && (
            <div>
              <span className="text-[10px] text-typography-muted uppercase px-2 tracking-wider">
                Systems, AI & Products ({filteredProjects.length})
              </span>
              <div className="space-y-1.5 mt-2">
                {filteredProjects.slice(0, 6).map((p) => (
                  <button
                    key={p.id}
                    onClick={() => {
                      setPaletteOpen(false);
                      router.push(`/projects/${p.id}`);
                    }}
                    className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-white/5 text-left group border border-transparent hover:border-white/10"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      {p.links.playStore ? (
                        <Play className="w-3.5 h-3.5 text-accent-android fill-current flex-shrink-0" />
                      ) : (
                        <ShieldCheck className="w-3.5 h-3.5 text-typography-muted flex-shrink-0" />
                      )}
                      <span className="text-typography-primary font-bold truncate group-hover:text-accent-android">
                        {p.name}
                      </span>
                      <span className="text-typography-muted truncate text-[11px] hidden sm:inline">
                        - {p.tagline}
                      </span>
                    </div>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-white/5 text-typography-muted font-bold uppercase">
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
              <span className="text-[10px] text-typography-muted uppercase px-2 tracking-wider">
                IIT Certifications & Honors ({filteredCerts.length})
              </span>
              <div className="space-y-1.5 mt-2">
                {filteredCerts.slice(0, 3).map((c) => (
                  <button
                    key={c.id}
                    onClick={() => navigateToPage("/credentials")}
                    className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-white/5 text-left group border border-transparent hover:border-white/10"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Award className="w-3.5 h-3.5 text-accent-cyan flex-shrink-0" />
                      <span className="text-typography-primary font-bold truncate group-hover:text-accent-cyan">
                        {c.title}
                      </span>
                    </div>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-accent-cyan/10 text-accent-cyan font-bold">
                      {c.badge || "Verified"}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
