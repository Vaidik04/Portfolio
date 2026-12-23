"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { proceduralAudio } from "@/lib/proceduralAudio";

export const BackToTop: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [progress, setProgress] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    let raf = false;
    const update = () => {
      raf = false;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setVisible(y > 320);
      setProgress(max > 0 ? Math.min(1, Math.max(0, y / max)) : 0);
    };
    const onScroll = () => {
      if (!raf) {
        raf = true;
        requestAnimationFrame(update);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const radius = 17;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - progress);
  const pct = Math.round(progress * 100);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          data-cursor="TOP"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onClick={() => {
            proceduralAudio.tick();
            window.scrollTo({ top: 0, behavior: shouldReduceMotion ? "auto" : "smooth" });
          }}
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.8, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.8, y: 14 }}
          whileHover={shouldReduceMotion ? undefined : { y: -3 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.92 }}
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : { type: "spring", stiffness: 380, damping: 28 }
          }
          aria-label="Scroll back to top"
          title={`Back to top (${pct}%)`}
          className="fixed bottom-[calc(5.25rem+env(safe-area-inset-bottom))] md:bottom-6 right-4 lg:right-6 z-40 w-11 h-11 rounded-full bg-[#0C1524]/94 backdrop-blur-md border border-[rgba(145,161,181,0.24)] hover:border-[#39D0BD]/70 shadow-[0_12px_32px_rgba(0,0,0,0.65)] flex items-center justify-center text-[#F1F5F9] cursor-pointer"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 40 40"
            className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none"
          >
            <circle
              cx="20"
              cy="20"
              r={radius}
              fill="none"
              stroke="rgba(145,161,181,0.16)"
              strokeWidth="2"
            />
            <circle
              cx="20"
              cy="20"
              r={radius}
              fill="none"
              stroke="#39D0BD"
              strokeWidth="2"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
            />
          </svg>
          <AnimatePresence mode="wait" initial={false}>
            {hovered ? (
              <motion.span
                key="pct"
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.7 }}
                transition={{ duration: 0.14 }}
                className="relative z-10 text-[9px] font-mono font-bold text-[#39D0BD] tabular-nums"
              >
                {pct}%
              </motion.span>
            ) : (
              <motion.span
                key="arrow"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.14 }}
                className="relative z-10 flex items-center justify-center"
              >
                <ArrowUp className="w-4 h-4 text-[#39D0BD]" />
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      )}
    </AnimatePresence>
  );
};
