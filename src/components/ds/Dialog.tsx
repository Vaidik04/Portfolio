"use client";

import React, { useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface DialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  maxWidthClass?: string;
  variant?: "modal" | "sheet";
  children: React.ReactNode;
}

export const Dialog: React.FC<DialogProps> = ({
  open,
  onClose,
  title,
  description,
  maxWidthClass = "max-w-lg",
  variant = "modal",
  children,
}) => {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const prevFocused = document.activeElement as HTMLElement | null;
    const frame = requestAnimationFrame(() => closeBtnRef.current?.focus());

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("keydown", handleKey);
      prevFocused?.focus?.();
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="ds-dialog-title"
          aria-describedby={description ? "ds-dialog-desc" : undefined}
          onClick={onClose}
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.18 }}
          className={cn(
            "fixed inset-0 z-[130] bg-[#070C15]/80 backdrop-blur-md flex justify-center p-0 sm:p-4",
            variant === "sheet" ? "items-end sm:items-center" : "items-center"
          )}
        >
          <motion.div
            onClick={(e) => e.stopPropagation()}
            initial={
              shouldReduceMotion
                ? false
                : variant === "sheet"
                  ? { opacity: 0, y: 28, scale: 0.98 }
                  : { opacity: 0, scale: 0.95, y: 10 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : variant === "sheet"
                  ? { opacity: 0, y: 20, scale: 0.98 }
                  : { opacity: 0, scale: 0.96, y: 8 }
            }
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { type: "spring", stiffness: 380, damping: 30 }
            }
            className={cn(
              "w-full bg-[#0C1524] border border-[rgba(145,161,181,0.22)] shadow-[0_24px_80px_rgba(0,0,0,0.75)] flex flex-col max-h-[90vh] overflow-hidden",
              variant === "sheet"
                ? "rounded-t-3xl sm:rounded-2xl"
                : "rounded-2xl mx-3 sm:mx-0",
              maxWidthClass
            )}
          >
            <div className="flex items-start justify-between gap-4 px-5 py-4 border-b border-[rgba(145,161,181,0.14)] bg-[#132238]/60">
              <div className="min-w-0">
                <h2 id="ds-dialog-title" className="text-base font-heading font-bold text-[#F1F5F9]">
                  {title}
                </h2>
                {description && (
                  <p id="ds-dialog-desc" className="text-xs font-sans text-[#91A1B5] mt-0.5">
                    {description}
                  </p>
                )}
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close dialog"
                className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-lg border border-[rgba(145,161,181,0.18)] text-[#91A1B5] hover:text-[#F1F5F9] hover:border-[rgba(145,161,181,0.35)] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="overflow-y-auto p-5">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
