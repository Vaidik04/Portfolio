"use client";

import React, { useEffect, useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";

const TELEMETRY_MARKS = [
  { id: "hero", stop: 0.0 },
  { id: "signal", stop: 0.24 },
  { id: "selected-works", stop: 0.48 },
  { id: "workbench", stop: 0.72 },
  { id: "closing", stop: 0.92 },
];

/**
 * Pure GPU-composited scroll progress beam.
 * Uses zero React setState calls during scroll so 60/120fps stays completely uninterrupted.
 */
export const ScrollProgressBeam: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 34,
    restDelta: 0.001,
  });

  const pctRef = useRef<HTMLSpanElement>(null);
  const headLeft = useTransform(smoothProgress, (v) => `${Math.min(100, Math.max(0, v * 100))}%`);
  const railHeight = useTransform(smoothProgress, (v) => `${Math.min(100, Math.max(0, v * 100))}%`);
  const headOpacity = useTransform(smoothProgress, (v) => (v > 0.01 && v < 0.99 ? 1 : 0));

  useEffect(() => {
    const unsub = scrollYProgress.on("change", (v) => {
      if (pctRef.current) {
        pctRef.current.textContent = `${String(Math.round(Math.min(1, Math.max(0, v)) * 100)).padStart(2, "0")}%`;
      }
    });
    return () => unsub();
  }, [scrollYProgress]);

  if (shouldReduceMotion) return null;

  return (
    <>
      {/* Top Laser Progress Beam */}
      <div
        aria-hidden="true"
        className="fixed top-0 inset-x-0 h-[2px] z-[60] pointer-events-none bg-transparent"
      >
        <motion.div
          style={{ scaleX: smoothProgress }}
          className="h-full w-full origin-left bg-gradient-to-r from-[#39D0BD] via-[#65CFE5] to-[#F1F5F9] will-change-transform"
        />
        <motion.span
          style={{ left: headLeft, opacity: headOpacity }}
          className="hidden sm:block absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#F1F5F9] shadow-[0_0_12px_3px_#39D0BD]"
        />
      </div>

      {/* Right-Edge Precision Telemetry Scroll Rail (XL Desktop Only) */}
      <div
        aria-hidden="true"
        className="hidden xl:flex fixed right-4 top-1/2 -translate-y-1/2 z-30 flex-col items-center gap-3 pointer-events-none select-none"
      >
        <span ref={pctRef} className="text-[9px] font-mono text-[#39D0BD] tabular-nums tracking-widest">
          00%
        </span>

        <div className="relative w-[2px] h-32 rounded-full bg-[rgba(145,161,181,0.16)] overflow-visible">
          <motion.div
            style={{ height: railHeight }}
            className="w-full rounded-full bg-gradient-to-b from-[#39D0BD] to-[#65CFE5]"
          />
          {TELEMETRY_MARKS.map((mark) => (
            <span
              key={mark.id}
              style={{ top: `${mark.stop * 100}%` }}
              className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-[#070C15] border border-[#39D0BD]/55"
            />
          ))}
        </div>

        <span className="text-[8px] font-mono text-[#687B92] uppercase tracking-[0.2em]">
          SYS
        </span>
      </div>
    </>
  );
};
