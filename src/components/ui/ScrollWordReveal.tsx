"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion, MotionValue } from "framer-motion";

interface WordProps {
  word: string;
  range: [number, number];
  progress: MotionValue<number>;
}

const RevealWord: React.FC<WordProps> = ({ word, range, progress }) => {
  const opacity = useTransform(progress, range, [0.34, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.26em] text-white transition-none">
      {word}
    </motion.span>
  );
};

interface ScrollWordRevealProps {
  text: string;
  className?: string;
}

/**
 * Scroll-linked word opacity reveal (Orvante manifesto pattern).
 * Uses framer-motion useScroll so it stays synced with Lenis without ScrollTrigger jitter.
 */
export const ScrollWordReveal: React.FC<ScrollWordRevealProps> = ({ text, className = "" }) => {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const prefersReduced = useReducedMotion();
  const words = text.trim().split(/\s+/);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.86", "end 0.45"],
  });

  if (prefersReduced) {
    return <p className={className}>{text}</p>;
  }

  return (
    <p ref={containerRef} className={className}>
      {words.map((word, idx) => {
        const start = idx / words.length;
        const end = Math.min(1, start + 3 / words.length);
        return (
          <RevealWord
            key={`${idx}-${word}`}
            word={word}
            range={[start, end]}
            progress={scrollYProgress}
          />
        );
      })}
    </p>
  );
};
