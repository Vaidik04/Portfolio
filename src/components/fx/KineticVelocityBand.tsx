"use client";

import React, { useEffect, useState } from "react";
import { ScrollVelocity } from "@/components/reactbits/ScrollVelocity";

/**
 * Dual-track velocity-skewed architectural marquee ribbon.
 * Uses pure translateX glide on touch/mobile devices for locked 60/120fps scrolling.
 */
export const KineticVelocityBand: React.FC = () => {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px) and (pointer: fine)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return (
    <section
      aria-label="Engineering capabilities kinetic ribbon"
      className="relative py-5 sm:py-8 w-full overflow-x-clip border-y border-[rgba(145,161,181,0.12)] bg-[#070C15]/85 md:bg-[#070C15]/70 md:backdrop-blur-sm z-10 pointer-events-auto select-none"
    >
      <ScrollVelocity
        texts={[
          "OFFLINE-FIRST · 64-BIT PAISE · SQLCIPHER AES-256 · ESC/POS 240MS",
          "GIRVI · JEWELBILL · ADVOKOSH · PROJECTRA · NODEMELD · QROUTE",
        ]}
        velocity={isDesktop ? 42 : 28}
        numCopies={isDesktop ? 4 : 3}
        skewWithVelocity={isDesktop ? 8 : 0}
        scaleWithVelocity={isDesktop ? 0.04 : 0}
        outlineAlternate
        fadeEdges
        pauseOnHover={isDesktop}
        draggable={isDesktop}
        gap={isDesktop ? 36 : 24}
        separator={<span className="text-[#39D0BD] opacity-75">✦</span>}
        className="font-heading font-bold tracking-[-0.03em] text-[#F1F5F9]/85"
        fontSize="clamp(1.35rem, 3.8vw, 3.4rem)"
      />
    </section>
  );
};
