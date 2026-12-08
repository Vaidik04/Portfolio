"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Expand, Globe } from "lucide-react";
import { proceduralAudio } from "@/lib/proceduralAudio";

export interface ShowreelTile {
  id: string;
  title: string;
  tag: string;
  accent: string;
  image?: string;
  href: string;
  domainUrl?: string;
}

interface ScrollShowreelProps {
  rowA: ShowreelTile[];
  rowB: ShowreelTile[];
  onZoomImage?: (src: string, title: string, caption: string) => void;
}

const TileCard: React.FC<{
  tile: ShowreelTile;
  onZoomImage?: (src: string, title: string, caption: string) => void;
}> = ({ tile, onZoomImage }) => {
  if (tile.image) {
    return (
      <button
        type="button"
        onClick={() => {
          proceduralAudio.tick();
          onZoomImage?.(tile.image!, tile.title, tile.tag);
        }}
        className="group relative w-[240px] sm:w-[300px] h-[168px] sm:h-[200px] flex-none rounded-2xl border border-white/[0.1] bg-[#080A0F] overflow-hidden text-left cursor-zoom-in transition-colors hover:border-white/25"
      >
        <Image
          src={tile.image}
          alt={tile.title}
          fill
          sizes="300px"
          className="object-cover object-top opacity-85 group-hover:opacity-100 group-hover:scale-[1.03] transition-all duration-300"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050608] via-[#050608]/25 to-transparent" />
        <span className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full obsidian-glass flex items-center justify-center text-white/80 group-hover:text-accent-android transition-colors">
          <Expand className="w-3.5 h-3.5" />
        </span>
        <div className="absolute bottom-3 inset-x-3 flex items-end justify-between gap-2">
          <div className="min-w-0">
            <div className="text-xs font-heading font-bold text-white truncate">{tile.title}</div>
            <div className="text-[10px] font-mono text-typography-muted truncate">{tile.tag}</div>
          </div>
          <span
            className="w-2 h-2 rounded-full flex-shrink-0 mb-1"
            style={{ backgroundColor: tile.accent }}
          />
        </div>
      </button>
    );
  }

  return (
    <Link
      href={tile.href}
      onClick={() => proceduralAudio.tick()}
      className="group relative w-[240px] sm:w-[300px] h-[168px] sm:h-[200px] flex-none rounded-2xl border border-white/[0.1] bg-[#090B10] p-4 flex flex-col justify-between overflow-hidden hover:border-white/25 transition-colors"
    >
      <div className="flex items-center justify-between gap-2 text-[10px] font-mono">
        <span className="px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.08] text-white/80 inline-flex items-center gap-1.5">
          {tile.domainUrl && <Globe className="w-3 h-3 text-accent-android" />}
          <span>{tile.domainUrl || "ARCHITECTURE"}</span>
        </span>
        <ArrowUpRight className="w-4 h-4 text-typography-faint group-hover:text-accent-android group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
      </div>

      <div>
        <div className="flex items-center gap-2 mb-1">
          <span
            className="w-2 h-2 rounded-full flex-shrink-0"
            style={{ backgroundColor: tile.accent }}
          />
          <span className="text-sm sm:text-base font-heading font-bold text-white group-hover:text-accent-android transition-colors truncate">
            {tile.title}
          </span>
        </div>
        <div className="text-[11px] font-mono text-typography-muted truncate">{tile.tag}</div>
      </div>
    </Link>
  );
};

export const ScrollShowreel: React.FC<ScrollShowreelProps> = ({
  rowA,
  rowB,
  onZoomImage,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const xRowA = useTransform(scrollYProgress, [0, 1], [-120, 40]);
  const xRowB = useTransform(scrollYProgress, [0, 1], [40, -120]);

  const tripledA = [...rowA, ...rowA, ...rowA];
  const tripledB = [...rowB, ...rowB, ...rowB];

  return (
    <div ref={containerRef} className="relative overflow-hidden py-4 space-y-3 select-none">
      {/* Soft edge vignettes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-24 z-10 bg-gradient-to-r from-[#050608] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-24 z-10 bg-gradient-to-l from-[#050608] to-transparent"
      />

      <motion.div
        style={shouldReduceMotion ? undefined : { x: xRowA }}
        className="flex gap-3 w-max will-change-transform"
      >
        {tripledA.map((tile, i) => (
          <div key={`a-${tile.id}-${i}`} aria-hidden={i >= rowA.length}>
            <TileCard tile={tile} onZoomImage={onZoomImage} />
          </div>
        ))}
      </motion.div>

      <motion.div
        style={shouldReduceMotion ? undefined : { x: xRowB }}
        className="flex gap-3 w-max will-change-transform"
      >
        {tripledB.map((tile, i) => (
          <div key={`b-${tile.id}-${i}`} aria-hidden={i >= rowB.length}>
            <TileCard tile={tile} onZoomImage={onZoomImage} />
          </div>
        ))}
      </motion.div>
    </div>
  );
};
