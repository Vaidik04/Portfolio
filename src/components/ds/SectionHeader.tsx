"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  index,
  eyebrow,
  title,
  description,
  action,
  className,
}) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={
        shouldReduceMotion
          ? { duration: 0 }
          : { duration: 0.34, ease: [0.16, 1, 0.3, 1] }
      }
      className={cn(
        "flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[rgba(145,161,181,0.15)]",
        className
      )}
    >
      <div className="min-w-0">
        <div className="text-[11px] font-mono uppercase tracking-widest text-[#39D0BD] mb-2 flex items-center gap-2">
          <span className="tabular-nums text-[#708198]">{index}</span>
          <span aria-hidden="true" className="w-3 h-px bg-[#39D0BD]/60" />
          <span>{eyebrow}</span>
        </div>
        <h2 className="swiss-heading font-heading font-bold text-[#F1F5F9]">
          {title}
        </h2>
        {description && (
          <p className="mt-2.5 text-sm sm:text-base text-[#91A1B5] font-sans max-w-2xl leading-relaxed">
            {description}
          </p>
        )}
      </div>
      {action && <div className="flex-shrink-0">{action}</div>}
    </motion.div>
  );
};
