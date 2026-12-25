"use client";

import React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, Info, AlertTriangle, XCircle, X } from "lucide-react";
import { create } from "zustand";
import { useWorldStore } from "@/store/useWorldStore";

export type ToastTone = "success" | "info" | "warning" | "error";

export interface ToastItem {
  id: string;
  title: string;
  description?: string;
  tone: ToastTone;
}

interface ToastStore {
  toasts: ToastItem[];
  push: (item: Omit<ToastItem, "id">) => void;
  dismiss: (id: string) => void;
}

export const useToastStore = create<ToastStore>((set) => ({
  toasts: [],
  push: (item) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    set((state) => ({ toasts: [...state.toasts.slice(-3), { ...item, id }] }));
    setTimeout(() => {
      set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) }));
    }, 2800);
  },
  dismiss: (id) =>
    set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) })),
}));

export const toast = {
  success: (title: string, description?: string) =>
    useToastStore.getState().push({ title, description, tone: "success" }),
  info: (title: string, description?: string) =>
    useToastStore.getState().push({ title, description, tone: "info" }),
  warning: (title: string, description?: string) =>
    useToastStore.getState().push({ title, description, tone: "warning" }),
  error: (title: string, description?: string) =>
    useToastStore.getState().push({ title, description, tone: "error" }),
};

const TONE_ICON = {
  success: <CheckCircle2 className="w-4 h-4 text-[#39D0BD] shrink-0" />,
  info: <Info className="w-4 h-4 text-[#65CFE5] shrink-0" />,
  warning: <AlertTriangle className="w-4 h-4 text-[#F0A35D] shrink-0" />,
  error: <XCircle className="w-4 h-4 text-[#EF7777] shrink-0" />,
};

export const Toaster: React.FC = () => {
  const { toasts, dismiss } = useToastStore();
  const { fxDeckOpen } = useWorldStore();
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      aria-live="polite"
      aria-label="Notifications"
      className={`fixed ${
        fxDeckOpen
          ? "bottom-[calc(5.2rem+env(safe-area-inset-bottom))] top-auto"
          : "top-[calc(4.35rem+env(safe-area-inset-top))]"
      } md:top-auto md:bottom-6 left-1/2 -translate-x-1/2 md:left-auto md:right-6 md:translate-x-0 z-[150] flex flex-col gap-2 w-[calc(100vw-1.5rem)] max-w-sm pointer-events-none`}
    >
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.96 }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { type: "spring", stiffness: 400, damping: 30 }
            }
            className="pointer-events-auto flex items-start gap-3 p-3.5 rounded-xl bg-[#0C1524]/95 backdrop-blur-xl border border-[rgba(145,161,181,0.22)] shadow-[0_16px_40px_rgba(0,0,0,0.65)]"
          >
            {TONE_ICON[t.tone]}
            <div className="min-w-0 flex-1">
              <div className="text-xs font-mono font-semibold text-[#F1F5F9]">
                {t.title}
              </div>
              {t.description && (
                <div className="text-[11px] font-sans text-[#91A1B5] mt-0.5 leading-snug">
                  {t.description}
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={() => dismiss(t.id)}
              aria-label="Dismiss notification"
              className="p-1 rounded-md text-[#708198] hover:text-[#F1F5F9] transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
