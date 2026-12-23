"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { TopoField } from "@/components/graphics/TopoField";

/**
 * Ambient architectural coordinate grid & subtle topographic atmosphere
 * rendered cleanly behind inner routes while keeping mobile lightweight.
 */
export const AmbientGridAtmosphere: React.FC = () => {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
    >
      {/* Subtle Top Horizon Teal Sheen */}
      <div
        className="absolute inset-x-0 top-0 h-[42vh]"
        style={{
          background:
            "radial-gradient(ellipse 75% 58% at 50% -10%, rgba(57, 208, 189, 0.085), rgba(19, 34, 56, 0.14) 55%, transparent 100%)",
        }}
      />

      {/* Precision Blueprint Coordinate Grid */}
      <div className="hero-coord-grid absolute inset-0 opacity-55" />

      {/* Mount Live Topographic Isoline Canvas only on tablet/desktop inner routes */}
      {!isHome && isDesktop && (
        <div className="absolute inset-0 opacity-65">
          <TopoField opacity={0.4} levels={5} speed={0.2} interactive={false} />
        </div>
      )}

      {/* Corner Registration Reticles (Desktop Only) */}
      <div className="hidden xl:block">
        <span className="fixed top-20 left-5 w-3 h-3 border-t border-l border-[#39D0BD]/28" />
        <span className="fixed top-20 right-5 w-3 h-3 border-t border-r border-[#65CFE5]/28" />
        <span className="fixed bottom-5 left-5 w-3 h-3 border-b border-l border-[#65CFE5]/22" />
        <span className="fixed bottom-5 right-5 w-3 h-3 border-b border-r border-[#39D0BD]/22" />
        <span className="fixed top-1/2 -translate-y-1/2 left-4 -rotate-90 origin-left text-[9px] font-mono tracking-[0.26em] text-[#687B92]/45 uppercase select-none">
          23.2599°N // 77.4126°E
        </span>
      </div>
    </div>
  );
};
