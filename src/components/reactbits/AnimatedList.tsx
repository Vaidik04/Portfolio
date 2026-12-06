"use client";

import React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

export interface AnimatedListEntry {
  id: string | number;
  title: string;
  detail?: string;
  meta?: string;
  tone?: "emerald" | "cyan" | "amber" | "rose" | "neutral";
}

interface AnimatedListProps {
  items: AnimatedListEntry[];
  maxHeight?: string;
  className?: string;
}

const TONE_DOT: Record<NonNullable<AnimatedListEntry["tone"]>, string> = {
  emerald: "bg-accent-android",
  cyan: "bg-sky-400",
  amber: "bg-[#F5C26B]",
  rose: "bg-rose-400",
  neutral: "bg-white/40",
};

/**
 * Staggered telemetry/log feed adapted from ReactBits AnimatedList
 * using Framer Motion and Lucide-compatible dark carbon styling.
 */
export const AnimatedList: React.FC<AnimatedListProps> = ({
  items,
  maxHeight = "220px",
  className = "",
}) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      className={`overflow-y-auto pr-1 space-y-1.5 ${className}`}
      style={{ maxHeight }}
    >
      <AnimatePresence initial={false}>
        {items.map((item) => {
          const dotClass = TONE_DOT[item.tone || "neutral"];
          return (
            <motion.div
              key={item.id}
              layout={!shouldReduceMotion}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="px-3 py-2 rounded-lg bg-[#050608] border border-white/[0.07] flex items-center justify-between gap-3 text-[11px] font-mono"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${dotClass}`} />
                <div className="min-w-0">
                  <div className="text-white truncate">{item.title}</div>
                  {item.detail && (
                    <div className="text-[10px] text-typography-faint truncate">
                      {item.detail}
                    </div>
                  )}
                </div>
              </div>
              {item.meta && (
                <span className="text-[10px] text-typography-muted tabular-mono flex-shrink-0">
                  {item.meta}
                </span>
              )}
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
};
