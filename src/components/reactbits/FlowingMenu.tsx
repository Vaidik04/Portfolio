"use client";

import React from "react";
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
 * Clean single-pass interactive domain band.
 * Renders each label and description once and animates with CSS transforms.
 */
export const FlowingMenu: React.FC<FlowingMenuProps> = ({ items, className = "" }) => {
  return (
    <div className={`w-full border-y border-[var(--border)] divide-y divide-[var(--border)] ${className}`}>
      {items.map((item) => (
        <Link
          key={item.num}
          href={item.href}
          onClick={() => proceduralAudio.tick()}
          className="group relative flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-6 py-4 sm:py-5 px-3 sm:px-4 transition-colors duration-200 hover:bg-[var(--surface-2)]/70"
        >
          <div className="flex items-center gap-4 min-w-0">
            <span className="text-[11px] font-mono text-[var(--text-faint)] tabular-mono w-6 flex-shrink-0">
              {item.num}
            </span>
            <span className="text-lg sm:text-xl font-heading font-semibold text-[var(--text)] tracking-tight truncate transition-transform duration-200 ease-out group-hover:translate-x-1.5">
              {item.label}
            </span>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-4 min-w-0 pl-10 sm:pl-0">
            <span className="text-xs font-mono text-[var(--text-muted)] group-hover:text-[var(--text)] transition-colors truncate">
              {item.marquee}
            </span>
            <ArrowUpRight className="w-4 h-4 text-[var(--text-faint)] group-hover:text-[var(--accent)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all flex-shrink-0" />
          </div>
        </Link>
      ))}
    </div>
  );
};
