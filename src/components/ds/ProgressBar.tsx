"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface ProgressBarProps {
  value: number;
  max?: number;
  label?: string;
  valueText?: string;
  accentColor?: string;
  className?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  max = 100,
  label,
  valueText,
  accentColor = "#39D0BD",
  className,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const clamped = Math.max(0, Math.min(1, max > 0 ? value / max : 0));

  return (
    <div className={cn("space-y-1.5 w-full", className)}>
      {(label || valueText) && (
        <div className="flex items-center justify-between gap-2 text-[10px] font-mono">
          <span className="text-[#91A1B5] uppercase tracking-wider truncate">
            {label}
          </span>
          {valueText && (
            <span className="text-[#F1F5F9] tabular-nums flex-shrink-0">
              {valueText}
            </span>
          )}
        </div>
      )}
      <div
        role="progressbar"
        aria-valuenow={Math.round(clamped * 100)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label || "Progress"}
        className="h-2 w-full rounded-full bg-[#132238] overflow-hidden"
      >
        <motion.div
          initial={shouldReduceMotion ? false : { scaleX: 0 }}
          animate={{ scaleX: clamped }}
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : { type: "spring", stiffness: 260, damping: 30 }
          }
          className="h-full w-full origin-left rounded-full"
          style={{ backgroundColor: accentColor }}
        />
      </div>
    </div>
  );
};
