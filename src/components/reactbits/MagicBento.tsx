"use client";

import React, { useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

interface BentoCellProps {
  children: React.ReactNode;
  className?: string;
  accent?: string;
}

/**
 * Interactive carbon Bento cell with pointer-aware radial border glow.
 * Adapted cleanly from ReactBits MagicBento principles for Tailwind + #050608 palette.
 */
export const BentoCell: React.FC<BentoCellProps> = ({
  children,
  className = "",
  accent = "rgba(61, 220, 132, 0.22)",
}) => {
  const cellRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [pointer, setPointer] = useState({ x: 0, y: 0, active: false });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || e.pointerType !== "mouse" || !cellRef.current) return;
    const rect = cellRef.current.getBoundingClientRect();
    setPointer({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  return (
    <div
      ref={cellRef}
      onPointerMove={handleMove}
      onPointerLeave={() => setPointer((p) => ({ ...p, active: false }))}
      className={`relative rounded-2xl border border-white/[0.08] bg-[#090B10]/95 overflow-hidden transition-colors duration-200 hover:border-white/[0.18] ${className}`}
    >
      {!shouldReduceMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: pointer.active ? 1 : 0,
            background: `radial-gradient(360px circle at ${pointer.x}px ${pointer.y}px, ${accent}, transparent 68%)`,
          }}
        />
      )}
      <div className="relative z-10 h-full flex flex-col">{children}</div>
    </div>
  );
};

interface MagicBentoProps {
  children: React.ReactNode;
  className?: string;
}

export const MagicBento: React.FC<MagicBentoProps> = ({ children, className = "" }) => {
  return (
    <div className={`grid grid-cols-1 md:grid-cols-12 gap-4 ${className}`}>
      {children}
    </div>
  );
};
