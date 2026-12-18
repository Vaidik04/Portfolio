"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Search,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  ArrowUpRight,
  FileCode,
  ShieldCheck,
} from "lucide-react";
import {
  ATLAS_EDGES,
  ATLAS_NODES,
  ATLAS_TERRITORIES,
  type AtlasNode,
  type AtlasTerritoryId,
} from "@/data/atlas";
import { Badge } from "@/components/ds/Badge";
import { Card } from "@/components/ds/Card";
import { Button } from "@/components/ds/Button";

export const EngineeringAtlasMap: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [selectedId, setSelectedId] = useState<string>("mvvm");
  const [territoryFilter, setTerritoryFilter] = useState<AtlasTerritoryId | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [zoom, setZoom] = useState(1);

  const selectedNode = useMemo(
    () => ATLAS_NODES.find((n) => n.id === selectedId) || ATLAS_NODES[0],
    [selectedId]
  );

  const connectedIds = useMemo(() => {
    const set = new Set<string>([selectedNode.id]);
    ATLAS_EDGES.forEach((edge) => {
      if (edge.from === selectedNode.id) set.add(edge.to);
      if (edge.to === selectedNode.id) set.add(edge.from);
    });
    return set;
  }, [selectedNode.id]);

  const filteredNodes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ATLAS_NODES.filter((n) => {
      const matchTerritory = territoryFilter === "all" || n.territory === territoryFilter;
      const matchSearch =
        !q ||
        n.label.toLowerCase().includes(q) ||
        n.description.toLowerCase().includes(q) ||
        n.practicalUse.toLowerCase().includes(q);
      return matchTerritory && matchSearch;
    });
  }, [territoryFilter, searchQuery]);

  const getTerritoryAccent = (tId: AtlasTerritoryId) =>
    ATLAS_TERRITORIES.find((t) => t.id === tId)?.accent || "#39D0BD";

  const resetAtlas = () => {
    setTerritoryFilter("all");
    setSearchQuery("");
    setZoom(1);
    setSelectedId("mvvm");
  };

  return (
    <div className="space-y-5">
      {/* Atlas Toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 p-4 rounded-2xl bg-[#0C1524] border border-[#91A1B5]/15">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setTerritoryFilter("all")}
            className={`px-3 py-1.5 rounded-full text-[11px] font-mono transition-colors cursor-pointer ${
              territoryFilter === "all"
                ? "bg-[#39D0BD] text-[#070C15] font-bold"
                : "bg-[#132238] text-[#91A1B5] hover:text-[#F1F5F9]"
            }`}
          >
            All Territories
          </button>
          {ATLAS_TERRITORIES.map((t) => {
            const active = territoryFilter === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTerritoryFilter(t.id)}
                style={active ? { backgroundColor: t.accent, color: "#070C15" } : undefined}
                className={`px-3 py-1.5 rounded-full text-[11px] font-mono transition-colors cursor-pointer ${
                  active ? "font-bold" : "bg-[#132238] text-[#91A1B5] hover:text-[#F1F5F9]"
                }`}
              >
                {t.name}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative flex-1 sm:w-52">
            <Search className="w-3.5 h-3.5 text-[#91A1B5] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search node or tech..."
              aria-label="Search Engineering Atlas"
              className="w-full pl-8 pr-3 py-1.5 rounded-full bg-[#070C15] border border-[#91A1B5]/20 focus:border-[#39D0BD] text-xs font-mono text-[#F1F5F9] placeholder:text-[#687B92] focus:outline-none"
            />
          </div>

          <div className="hidden md:flex items-center gap-1 bg-[#070C15] p-1 rounded-full border border-[#91A1B5]/20">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.8, Number((z - 0.1).toFixed(2))))}
              aria-label="Zoom out Atlas"
              className="p-1.5 rounded-full text-[#91A1B5] hover:text-[#F1F5F9] cursor-pointer"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="text-[10px] font-mono text-[#91A1B5] px-1 tabular-mono">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.3, Number((z + 0.1).toFixed(2))))}
              aria-label="Zoom in Atlas"
              className="p-1.5 rounded-full text-[#91A1B5] hover:text-[#F1F5F9] cursor-pointer"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
          </div>

          <Button variant="outline" size="xs" onClick={resetAtlas} leadingIcon={<RotateCcw className="w-3 h-3" />}>
            Reset
          </Button>
        </div>
      </div>

      {/* Main Split: Interactive SVG Map (Desktop/Tablet) + Searchable Node List (Mobile) + Detail Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left 7 Cols: Interactive SVG Knowledge Map */}
        <Card variant="technical" className="lg:col-span-7 p-3 sm:p-4">
          {/* Desktop/Tablet SVG Graph */}
          <div className="hidden md:block overflow-hidden rounded-xl bg-[#070C15] border border-[#91A1B5]/12 relative">
            <svg
              viewBox="0 0 920 470"
              className="w-full h-[410px] transition-transform duration-200 origin-center"
              style={{ transform: `scale(${zoom})` }}
              role="img"
              aria-label="Interactive Engineering Atlas connecting territories, architectures, and products"
            >
              <defs>
                <pattern id="atlasGrid" width="32" height="32" patternUnits="userSpaceOnUse">
                  <path
                    d="M 32 0 L 0 0 0 32"
                    fill="none"
                    stroke="rgba(145,161,181,0.07)"
                    strokeWidth="1"
                  />
                </pattern>
              </defs>
              <rect width="920" height="470" fill="url(#atlasGrid)" />

              {/* TRACE Connected Paths */}
              {ATLAS_EDGES.map((edge) => {
                const a = ATLAS_NODES.find((n) => n.id === edge.from);
                const b = ATLAS_NODES.find((n) => n.id === edge.to);
                if (!a || !b) return null;
                const isActiveEdge =
                  edge.from === selectedNode.id || edge.to === selectedNode.id;

                return (
                  <g key={`${edge.from}-${edge.to}`}>
                    <line
                      x1={a.x}
                      y1={a.y}
                      x2={b.x}
                      y2={b.y}
                      stroke={isActiveEdge ? "#39D0BD" : "rgba(145,161,181,0.2)"}
                      strokeWidth={isActiveEdge ? 2.2 : 1}
                      strokeDasharray={isActiveEdge ? "6 4" : undefined}
                    />
                    {isActiveEdge && !shouldReduceMotion && (
                      <motion.circle
                        r="3.5"
                        fill="#65CFE5"
                        initial={{ cx: a.x, cy: a.y }}
                        animate={{ cx: b.x, cy: b.y }}
                        transition={{ duration: 1.4, repeat: Infinity, ease: "linear" }}
                      />
                    )}
                  </g>
                );
              })}

              {/* Territory Nodes */}
              {ATLAS_NODES.map((node: AtlasNode) => {
                const isVisible = filteredNodes.some((f) => f.id === node.id);
                const isSelected = node.id === selectedNode.id;
                const isConnected = connectedIds.has(node.id);
                const accent = getTerritoryAccent(node.territory);

                return (
                  <g
                    key={node.id}
                    transform={`translate(${node.x}, ${node.y})`}
                    onClick={() => setSelectedId(node.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedId(node.id);
                      }
                    }}
                    tabIndex={0}
                    role="button"
                    aria-pressed={isSelected}
                    aria-label={`${node.label} (${node.territory})`}
                    className="cursor-pointer focus:outline-none"
                    style={{ opacity: isVisible ? (isConnected ? 1 : 0.48) : 0.15 }}
                  >
                    <rect
                      x="-78"
                      y="-24"
                      width="156"
                      height="48"
                      rx="10"
                      fill={isSelected ? "#132238" : "#0C1524"}
                      stroke={isSelected ? accent : isConnected ? `${accent}88` : "rgba(145,161,181,0.25)"}
                      strokeWidth={isSelected ? 2 : 1}
                    />
                    <circle cx="-62" cy="0" r="4" fill={accent} />
                    <text
                      x="-50"
                      y="-3"
                      fill="#F1F5F9"
                      fontSize="10.5"
                      fontFamily="var(--font-mono), monospace"
                      fontWeight={isSelected ? "700" : "500"}
                    >
                      {node.label.length > 20 ? `${node.label.slice(0, 19)}…` : node.label}
                    </text>
                    <text
                      x="-50"
                      y="11"
                      fill="#91A1B5"
                      fontSize="8.5"
                      fontFamily="var(--font-mono), monospace"
                    >
                      {node.kind.toUpperCase()}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Mobile Accessible Connected List Alternative */}
          <div className="md:hidden space-y-2">
            {filteredNodes.length === 0 ? (
              <div className="p-6 text-center text-xs font-mono text-[#91A1B5]">
                No nodes match &ldquo;{searchQuery}&rdquo;. Click Reset to restore all territories.
              </div>
            ) : (
              filteredNodes.map((node) => {
                const isSelected = node.id === selectedNode.id;
                const accent = getTerritoryAccent(node.territory);
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedId(node.id)}
                    className={`w-full text-left p-3 rounded-xl border transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                      isSelected
                        ? "bg-[#132238] border-[#39D0BD]"
                        : "bg-[#0C1524] border-[#91A1B5]/15"
                    }`}
                  >
                    <div>
                      <div className="text-xs font-mono font-bold text-[#F1F5F9]">{node.label}</div>
                      <div className="text-[10px] font-mono text-[#91A1B5] mt-0.5">
                        {node.territory} · {node.kind}
                      </div>
                    </div>
                    <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: accent }} />
                  </button>
                );
              })
            )}
          </div>
        </Card>

        {/* Right 5 Cols: TRACE Selected-Node Detail Inspector */}
        <Card variant="elevated" className="lg:col-span-5 p-5 sm:p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedNode.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-4"
            >
          <div className="flex items-center justify-between gap-2">
            <Badge accentColor={getTerritoryAccent(selectedNode.territory)}>
              {selectedNode.territory}
            </Badge>
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#91A1B5]">
              {selectedNode.kind}
            </span>
          </div>

          <div>
            <h3 className="text-xl font-heading font-bold text-[#F1F5F9]">{selectedNode.label}</h3>
            <p className="mt-2 text-xs sm:text-sm text-[#91A1B5] font-sans leading-relaxed">
              {selectedNode.description}
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#070C15] border border-[#91A1B5]/15">
            <div className="text-[10px] font-mono uppercase tracking-wider text-[#39D0BD] mb-1">
              Practical Engineering Use
            </div>
            <p className="text-xs text-[#F1F5F9] font-sans leading-relaxed">
              {selectedNode.practicalUse}
            </p>
          </div>

          {selectedNode.sourceFile && (
            <div className="flex items-center gap-2 text-xs font-mono text-[#65CFE5]">
              <FileCode className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Source Reference: {selectedNode.sourceFile}</span>
            </div>
          )}

          <div>
            <div className="text-[10px] font-mono uppercase tracking-wider text-[#91A1B5] mb-2">
              Connected Systems &amp; Projects
            </div>
            <div className="flex flex-wrap gap-2">
              {selectedNode.relatedProjects.map((pid) => (
                <Link
                  key={pid}
                  href={`/projects/${pid}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0C1524] border border-[#91A1B5]/20 hover:border-[#39D0BD] text-xs font-mono text-[#F1F5F9] transition-colors"
                >
                  <span>{pid}</span>
                  <ArrowUpRight className="w-3 h-3 text-[#39D0BD]" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>

          {selectedNode.evidenceId && (
            <div className="pt-3 border-t border-[#91A1B5]/15 flex items-center justify-between text-xs font-mono">
              <span className="inline-flex items-center gap-1.5 text-[#39D0BD]">
                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Linked Evidence Record: {selectedNode.evidenceId}</span>
              </span>
            </div>
          )}
            </motion.div>
          </AnimatePresence>
        </Card>
      </div>
    </div>
  );
};
