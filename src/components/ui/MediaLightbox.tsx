"use client";

import React, { useEffect, useRef } from "react";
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
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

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
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, currentIdx, slides.length, onClose, onIndexChange]);

  const handleTouchStart = (e: React.TouchEvent) => {
    if (slides.length <= 1) return;
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null || slides.length <= 1) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const dy = e.changedTouches[0].clientY - touchStartY.current;
    touchStartX.current = null;
    touchStartY.current = null;

    // Trigger slide only on deliberate horizontal swipe
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.35) {
      proceduralAudio.tick();
      if (dx < 0) {
        onIndexChange((currentIdx + 1) % slides.length);
      } else {
        onIndexChange((currentIdx - 1 + slides.length) % slides.length);
      }
    }
  };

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
          className="fixed inset-0 z-[140] bg-black/92 backdrop-blur-lg flex flex-col items-center justify-center p-4 pt-[calc(1rem+env(safe-area-inset-top))] pb-[calc(1rem+env(safe-area-inset-bottom))] sm:p-8"
        >
          {/* Top Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl flex items-center justify-between gap-4 mb-3 sm:mb-4 text-xs font-mono"
          >
            <div className="min-w-0">
              <div className="text-[#F1F5F9] font-semibold truncate">{current.alt}</div>
              {current.caption && (
                <div className="text-[11px] text-[#91A1B5] truncate mt-0.5">
                  {current.caption}
                </div>
              )}
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              {slides.length > 1 && (
                <span className="text-[11px] text-[#91A1B5] tabular-mono">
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
                className="w-11 h-11 rounded-full border border-white/20 bg-[#0C1524] hover:border-[#39D0BD] text-[#F1F5F9] flex items-center justify-center cursor-pointer transition-colors active:scale-95"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Stage (Supports native touch swipe on phones) */}
          <motion.div
            key={current.src}
            initial={{ opacity: 0, scale: 0.96, y: 6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -4 }}
            transition={{ type: "spring", stiffness: 340, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="relative w-full max-w-5xl h-[68dvh] sm:h-[78dvh] rounded-2xl border border-[rgba(145,161,181,0.22)] bg-[#070C15] tech-frame specular-edge overflow-hidden flex items-center justify-center shadow-[0_32px_90px_rgba(0,0,0,0.85)] touch-pan-y"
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
                className="object-contain p-3 sm:p-6 select-none"
                draggable={false}
                priority
              />
            )}

            {slides.length > 1 && (
              <>
                <button
                  type="button"
                  data-cursor="PREV"
                  onClick={() => {
                    proceduralAudio.tick();
                    onIndexChange((currentIdx - 1 + slides.length) % slides.length);
                  }}
                  aria-label="Previous image"
                  className="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full obsidian-glass-strong flex items-center justify-center text-[#F1F5F9] hover:text-[#39D0BD] cursor-pointer transition-colors active:scale-95"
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
                  className="absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full obsidian-glass-strong flex items-center justify-center text-[#F1F5F9] hover:text-[#39D0BD] cursor-pointer transition-colors active:scale-95"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}
          </motion.div>

          {/* Subtle Mobile Swipe Hint */}
          {slides.length > 1 && (
            <div className="sm:hidden mt-3 text-[10px] font-mono uppercase tracking-widest text-[#687B92]">
              Swipe left or right to browse
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
