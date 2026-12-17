"use client";

import React from "react";

export type CardVariant = "standard" | "elevated" | "glass" | "technical" | "featured";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  selected?: boolean;
  accentColor?: string;
}

const CARD_VARIANTS: Record<CardVariant, string> = {
  standard: "bg-[#0C1524] border border-[#91A1B5]/[0.15]",
  elevated: "bg-[#132238] border border-[#91A1B5]/[0.2] shadow-[0_20px_50px_-24px_rgba(3,7,14,0.85)]",
  glass: "bg-[#0C1524]/82 backdrop-blur-md border border-[#91A1B5]/[0.15]",
  technical: "bg-[#070C15] border border-[#39D0BD]/25 font-mono",
  featured: "bg-[#132238]/90 border border-[#39D0BD]/35 shadow-[0_24px_60px_-24px_rgba(57,208,189,0.2)]",
};

export const Card: React.FC<CardProps> = ({
  variant = "standard",
  selected = false,
  accentColor,
  className = "",
  children,
  ...rest
}) => {
  return (
    <div
      style={
        selected && accentColor
          ? { borderColor: accentColor, boxShadow: `0 0 0 1px ${accentColor}40` }
          : undefined
      }
      className={`relative rounded-2xl transition-colors duration-200 overflow-hidden ${
        CARD_VARIANTS[variant]
      } ${selected && !accentColor ? "border-[#39D0BD] ring-1 ring-[#39D0BD]/30" : ""} ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
};
