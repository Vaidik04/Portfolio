"use client";

import React from "react";
import {
  CheckCircle2,
  FlaskConical,
  Cpu,
  Clock,
  AlertCircle,
  WifiOff,
  Radio,
  Layers,
} from "lucide-react";

export type BadgeStatus =
  | "published"
  | "deployed"
  | "prototype"
  | "research"
  | "verified"
  | "simulated"
  | "experimental"
  | "estimated"
  | "unverified"
  | "offline-first"
  | "live"
  | "neutral";

export interface BadgeProps {
  status?: BadgeStatus;
  children: React.ReactNode;
  accentColor?: string;
  className?: string;
}

const STATUS_CONFIG: Record<
  BadgeStatus,
  { classes: string; icon?: React.ComponentType<{ className?: string }> }
> = {
  published: {
    classes: "bg-[#39D0BD]/12 text-[#39D0BD] border-[#39D0BD]/35",
    icon: CheckCircle2,
  },
  deployed: {
    classes: "bg-[#65CFE5]/12 text-[#65CFE5] border-[#65CFE5]/35",
    icon: Radio,
  },
  prototype: {
    classes: "bg-[#F0A35D]/12 text-[#F0A35D] border-[#F0A35D]/35",
    icon: Layers,
  },
  research: {
    classes: "bg-[#79A9ED]/12 text-[#79A9ED] border-[#79A9ED]/35",
    icon: FlaskConical,
  },
  verified: {
    classes: "bg-[#39D0BD]/14 text-[#39D0BD] border-[#39D0BD]/40",
    icon: CheckCircle2,
  },
  simulated: {
    classes: "bg-[#D6B56E]/14 text-[#D6B56E] border-[#D6B56E]/40",
    icon: Cpu,
  },
  experimental: {
    classes: "bg-[#79A9ED]/14 text-[#79A9ED] border-[#79A9ED]/40",
    icon: FlaskConical,
  },
  estimated: {
    classes: "bg-[#F0A35D]/14 text-[#F0A35D] border-[#F0A35D]/40",
    icon: Clock,
  },
  unverified: {
    classes: "bg-rose-500/12 text-rose-300 border-rose-500/35",
    icon: AlertCircle,
  },
  "offline-first": {
    classes: "bg-[#132238] text-[#65CFE5] border-[#65CFE5]/30",
    icon: WifiOff,
  },
  live: {
    classes: "bg-[#39D0BD]/15 text-[#39D0BD] border-[#39D0BD]/40",
    icon: Radio,
  },
  neutral: {
    classes: "bg-[#132238] text-[#91A1B5] border-[#91A1B5]/20",
  },
};

export const Badge: React.FC<BadgeProps> = ({
  status = "neutral",
  children,
  accentColor,
  className = "",
}) => {
  const cfg = STATUS_CONFIG[status];
  const Icon = cfg.icon;

  return (
    <span
      style={
        accentColor
          ? {
              color: accentColor,
              borderColor: `${accentColor}4D`,
              backgroundColor: `${accentColor}1A`,
            }
          : undefined
      }
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border text-[10px] font-mono uppercase tracking-wider whitespace-nowrap ${
        accentColor ? "" : cfg.classes
      } ${className}`}
    >
      {Icon && <Icon className="w-3 h-3 flex-shrink-0" aria-hidden="true" />}
      <span>{children}</span>
    </span>
  );
};
