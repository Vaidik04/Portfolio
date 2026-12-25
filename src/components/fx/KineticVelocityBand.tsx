"use client";

import React from "react";
import { ScrollVelocity } from "@/components/reactbits/ScrollVelocity";

/**
 * Dual-track velocity-skewed architectural marquee ribbon.
 * Reacts physically to scroll direction & momentum and can be grabbed & flung!
 */
export const KineticVelocityBand: React.FC = () => {
  return (
    <section
      aria-label="Engineering capabilities kinetic ribbon"
      className="relative py-6 sm:py-8 w-full overflow-x-clip border-y border-[rgba(145,161,181,0.12)] bg-[#070C15]/70 backdrop-blur-sm z-10 pointer-events-auto select-none"
    >
      <ScrollVelocity
        texts={[
          "OFFLINE-FIRST · 64-BIT PAISE · SQLCIPHER AES-256 · ESC/POS 240MS",
          "GIRVI · JEWELBILL · ADVOKOSH · PROJECTRA · NODEMELD · QROUTE",
        ]}
        velocity={42}
        numCopies={4}
        skewWithVelocity={8}
        scaleWithVelocity={0.04}
        outlineAlternate
        fadeEdges
        pauseOnHover
        draggable
        gap={36}
        separator={<span className="text-[#39D0BD] opacity-75">✦</span>}
        className="font-heading font-bold tracking-[-0.03em] text-[#F1F5F9]/85"
        fontSize="clamp(1.6rem, 3.8vw, 3.4rem)"
      />
    </section>
  );
};
