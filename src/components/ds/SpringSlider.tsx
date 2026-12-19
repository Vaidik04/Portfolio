"use client";

import React, { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface SpringSliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (value: number) => void;
  formatValue?: (value: number) => string;
  accentColor?: string;
  className?: string;
}

export const SpringSlider: React.FC<SpringSliderProps> = ({
  label,
  value,
  min,
  max,
  step = 1,
  onChange,
  formatValue,
  accentColor = "#39D0BD",
  className,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  const clamped = Math.min(max, Math.max(min, value));
  const pct = max > min ? ((clamped - min) / (max - min)) * 100 : 0;
  const display = formatValue ? formatValue(clamped) : String(clamped);

  const updateFromClientX = (clientX: number) => {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = (clientX - rect.left) / Math.max(1, rect.width);
    const ratio = Math.min(1, Math.max(0, raw));
    const stepped = Math.round((min + ratio * (max - min)) / step) * step;
    const rounded = Number(stepped.toFixed(4));
    onChange(Math.min(max, Math.max(min, rounded)));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setActive(true);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!active) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    setActive(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight" || e.key === "ArrowUp") {
      e.preventDefault();
      onChange(Math.min(max, Number((clamped + step).toFixed(4))));
    } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
      e.preventDefault();
      onChange(Math.max(min, Number((clamped - step).toFixed(4))));
    } else if (e.key === "Home") {
      e.preventDefault();
      onChange(min);
    } else if (e.key === "End") {
      e.preventDefault();
      onChange(max);
    }
  };

  return (
    <div className={cn("space-y-1.5 w-full select-none", className)}>
      <div className="flex items-center justify-between gap-2 text-xs font-mono">
        <span className="text-[#91A1B5] truncate">{label}</span>
        <motion.span
          animate={{ scale: active && !shouldReduceMotion ? 1.08 : 1 }}
          transition={{ type: "spring", stiffness: 460, damping: 26 }}
          className="tabular-nums font-semibold"
          style={{ color: active ? accentColor : "#F1F5F9" }}
        >
          {display}
        </motion.span>
      </div>

      <div
        ref={trackRef}
        role="slider"
        tabIndex={0}
        aria-label={label}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={clamped}
        aria-valuetext={display}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={handleKeyDown}
        onMouseEnter={() => setActive(true)}
        onMouseLeave={() => setActive(false)}
        className="relative flex items-center h-8 cursor-pointer touch-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#39D0BD] rounded-lg"
      >
        <motion.div
          animate={{ height: active && !shouldReduceMotion ? 8 : 5 }}
          transition={{ type: "spring", stiffness: 420, damping: 30 }}
          className="relative w-full rounded-full bg-[#132238] border border-[rgba(145,161,181,0.16)] overflow-hidden"
        >
          <motion.div
            animate={{ width: `${pct}%` }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { type: "spring", stiffness: 360, damping: 32 }
            }
            className="h-full rounded-full"
            style={{ backgroundColor: accentColor }}
          />
        </motion.div>

        <motion.span
          animate={{
            left: `${pct}%`,
            scale: active && !shouldReduceMotion ? 1.18 : 1,
          }}
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : { type: "spring", stiffness: 420, damping: 28 }
          }
          className="pointer-events-none absolute -translate-x-1/2 w-4 h-4 rounded-full bg-[#F1F5F9] border-2 shadow-[0_2px_10px_rgba(0,0,0,0.55)]"
          style={{ borderColor: accentColor }}
        />
      </div>
    </div>
  );
};
