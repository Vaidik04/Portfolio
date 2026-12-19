"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface SwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  description?: string;
  accentColor?: string;
  stateLabels?: [string, string];
  disabled?: boolean;
  className?: string;
}

export const Switch: React.FC<SwitchProps> = ({
  checked,
  onChange,
  label,
  description,
  accentColor = "#39D0BD",
  stateLabels = ["OFF", "ON"],
  disabled = false,
  className,
}) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => !disabled && onChange(!checked)}
      className={cn(
        "w-full min-h-[44px] p-3 rounded-xl bg-[#070C15] border border-[rgba(145,161,181,0.16)] hover:border-[rgba(57,208,189,0.45)] flex items-center justify-between gap-3 text-left transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#39D0BD]",
        disabled && "opacity-50 cursor-not-allowed",
        className
      )}
    >
      <div className="min-w-0">
        <div className="text-xs font-mono text-[#F1F5F9] truncate">{label}</div>
        {description && (
          <div className="text-[11px] font-sans text-[#708198] mt-0.5 truncate">
            {description}
          </div>
        )}
      </div>

      <div className="flex items-center gap-2.5 flex-shrink-0">
        <span
          className="text-[10px] font-mono font-bold tracking-wider uppercase"
          style={{ color: checked ? accentColor : "#91A1B5" }}
        >
          {checked ? stateLabels[1] : stateLabels[0]}
        </span>
        <span
          aria-hidden="true"
          className="relative w-10 h-5 rounded-full p-0.5 flex items-center transition-colors border"
          style={{
            backgroundColor: checked ? `${accentColor}28` : "#132238",
            borderColor: checked ? accentColor : "rgba(145,161,181,0.28)",
            justifyContent: checked ? "flex-end" : "flex-start",
          }}
        >
          <motion.span
            layout
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { type: "spring", stiffness: 520, damping: 32 }
            }
            className="w-3.5 h-3.5 rounded-full shadow-sm"
            style={{ backgroundColor: checked ? accentColor : "#91A1B5" }}
          />
        </span>
      </div>
    </button>
  );
};
