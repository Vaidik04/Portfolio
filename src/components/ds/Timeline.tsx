"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface TimelineEntry {
  id: string;
  title: string;
  meta: string;
  badge?: React.ReactNode;
  accentColor?: string;
  description: string;
  bullets?: string[];
  footer?: React.ReactNode;
}

export interface TimelineProps {
  items: TimelineEntry[];
  className?: string;
}

export const Timeline: React.FC<TimelineProps> = ({ items, className }) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className={cn("relative pl-6 sm:pl-8 space-y-5", className)}>
      <motion.span
        aria-hidden="true"
        initial={shouldReduceMotion ? false : { scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : { duration: 0.55, ease: [0.16, 1, 0.3, 1] }
        }
        className="absolute left-[7px] sm:left-[9px] top-2 bottom-2 w-px origin-top bg-gradient-to-b from-[#39D0BD]/70 via-[#65CFE5]/35 to-[rgba(145,161,181,0.12)]"
      />

      {items.map((item, idx) => {
        const accent = item.accentColor || "#39D0BD";
        return (
          <motion.article
            key={item.id}
            initial={shouldReduceMotion ? false : { opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            whileHover={shouldReduceMotion ? undefined : { y: -2 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { duration: 0.32, delay: Math.min(idx * 0.06, 0.24), ease: [0.16, 1, 0.3, 1] }
            }
            className="relative rounded-2xl bg-[#0C1524] border border-[rgba(145,161,181,0.16)] hover:border-[#39D0BD]/40 p-5 space-y-3 transition-colors"
          >
            <span
              aria-hidden="true"
              className="absolute -left-[22px] sm:-left-[28px] top-6 w-3 h-3 rounded-full border-2 border-[#070C15]"
              style={{ backgroundColor: accent, boxShadow: `0 0 12px ${accent}80` }}
            />

            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-lg font-heading font-bold text-[#F1F5F9]">
                {item.title}
              </h4>
              {item.badge}
            </div>

            <div className="text-[11px] font-mono text-[#708198]">{item.meta}</div>

            <p className="text-xs sm:text-sm text-[#91A1B5] font-sans leading-relaxed">
              {item.description}
            </p>

            {item.bullets && item.bullets.length > 0 && (
              <ul className="space-y-1.5 pt-1">
                {item.bullets.map((b) => (
                  <li key={b} className="text-xs text-[#F1F5F9] font-sans flex items-start gap-2">
                    <span className="mt-0.5 flex-shrink-0" style={{ color: accent }}>
                      •
                    </span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}

            {item.footer && (
              <div className="pt-3 border-t border-[rgba(145,161,181,0.12)] flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
                {item.footer}
              </div>
            )}
          </motion.article>
        );
      })}
    </div>
  );
};
