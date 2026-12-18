"use client";

import React, { useId } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface TabOption<T extends string = string> {
  id: T;
  label: string;
  count?: number;
  icon?: React.ReactNode;
}

export interface TabsProps<T extends string = string> {
  options: TabOption<T>[];
  value: T;
  onChange: (value: T) => void;
  variant?: "pill" | "underline" | "segmented";
  ariaLabel?: string;
  className?: string;
}

export function Tabs<T extends string = string>({
  options,
  value,
  onChange,
  variant = "pill",
  ariaLabel = "Tabs",
  className,
}: TabsProps<T>) {
  const layoutGroupId = useId();
  const shouldReduceMotion = useReducedMotion();

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      onChange(options[(idx + 1) % options.length].id);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      onChange(options[(idx - 1 + options.length) % options.length].id);
    }
  };

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={cn(
        "flex flex-wrap items-center gap-1.5",
        variant === "segmented" &&
          "p-1 rounded-xl bg-[#0A1320] border border-[rgba(145,161,181,0.16)] w-fit",
        variant === "underline" &&
          "border-b border-[rgba(145,161,181,0.16)] gap-4",
        className
      )}
    >
      {options.map((tab, idx) => {
        const isActive = tab.id === value;
        return (
          <button
            key={tab.id}
            role="tab"
            type="button"
            aria-selected={isActive}
            tabIndex={isActive ? 0 : -1}
            onClick={() => onChange(tab.id)}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            className={cn(
              "relative inline-flex items-center gap-2 font-mono text-xs transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#39D0BD]",
              variant === "pill" && [
                "min-h-[38px] px-3.5 py-1.5 rounded-xl border",
                isActive
                  ? "text-[#070C15] border-[#39D0BD] font-bold"
                  : "bg-[#132238]/60 border-[rgba(145,161,181,0.16)] text-[#91A1B5] hover:text-[#F1F5F9] hover:border-[rgba(145,161,181,0.34)]",
              ],
              variant === "segmented" && [
                "min-h-[36px] px-3 py-1.5 rounded-lg",
                isActive
                  ? "text-[#F1F5F9] font-semibold"
                  : "text-[#91A1B5] hover:text-[#F1F5F9]",
              ],
              variant === "underline" && [
                "pb-2.5 pt-1 -mb-px",
                isActive
                  ? "text-[#39D0BD] font-semibold"
                  : "text-[#91A1B5] hover:text-[#F1F5F9]",
              ]
            )}
          >
            {isActive && variant === "pill" && (
              <motion.span
                layoutId={`tab-pill-${layoutGroupId}`}
                transition={shouldReduceMotion ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-xl bg-[#39D0BD] shadow-[0_0_20px_rgba(57,208,189,0.22)] -z-0"
              />
            )}
            {isActive && variant === "segmented" && (
              <motion.span
                layoutId={`tab-seg-${layoutGroupId}`}
                transition={shouldReduceMotion ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-lg bg-[#1A2A40] border border-[rgba(145,161,181,0.22)] shadow-sm -z-0"
              />
            )}
            {isActive && variant === "underline" && (
              <motion.span
                layoutId={`tab-line-${layoutGroupId}`}
                transition={shouldReduceMotion ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 32 }}
                className="absolute left-0 right-0 bottom-0 h-0.5 bg-[#39D0BD]"
              />
            )}
            <span className="relative z-10 inline-flex items-center gap-2">
              {tab.icon}
              <span>{tab.label}</span>
              {typeof tab.count === "number" && (
                <span
                  className={cn(
                    "text-[10px] px-1.5 py-0.5 rounded tabular-nums",
                    isActive && variant === "pill"
                      ? "bg-[#070C15]/20 text-[#070C15] font-bold"
                      : "bg-white/[0.06] text-[#91A1B5]"
                  )}
                >
                  {tab.count}
                </span>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}
