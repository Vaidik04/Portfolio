"use client";

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";

const TELEMETRY_MARKS = [
  { id: "hero", label: "01", title: "Overview", stop: 0.0 },
  { id: "signal", label: "02", title: "Signal", stop: 0.24 },
  { id: "selected-works", label: "03", title: "Works", stop: 0.48 },
  { id: "workbench", label: "04", title: "Proof", stop: 0.72 },
  { id: "closing", label: "05", title: "Contact", stop: 0.92 },
];

export const ScrollProgressBeam: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  const [pct, setPct] = useState(0);
  const headLeft = useTransform(smoothProgress, (v) => `${Math.min(100, Math.max(0, v * 100))}%`);
  const railHeight = useTransform(smoothProgress, (v) => `${Math.min(100, Math.max(0, v * 100))}%`);

  useEffect(() => {
    const unsub = scrollYProgress.on("change", (v) => {
      setPct(Math.round(Math.min(1, Math.max(0, v)) * 100));
    });
    return () => unsub();
  }, [scrollYProgress]);

  if (shouldReduceMotion) return null;

  return (
    <>
      {/* Top Laser Progress Beam with Glowing Photon Head */}
      <div
        aria-hidden="true"
        className="fixed top-0 inset-x-0 h-[2px] z-[60] pointer-events-none bg-transparent"
      >
        <motion.div
          style={{ scaleX: smoothProgress }}
          className="h-full w-full origin-left bg-gradient-to-r from-[#39D0BD] via-[#65CFE5] to-[#F1F5F9] shadow-[0_0_12px_rgba(57,208,189,0.6)]"
        />
        <motion.span
          style={{ left: headLeft, opacity: pct > 1 && pct < 99 ? 1 : 0 }}
          className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#F1F5F9] shadow-[0_0_14px_3px_#39D0BD,0_0_4px_#FFFFFF] transition-opacity duration-200"
        />
      </div>

      {/* Right-Edge Precision Telemetry Scroll Rail (XL Desktop Only) */}
      <div
        aria-hidden="true"
        className="hidden xl:flex fixed right-4 top-1/2 -translate-y-1/2 z-30 flex-col items-center gap-3 pointer-events-none select-none"
      >
        <span className="text-[9px] font-mono text-[#39D0BD] tabular-nums tracking-widest">
          {String(pct).padStart(2, "0")}%
        </span>

        <div className="relative w-[2px] h-32 rounded-full bg-[rgba(145,161,181,0.16)] overflow-visible">
          <motion.div
            style={{ height: railHeight }}
            className="w-full rounded-full bg-gradient-to-b from-[#39D0BD] to-[#65CFE5] shadow-[0_0_8px_rgba(57,208,189,0.55)]"
          />
          {TELEMETRY_MARKS.map((mark) => {
            const passed = pct >= mark.stop * 100 - 4;
            return (
              <span
                key={mark.id}
                style={{ top: `${mark.stop * 100}%` }}
                className={`absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full border transition-all duration-300 ${
                  passed
                    ? "bg-[#39D0BD] border-[#39D0BD] shadow-[0_0_8px_#39D0BD]"
                    : "bg-[#070C15] border-[rgba(145,161,181,0.35)]"
                }`}
              />
            );
          })}
        </div>

        <span className="text-[8px] font-mono text-[#687B92] uppercase tracking-[0.2em]">
          SYS
        </span>
      </div>
    </>
  );
};
