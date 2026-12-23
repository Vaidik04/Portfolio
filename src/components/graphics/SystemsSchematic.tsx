"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

const BUS_PATHS = [
  {
    id: "bus-top",
    d: "M 40 120 H 260 L 310 170 H 540 L 580 130 H 840",
    color: "#39D0BD",
    delay: 0.1,
    duration: 5.5,
  },
  {
    id: "bus-mid",
    d: "M 180 420 H 420 L 470 370 H 710 L 760 420 H 1160",
    color: "#65CFE5",
    delay: 0.35,
    duration: 6.4,
  },
  {
    id: "bus-lower",
    d: "M 640 540 H 880 L 920 500 H 1180 L 1220 460",
    color: "#39D0BD",
    delay: 0.55,
    duration: 5.8,
  },
  {
    id: "bus-vert",
    d: "M 920 60 V 210 L 870 260 V 390",
    color: "#79A9ED",
    delay: 0.25,
    duration: 4.9,
  },
];

const NODES = [
  { x: 260, y: 120, color: "#39D0BD" },
  { x: 540, y: 170, color: "#39D0BD" },
  { x: 840, y: 130, color: "#65CFE5" },
  { x: 420, y: 420, color: "#65CFE5" },
  { x: 710, y: 370, color: "#39D0BD" },
  { x: 870, y: 260, color: "#79A9ED" },
  { x: 920, y: 500, color: "#39D0BD" },
];

export const SystemsSchematic: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden hidden md:block"
    >
      <svg
        viewBox="0 0 1280 680"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full opacity-[0.42]"
      >
        <defs>
          <linearGradient id="schemFade" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#39D0BD" stopOpacity="0.45" />
            <stop offset="55%" stopColor="#65CFE5" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#132238" stopOpacity="0.06" />
          </linearGradient>
        </defs>

        {/* Precision Axis Hairlines */}
        <line x1="0" y1="170" x2="1280" y2="170" stroke="rgba(145,161,181,0.06)" strokeWidth="1" />
        <line x1="0" y1="420" x2="1280" y2="420" stroke="rgba(145,161,181,0.06)" strokeWidth="1" />
        <line x1="870" y1="0" x2="870" y2="680" stroke="rgba(145,161,181,0.06)" strokeWidth="1" />

        {/* Architectural Corner Registration Marks */}
        <path d="M 28 52 V 28 H 52" stroke="rgba(57,208,189,0.28)" strokeWidth="1" />
        <path d="M 1252 52 V 28 H 1228" stroke="rgba(57,208,189,0.28)" strokeWidth="1" />
        <path d="M 28 628 V 652 H 52" stroke="rgba(145,161,181,0.22)" strokeWidth="1" />
        <path d="M 1252 628 V 652 H 1228" stroke="rgba(145,161,181,0.22)" strokeWidth="1" />

        {/* Subtle Concentric Calibration Arc around Portrait Area */}
        <circle
          cx="1000"
          cy="320"
          r="210"
          stroke="rgba(145,161,181,0.08)"
          strokeWidth="1"
          strokeDasharray="4 8"
        />
        <circle
          cx="1000"
          cy="320"
          r="248"
          stroke="rgba(57,208,189,0.09)"
          strokeWidth="1"
          strokeDasharray="2 12"
        />

        {/* Animated Orthographic Signal Bus Traces */}
        {BUS_PATHS.map((bus) => (
          <g key={bus.id}>
            <motion.path
              d={bus.d}
              stroke="url(#schemFade)"
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={shouldReduceMotion ? false : { pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { duration: 1.15, delay: bus.delay, ease: [0.16, 1, 0.3, 1] }
              }
            />
            {!shouldReduceMotion && (
              <motion.path
                d={bus.d}
                stroke={bus.color}
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray="28 320"
                initial={{ strokeDashoffset: 348, opacity: 0.75 }}
                animate={{ strokeDashoffset: -348, opacity: [0, 0.9, 0.9, 0] }}
                transition={{
                  duration: bus.duration,
                  repeat: Infinity,
                  repeatDelay: 1.2,
                  delay: bus.delay + 0.6,
                  ease: "linear",
                }}
              />
            )}
          </g>
        ))}

        {/* Circuit Junction Nodes */}
        {NODES.map((node, idx) => (
          <g key={idx}>
            <circle
              cx={node.x}
              cy={node.y}
              r="3"
              fill="#070C15"
              stroke={node.color}
              strokeWidth="1.5"
            />
            {!shouldReduceMotion && (
              <motion.circle
                cx={node.x}
                cy={node.y}
                r="6"
                fill="none"
                stroke={node.color}
                strokeWidth="1"
                animate={{ scale: [1, 1.85], opacity: [0.45, 0] }}
                transition={{
                  duration: 2.8,
                  repeat: Infinity,
                  delay: idx * 0.45,
                  ease: "easeOut",
                }}
                style={{ transformOrigin: `${node.x}px ${node.y}px` }}
              />
            )}
          </g>
        ))}

        {/* Coordinate Telemetry Labels */}
        <text
          x="38"
          y="646"
          fill="rgba(145,161,181,0.44)"
          fontSize="10"
          fontFamily="var(--font-mono), monospace"
          letterSpacing="1.6"
        >
          23.2599° N · 77.4126° E // BHOPAL
        </text>
        <text
          x="1040"
          y="42"
          fill="rgba(57,208,189,0.55)"
          fontSize="10"
          fontFamily="var(--font-mono), monospace"
          letterSpacing="1.6"
        >
          SYS.ARCH // V2.6 · LIVE
        </text>
        <text
          x="38"
          y="42"
          fill="rgba(101,207,229,0.36)"
          fontSize="9"
          fontFamily="var(--font-mono), monospace"
          letterSpacing="1.8"
        >
          ISO.GRID // 48PX · NAV/TEAL
        </text>
      </svg>
    </div>
  );
};
