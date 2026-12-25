"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { proceduralAudio } from "@/lib/proceduralAudio";

/**
 * Scroll progress ring BackToTop button using GPU-composited pathLength
 * (zero React re-renders during scroll!).
 */
export const BackToTop: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const ringLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useEffect(() => {
    let lastVisible = false;
    const unsub = scrollYProgress.on("change", (v) => {
      const next = v > 0.08;
      if (next !== lastVisible) {
        lastVisible = next;
        setVisible(next);
      }
    });
    return () => unsub();
  }, [scrollYProgress]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          data-cursor="TOP"
          onClick={() => {
            proceduralAudio.tick();
            window.scrollTo({ top: 0, behavior: shouldReduceMotion ? "auto" : "smooth" });
          }}
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.85, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.85, y: 12 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.92 }}
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : { type: "spring", stiffness: 400, damping: 30 }
          }
          aria-label="Scroll back to top"
          className="fixed bottom-[calc(5.1rem+env(safe-area-inset-bottom))] md:bottom-6 right-4 lg:right-6 z-40 w-11 h-11 rounded-full bg-[#0C1524]/95 border border-[rgba(145,161,181,0.26)] hover:border-[#39D0BD]/70 shadow-[0_12px_28px_rgba(0,0,0,0.65)] flex items-center justify-center text-[#F1F5F9] cursor-pointer mobile-dock-hide-landscape"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 40 40"
            className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none"
          >
            <circle
              cx="20"
              cy="20"
              r={17}
              fill="none"
              stroke="rgba(145,161,181,0.16)"
              strokeWidth="2"
            />
            <motion.circle
              cx="20"
              cy="20"
              r={17}
              fill="none"
              stroke="#39D0BD"
              strokeWidth="2"
              strokeLinecap="round"
              style={{ pathLength: ringLength }}
            />
          </svg>
          <ArrowUp className="relative z-10 w-4 h-4 text-[#39D0BD]" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};
