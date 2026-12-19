"use client";

import React, { useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface RollingNumberProps {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  locale?: string;
  className?: string;
}

const DIGIT_COLUMN = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

const DigitReel: React.FC<{ digit: number; reduced: boolean; delay: number }> = ({
  digit,
  reduced,
  delay,
}) => {
  return (
    <span
      aria-hidden="true"
      className="relative inline-flex justify-center overflow-hidden flex-shrink-0"
      style={{ height: "1.05em", width: "0.68em", lineHeight: "1.05em" }}
    >
      <motion.span
        initial={reduced ? false : { y: "0%" }}
        animate={{ y: `-${digit * 10}%` }}
        transition={
          reduced
            ? { duration: 0 }
            : { type: "spring", stiffness: 280, damping: 34, delay }
        }
        className="flex flex-col will-change-transform"
        style={{ height: "10.5em" }}
      >
        {DIGIT_COLUMN.map((n) => (
          <span
            key={n}
            className="flex items-center justify-center flex-shrink-0"
            style={{ height: "1.05em", lineHeight: "1.05em" }}
          >
            {n}
          </span>
        ))}
      </motion.span>
    </span>
  );
};

export const RollingNumber: React.FC<RollingNumberProps> = ({
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
  locale = "en-IN",
  className,
}) => {
  const shouldReduceMotion = Boolean(useReducedMotion());

  const formatted = useMemo(() => {
    try {
      return value.toLocaleString(locale, {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      });
    } catch {
      return value.toFixed(decimals);
    }
  }, [value, locale, decimals]);

  const chars = useMemo(() => formatted.split(""), [formatted]);

  return (
    <span
      className={cn(
        "inline-flex items-center tabular-nums",
        className
      )}
      style={{ lineHeight: "1.05em" }}
    >
      <span className="sr-only">
        {prefix}
        {formatted}
        {suffix}
      </span>
      {prefix && (
        <span aria-hidden="true" className="mr-[0.04em]">
          {prefix}
        </span>
      )}
      {chars.map((char, idx) => {
        const parsed = Number(char);
        if (char >= "0" && char <= "9" && Number.isInteger(parsed)) {
          return (
            <DigitReel
              key={`d-${chars.length - idx}`}
              digit={parsed}
              reduced={shouldReduceMotion}
              delay={Math.min(idx * 0.02, 0.1)}
            />
          );
        }
        return (
          <span key={`s-${idx}`} aria-hidden="true" className="inline-flex items-center">
            {char}
          </span>
        );
      })}
      {suffix && (
        <span aria-hidden="true" className="ml-[0.08em]">
          {suffix}
        </span>
      )}
    </span>
  );
};
