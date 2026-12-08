"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { PROJECTS } from "@/data/projects";

const BOOT_LINES = [
  { code: "SYS.01", text: "VAIDIKTECH SOVEREIGN RUNTIME // INITIALIZING", tone: "text-[#58D9E8]" },
  { code: "SEC.02", text: "OFFLINE-FIRST LEDGER & CRYPTO PRIMITIVES", tone: "text-[#36CDBB]" },
  { code: "APP.03", text: "GIRVI · JEWELBILL · ADVOKOSH [3 PUBLISHED]", tone: "text-[#F3F6FA]" },
  { code: "ARC.04", text: `INDEXING ${PROJECTS.length} DOCUMENTED SYSTEMS`, tone: "text-[#9BAABD]" },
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

    const t1 = setTimeout(() => setStep(1), 180);
    const t2 = setTimeout(() => setStep(2), 420);
    const t3 = setTimeout(() => setStep(3), 680);
    const tDone = setTimeout(() => {
      try {
        sessionStorage.setItem("vt_boot_done", "1");
      } catch {
        // ignore storage errors
      }
      setVisible(false);
    }, 1250);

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

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="VaidikTech Bootloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[100] bg-[#080E18] flex flex-col justify-between p-6 sm:p-10 select-none"
        >
          {/* Subtle Scanline Texture */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage:
                "repeating-linear-gradient(0deg, rgba(243,246,250,0.5) 0px, rgba(243,246,250,0.5) 1px, transparent 1px, transparent 4px)",
            }}
          />

          <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-[#9BAABD]">
            <div className="inline-flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#36CDBB] animate-pulse" />
              <span className="tracking-widest uppercase">VAIDIK GANDHI // ENVIRONMENT</span>
            </div>
            <button
              type="button"
              onClick={dismiss}
              className="px-3 py-1.5 rounded-md border border-[#9BAABD]/25 hover:border-[#36CDBB] text-[#F3F6FA] hover:text-[#36CDBB] transition-colors cursor-pointer"
            >
              Skip [ESC]
            </button>
          </div>

          <div className="relative z-10 max-w-xl w-full mx-auto space-y-3 font-mono text-xs sm:text-sm">
            {BOOT_LINES.map((line, idx) => (
              <motion.div
                key={line.code}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: idx <= step ? 1 : 0.18, x: idx <= step ? 0 : -4 }}
                transition={{ duration: 0.18 }}
                className="flex items-center gap-3"
              >
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#101B2B] border border-[#9BAABD]/20 text-[#36CDBB]">
                  {line.code}
                </span>
                <span className={line.tone}>{line.text}</span>
              </motion.div>
            ))}

            <div className="pt-4">
              <div className="h-[2px] w-full rounded-full bg-[#101B2B] overflow-hidden">
                <motion.div
                  initial={{ width: "8%" }}
                  animate={{ width: `${((step + 1) / BOOT_LINES.length) * 100}%` }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="h-full bg-gradient-to-r from-[#36CDBB] to-[#58D9E8]"
                />
              </div>
            </div>
          </div>

          <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-[#6E8096]">
            <span>SOVEREIGN DIGITAL ENGINEERING</span>
            <span>PRESS ESC OR CLICK SKIP</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
