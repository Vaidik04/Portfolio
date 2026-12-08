"use client";

import React from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";

export const ScrollProgressBeam: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  if (shouldReduceMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 inset-x-0 h-[2px] z-[60] pointer-events-none bg-transparent"
    >
      <motion.div
        style={{ scaleX }}
        className="h-full w-full origin-left bg-gradient-to-r from-[#3B82F6] via-[#38BDF8] to-[#F8FAFC] shadow-[0_0_12px_rgba(56,189,248,0.65)]"
      />
    </div>
  );
};
