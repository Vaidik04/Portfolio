"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { PROJECTS } from "@/data/projects";

const BOOT_LINES = [
  { code: "SYS.01", text: "ENGINEERING ATLAS RUNTIME // INITIALIZING", tone: "text-[#39D0BD]" },
  { code: "SEC.02", text: "OFFLINE-FIRST LEDGER & CRYPTO PRIMITIVES", tone: "text-[#65CFE5]" },
  { code: "APP.03", text: "GIRVI · JEWELBILL · ADVOKOSH [3 PUBLISHED]", tone: "text-[#F1F5F9]" },
  { code: "ARC.04", text: `INDEXING ${PROJECTS.length} DOCUMENTED SYSTEMS`, tone: "text-[#91A1B5]" },
];

export const BootloaderOverlay: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (shouldReduceMotion) return;
    try {
      if (sessionStorage.getItem("vt_boot_done") === "1") return;
    } catch {
      return;
    }

    setVisible(true);

    const t1 = setTimeout(() => setStep(1), 190);
    const t2 = setTimeout(() => setStep(2), 420);
    const t3 = setTimeout(() => setStep(3), 670);
    const tDone = setTimeout(() => {
      try {
        sessionStorage.setItem("vt_boot_done", "1");
      } catch {
        // ignore storage errors
      }
      setVisible(false);
    }, 1180);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
        try {
          sessionStorage.setItem("vt_boot_done", "1");
        } catch {
          // ignore
        }
        setVisible(false);
      }
    };
    window.addEventListener("keydown", onKey);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(tDone);
      window.removeEventListener("keydown", onKey);
    };
  }, [shouldReduceMotion]);

  const dismiss = () => {
    try {
      sessionStorage.setItem("vt_boot_done", "1");
    } catch {
      // ignore
    }
    setVisible(false);
  };

  const progress = ((step + 1) / BOOT_LINES.length) * 100;
  const gaugeRadius = 42;
  const gaugeCircumference = 2 * Math.PI * gaugeRadius;
  const gaugeOffset = gaugeCircumference * (1 - progress / 100);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="VaidikTech Bootloader"
          onClick={dismiss}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.34, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col justify-between p-6 pt-[calc(1.5rem+env(safe-area-inset-top))] pb-[calc(1.5rem+env(safe-area-inset-bottom))] sm:p-10 select-none overflow-hidden cursor-pointer"
        >
          {/* Aperture Split Shutter Halves */}
          <motion.div
            aria-hidden="true"
            initial={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.48, ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-x-0 top-0 h-1/2 bg-[#070C15] border-b border-[#39D0BD]/20"
          />
          <motion.div
            aria-hidden="true"
            initial={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.48, ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-x-0 bottom-0 h-1/2 bg-[#070C15] border-t border-[#65CFE5]/15"
          />

          {/* Subtle Blueprint Scanline Overlay */}
          <motion.div
            aria-hidden="true"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-none absolute inset-0 blueprint-scan opacity-55"
          />

          {/* Top Bar */}
          <motion.div
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 flex items-center justify-between text-[11px] font-mono text-[#91A1B5]"
          >
            <div className="inline-flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#39D0BD] shadow-[0_0_8px_#39D0BD] animate-pulse" />
              <span className="tracking-[0.2em] uppercase">VAIDIK GANDHI // ENVIRONMENT</span>
            </div>
            <button
              type="button"
              onClick={dismiss}
              className="px-3 py-1.5 rounded-full border border-[rgba(145,161,181,0.22)] hover:border-[#39D0BD] text-[#F1F5F9] hover:text-[#39D0BD] transition-colors cursor-pointer"
            >
              Skip [ESC]
            </button>
          </motion.div>

          {/* Center Precision Calibration Gauge + Boot Readout */}
          <motion.div
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.24 }}
            className="relative z-10 max-w-xl w-full mx-auto flex flex-col items-center gap-7"
          >
            <div className="relative w-28 h-28 flex items-center justify-center">
              <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                <circle
                  cx="50"
                  cy="50"
                  r={gaugeRadius}
                  fill="none"
                  stroke="rgba(145,161,181,0.16)"
                  strokeWidth="1.5"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="35"
                  fill="none"
                  stroke="rgba(101,207,229,0.22)"
                  strokeWidth="1"
                  strokeDasharray="2 6"
                />
                <motion.circle
                  cx="50"
                  cy="50"
                  r={gaugeRadius}
                  fill="none"
                  stroke="#39D0BD"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray={gaugeCircumference}
                  initial={{ strokeDashoffset: gaugeCircumference }}
                  animate={{ strokeDashoffset: gaugeOffset }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                />
              </svg>
              <span className="absolute inset-0 flex flex-col items-center justify-center font-mono">
                <span className="text-base font-bold text-[#F1F5F9] tabular-nums">
                  {Math.round(progress)}%
                </span>
                <span className="text-[8px] text-[#39D0BD] tracking-[0.2em]">SYNC</span>
              </span>
            </div>

            <div className="w-full space-y-2.5 font-mono text-xs sm:text-sm">
              {BOOT_LINES.map((line, idx) => (
                <motion.div
                  key={line.code}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: idx <= step ? 1 : 0.16, x: idx <= step ? 0 : -4 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="flex items-center gap-3"
                >
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded border transition-colors ${
                      idx <= step
                        ? "bg-[#132238] border-[#39D0BD]/45 text-[#39D0BD]"
                        : "bg-[#0C1524] border-[rgba(145,161,181,0.16)] text-[#687B92]"
                    }`}
                  >
                    {line.code}
                  </span>
                  <span className={line.tone}>{line.text}</span>
                </motion.div>
              ))}

              <div className="pt-3">
                <div className="h-[2px] w-full rounded-full bg-[#132238] overflow-hidden">
                  <motion.div
                    initial={{ width: "12%" }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.26, ease: "easeOut" }}
                    className="h-full bg-gradient-to-r from-[#39D0BD] via-[#65CFE5] to-[#F1F5F9]"
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Bottom Bar */}
          <motion.div
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 flex items-center justify-between text-[10px] font-mono text-[#687B92] tracking-wider"
          >
            <span>SOVEREIGN DIGITAL ENGINEERING</span>
            <span>PRESS ESC OR CLICK SKIP</span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
