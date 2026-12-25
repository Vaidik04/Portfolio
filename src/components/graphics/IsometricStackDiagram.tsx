"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { proceduralAudio } from "@/lib/proceduralAudio";

export interface IsoLayerSpec {
  id: number;
  label: string;
  name: string;
  tech: string;
  accent: string;
}

interface IsometricStackDiagramProps {
  layers: IsoLayerSpec[];
  focusedLayer: number | null;
  exploded: boolean;
  onSelectLayer: (id: number | null) => void;
}

/**
 * Interactive Isometric 5-Slab Architectural Blueprint Diagram.
 * Visually separates Compose UI, StateFlow/UDF, Room SQLite, SQLCipher AES-256,
 * and StrongBox Hardware TEE with animated vertical data conduits.
 */
export const IsometricStackDiagram: React.FC<IsometricStackDiagramProps> = ({
  layers,
  focusedLayer,
  exploded,
  onSelectLayer,
}) => {
  const shouldReduceMotion = useReducedMotion();

  // Render bottom-to-top (layer 5 at bottom, layer 1 on top) so paint order overlaps correctly
  const ordered = [...layers].sort((a, b) => b.id - a.id);

  const cx = 300;
  const baseBottomY = exploded ? 360 : 300;
  const stepY = exploded ? 60 : 32;
  const halfW = 148;
  const halfH = 44;
  const thickness = 11;

  return (
    <div className="relative w-full rounded-2xl bg-[#070C15] border border-[rgba(145,161,181,0.16)] overflow-hidden tech-frame specular-edge p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2 text-[10px] font-mono uppercase tracking-widest">
        <span className="text-[#39D0BD] inline-flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#39D0BD]" />
          <span>Interactive Isometric Stack Projection</span>
        </span>
        <span className="text-[#687B92]">
          {exploded ? "Mode: Exploded Inspection" : "Mode: Assembled · Click Slab"}
        </span>
      </div>

      {/* Mobile Touch-Friendly Stacked Layer Blueprint (< sm) */}
      <div className="sm:hidden space-y-2 mt-2">
        {layers.map((layer) => {
          const isFocused = focusedLayer === layer.id;
          return (
            <button
              key={layer.id}
              type="button"
              onClick={() => {
                proceduralAudio.tick();
                onSelectLayer(isFocused ? null : layer.id);
              }}
              className="w-full p-3 rounded-xl border text-left transition-colors cursor-pointer active:scale-[0.99] flex items-center justify-between gap-3"
              style={{
                backgroundColor: isFocused ? "#132238" : "#0C1524",
                borderColor: isFocused ? layer.accent : "rgba(145,161,181,0.18)",
              }}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                  style={{ backgroundColor: layer.accent }}
                />
                <div className="min-w-0">
                  <div className="text-[11px] font-mono font-bold text-[#F1F5F9] truncate">
                    0{layer.id} · {layer.name}
                  </div>
                  <div
                    className="text-[10px] font-mono truncate"
                    style={{ color: layer.accent }}
                  >
                    {layer.tech}
                  </div>
                </div>
              </div>
              <span className="text-[10px] font-mono text-[#91A1B5] flex-shrink-0">
                {isFocused ? "Active" : "Tap"}
              </span>
            </button>
          );
        })}
      </div>

      {/* Tablet / Desktop Isometric 5-Slab Projection */}
      <svg
        viewBox="0 0 600 415"
        fill="none"
        className="hidden sm:block w-full max-w-[680px] mx-auto h-auto select-none"
        role="img"
        aria-label="Interactive isometric 5-layer Android architecture stack"
      >
        <defs>
          <radialGradient id="isoFloorGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(57,208,189,0.22)" />
            <stop offset="100%" stopColor="rgba(57,208,189,0)" />
          </radialGradient>
        </defs>

        {/* Ground Shadow & Calibration Ellipse */}
        <ellipse
          cx={cx}
          cy="380"
          rx="185"
          ry="30"
          fill="url(#isoFloorGlow)"
        />
        <ellipse
          cx={cx}
          cy="380"
          rx="165"
          ry="26"
          stroke="rgba(145,161,181,0.18)"
          strokeWidth="1"
          strokeDasharray="4 6"
        />

        {/* Vertical Inter-Layer Data Conduit Axes */}
        <line
          x1={cx - 60}
          y1={baseBottomY - stepY * 4}
          x2={cx - 60}
          y2={baseBottomY + 8}
          stroke="rgba(57,208,189,0.22)"
          strokeWidth="1"
          strokeDasharray="3 5"
        />
        <line
          x1={cx + 60}
          y1={baseBottomY - stepY * 4}
          x2={cx + 60}
          y2={baseBottomY + 8}
          stroke="rgba(101,207,229,0.22)"
          strokeWidth="1"
          strokeDasharray="3 5"
        />

        {/* Animated Data Packets Ascending & Descending Through Stack */}
        {!shouldReduceMotion && (
          <>
            <motion.circle
              r="3"
              fill="#39D0BD"
              cx={cx - 60}
              cy={baseBottomY}
              initial={{ cy: baseBottomY, opacity: 0 }}
              animate={{
                cy: [baseBottomY, baseBottomY - stepY * 4],
                opacity: [0, 1, 1, 0],
              }}
              transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.circle
              r="3"
              fill="#F0A35D"
              cx={cx + 60}
              cy={baseBottomY - stepY * 4}
              initial={{ cy: baseBottomY - stepY * 4, opacity: 0 }}
              animate={{
                cy: [baseBottomY - stepY * 4, baseBottomY],
                opacity: [0, 1, 1, 0],
              }}
              transition={{ duration: 2.9, repeat: Infinity, delay: 0.9, ease: "easeInOut" }}
            />
          </>
        )}

        {/* 5 Isometric Slabs */}
        {ordered.map((layer) => {
          const stackIdx = 5 - layer.id; // 0 = bottom (layer 5), 4 = top (layer 1)
          const centerY = baseBottomY - stackIdx * stepY;
          const isFocused = focusedLayer === layer.id;
          const isDimmed = focusedLayer !== null && !isFocused;

          const topPts = `${cx},${centerY - halfH} ${cx + halfW},${centerY} ${cx},${centerY + halfH} ${cx - halfW},${centerY}`;
          const leftPts = `${cx - halfW},${centerY} ${cx},${centerY + halfH} ${cx},${centerY + halfH + thickness} ${cx - halfW},${centerY + thickness}`;
          const rightPts = `${cx + halfW},${centerY} ${cx},${centerY + halfH} ${cx},${centerY + halfH + thickness} ${cx + halfW},${centerY + thickness}`;

          // Callout label anchor alternates neatly to right side
          const labelX = cx + halfW + 18;
          const labelY = centerY + 3;

          return (
            <motion.g
              key={layer.id}
              data-cursor="INSPECT"
              onClick={() => {
                proceduralAudio.tick();
                onSelectLayer(isFocused ? null : layer.id);
              }}
              animate={{
                y: isFocused ? -7 : 0,
                opacity: isDimmed ? 0.36 : 1,
              }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 280, damping: 24 }
              }
              className="cursor-pointer group"
            >
              {/* Slab Side Extrusions */}
              <polygon
                points={leftPts}
                fill="#0C1524"
                stroke={layer.accent}
                strokeOpacity={isFocused ? 0.85 : 0.38}
                strokeWidth={isFocused ? 1.4 : 0.9}
              />
              <polygon
                points={rightPts}
                fill="#132238"
                stroke={layer.accent}
                strokeOpacity={isFocused ? 0.95 : 0.45}
                strokeWidth={isFocused ? 1.4 : 0.9}
              />
              {/* Slab Top Face */}
              <polygon
                points={topPts}
                fill={isFocused ? "#1A2A40" : "#0C1524"}
                fillOpacity={isFocused ? 0.94 : 0.84}
                stroke={layer.accent}
                strokeOpacity={isFocused ? 1 : 0.55}
                strokeWidth={isFocused ? 1.8 : 1.1}
              />
              {/* Subtle Inner Specular Diamond */}
              <polygon
                points={`${cx},${centerY - halfH + 8} ${cx + halfW - 26},${centerY} ${cx},${centerY + halfH - 8} ${cx - halfW + 26},${centerY}`}
                fill="none"
                stroke={layer.accent}
                strokeOpacity={isFocused ? 0.4 : 0.14}
                strokeWidth="0.9"
                strokeDasharray="3 4"
              />

              {/* Center Layer ID Badge */}
              <text
                x={cx}
                y={centerY + 4}
                textAnchor="middle"
                fill={isFocused ? "#F1F5F9" : layer.accent}
                fontSize="11"
                fontWeight="700"
                fontFamily="var(--font-mono), monospace"
                letterSpacing="1.2"
              >
                0{layer.id} · {layer.name.split(" ")[0].toUpperCase()}
              </text>

              {/* Right Callout Connector Line + Label */}
              <line
                x1={cx + halfW + 2}
                y1={centerY}
                x2={labelX - 4}
                y2={centerY}
                stroke={layer.accent}
                strokeOpacity={isFocused ? 0.95 : 0.4}
                strokeWidth="1"
              />
              <circle
                cx={cx + halfW + 2}
                cy={centerY}
                r="2.2"
                fill={layer.accent}
              />
              <text
                x={labelX}
                y={labelY - 2}
                fill={isFocused ? "#F1F5F9" : "#91A1B5"}
                fontSize="10"
                fontWeight={isFocused ? "700" : "500"}
                fontFamily="var(--font-mono), monospace"
              >
                {layer.label}
              </text>
              <text
                x={labelX}
                y={labelY + 10}
                fill={layer.accent}
                fillOpacity={isFocused ? 1 : 0.72}
                fontSize="8.5"
                fontFamily="var(--font-mono), monospace"
              >
                {layer.tech.split("·")[0].trim()}
              </text>
            </motion.g>
          );
        })}
      </svg>
    </div>
  );
};
