"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";

interface ScrollWordRevealProps {
  text: string;
  className?: string;
}

/**
 * Scroll-linked editorial paragraph reveal.
 * Renders real text once with transform + opacity only so screen readers
 * and text selection never see duplicated or merged words.
 */
export const ScrollWordReveal: React.FC<ScrollWordRevealProps> = ({ text, className = "" }) => {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.9", "center 0.55"],
  });

  const opacity = useTransform(scrollYProgress, [0, 1], [0.45, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [14, 0]);

  if (prefersReduced) {
    return (
      <p aria-label={text} className={className}>
        {text}
      </p>
    );
  }

  return (
    <motion.p
      ref={containerRef}
      aria-label={text}
      style={{ opacity, y }}
      className={className}
    >
      {text}
    </motion.p>
  );
};
