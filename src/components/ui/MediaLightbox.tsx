"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { proceduralAudio } from "@/lib/proceduralAudio";

export interface LightboxSlide {
  src: string;
  alt: string;
  caption?: string;
}

interface MediaLightboxProps {
  slides: LightboxSlide[];
  activeIndex: number | null;
  onClose: () => void;
  onIndexChange: (index: number) => void;
}

export const MediaLightbox: React.FC<MediaLightboxProps> = ({
  slides,
  activeIndex,
  onClose,
  onIndexChange,
}) => {
  const isOpen = activeIndex !== null && slides.length > 0;
  const currentIdx = activeIndex ?? 0;
  const current = slides[currentIdx];

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowRight" && slides.length > 1) {
        proceduralAudio.tick();
        onIndexChange((currentIdx + 1) % slides.length);
      } else if (e.key === "ArrowLeft" && slides.length > 1) {
        proceduralAudio.tick();
        onIndexChange((currentIdx - 1 + slides.length) % slides.length);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, currentIdx, slides.length, onClose, onIndexChange]);

  return (
    <AnimatePresence>
      {isOpen && current && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={current.alt}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-[140] bg-black/90 backdrop-blur-xl flex flex-col items-center justify-center p-4 sm:p-8"
        >
          {/* Top Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl flex items-center justify-between gap-4 mb-4 text-xs font-mono"
          >
            <div className="min-w-0">
              <div className="text-white font-semibold truncate">{current.alt}</div>
              {current.caption && (
                <div className="text-[11px] text-typography-muted truncate mt-0.5">
                  {current.caption}
                </div>
              )}
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              {slides.length > 1 && (
                <span className="text-[11px] text-typography-faint tabular-mono">
                  {String(currentIdx + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
                </span>
              )}
              <button
                type="button"
                onClick={() => {
                  proceduralAudio.tick();
                  onClose();
                }}
                aria-label="Close lightbox"
                className="w-9 h-9 rounded-md border border-white/15 bg-white/[0.04] hover:border-white/40 text-white flex items-center justify-center cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Stage */}
          <motion.div
            key={current.src}
            initial={{ opacity: 0, scale: 0.94, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -6 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl h-[70vh] sm:h-[78vh] rounded-2xl border border-[rgba(145,161,181,0.22)] bg-[#070C15] tech-frame specular-edge overflow-hidden flex items-center justify-center shadow-[0_32px_90px_rgba(0,0,0,0.85)]"
          >
            {current.src.toLowerCase().endsWith(".pdf") ? (
              <iframe
                src={current.src}
                title={current.alt}
                className="w-full h-full border-0 bg-white"
              />
            ) : (
              <Image
                src={current.src}
                alt={current.alt}
                fill
                sizes="(max-width: 1024px) 96vw, 80vw"
                className="object-contain p-3 sm:p-6"
                priority
              />
            )}

            {slides.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => {
                    proceduralAudio.tick();
                    onIndexChange((currentIdx - 1 + slides.length) % slides.length);
                  }}
                  aria-label="Previous image"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full obsidian-glass-strong flex items-center justify-center text-white hover:text-accent-android cursor-pointer transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  data-cursor="NEXT"
                  onClick={() => {
                    proceduralAudio.tick();
                    onIndexChange((currentIdx + 1) % slides.length);
                  }}
                  aria-label="Next image"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full obsidian-glass-strong flex items-center justify-center text-white hover:text-accent-android cursor-pointer transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
