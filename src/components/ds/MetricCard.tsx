"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { RollingNumber } from "./RollingNumber";

export interface MetricCardProps {
  label: string;
  value: string | number;
  numericValue?: number;
  prefix?: string;
  suffix?: string;
  helper?: string;
  accentColor?: string;
  icon?: React.ReactNode;
  className?: string;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  label,
  value,
  numericValue,
  prefix,
  suffix,
  helper,
  accentColor = "#39D0BD",
  icon,
  className,
}) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={shouldReduceMotion ? undefined : { y: -2 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={
        shouldReduceMotion
          ? { duration: 0 }
          : { duration: 0.3, ease: [0.16, 1, 0.3, 1] }
      }
      className={cn(
        "relative overflow-hidden rounded-2xl bg-[#0C1524] border border-[rgba(145,161,181,0.16)] hover:border-[rgba(57,208,189,0.4)] p-4 sm:p-5 transition-colors",
        className
      )}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] opacity-80"
        style={{
          background: `linear-gradient(90deg, transparent, ${accentColor}, transparent)`,
        }}
      />
      <div className="flex items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-widest text-[#91A1B5]">
        <span className="truncate">{label}</span>
        {icon && (
          <span className="flex-shrink-0" style={{ color: accentColor }}>
            {icon}
          </span>
        )}
      </div>
      <div className="mt-2 text-2xl sm:text-3xl font-heading font-bold text-[#F1F5F9] tabular-nums tracking-tight">
        {typeof numericValue === "number" ? (
          <RollingNumber value={numericValue} prefix={prefix} suffix={suffix} />
        ) : (
          value
        )}
      </div>
      {helper && (
        <div className="mt-1 text-[11px] font-sans text-[#708198] truncate">
          {helper}
        </div>
      )}
    </motion.div>
  );
};
