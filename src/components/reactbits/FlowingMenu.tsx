"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { proceduralAudio } from "@/lib/proceduralAudio";

export interface FlowingMenuItem {
  num: string;
  label: string;
  marquee: string;
  meta: string;
  href: string;
  accent?: string;
}

interface FlowingMenuProps {
  items: FlowingMenuItem[];
  className?: string;
}

/**
 * Horizontal marquee-hover domain band adapted from ReactBits FlowingMenu
 * using Lucide icons and #050608 / #3DDC84 architectural styling.
 */
export const FlowingMenu: React.FC<FlowingMenuProps> = ({ items, className = "" }) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <div className={`w-full border-y border-white/[0.08] divide-y divide-white/[0.08] ${className}`}>
      {items.map((item, idx) => {
        const isHovered = hoveredIdx === idx;
        return (
          <Link
            key={item.num}
            href={item.href}
            onMouseEnter={() => setHoveredIdx(idx)}
            onMouseLeave={() => setHoveredIdx(null)}
            onFocus={() => setHoveredIdx(idx)}
            onBlur={() => setHoveredIdx(null)}
            onClick={() => proceduralAudio.tick()}
            className="group relative block overflow-hidden py-4 sm:py-5 px-2 sm:px-4 transition-colors"
          >
            {/* Default resting row */}
            <div
              className={`flex items-center justify-between gap-4 transition-opacity duration-200 ${
                isHovered ? "opacity-0" : "opacity-100"
              }`}
            >
              <div className="flex items-center gap-4 min-w-0">
                <span className="text-[11px] font-mono text-typography-faint tabular-mono w-6 flex-shrink-0">
                  {item.num}
                </span>
                <span className="text-lg sm:text-xl font-heading font-bold text-white tracking-tight truncate">
                  {item.label}
                </span>
              </div>
              <div className="flex items-center gap-3 flex-shrink-0">
                <span className="hidden sm:inline text-[11px] font-mono text-typography-muted">
                  {item.meta}
                </span>
                <ArrowUpRight className="w-4 h-4 text-typography-faint" />
              </div>
            </div>

            {/* Hover Marquee Overlay */}
            <div
              aria-hidden="true"
              className={`absolute inset-0 overflow-hidden flex items-center bg-[#F4F4F5] text-[#050608] transition-all duration-200 pointer-events-none ${
                isHovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
              }`}
            >
              <div className="flex w-max shrink-0 items-center whitespace-nowrap animate-flowing-marquee font-mono text-xs sm:text-sm font-bold uppercase tracking-wider">
                {[0, 1, 2, 3].map((copy) => (
                  <span key={copy} className="inline-flex shrink-0 items-center gap-4 px-5">
                    <span>{item.label}</span>
                    <span
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ backgroundColor: item.accent || "#38BDF8" }}
                    />
                    <span className="font-normal opacity-80">{item.marquee}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                ))}
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
};
