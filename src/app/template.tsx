"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * Pure opacity fade wrapper — deliberately avoids transform / will-change
 * so descendants using position: fixed (Navbar, Bottom Dock, Modals, Toasts)
 * always remain anchored to the true viewport across all mobile browsers.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={
        shouldReduceMotion
          ? { duration: 0 }
          : { duration: 0.22, ease: [0.16, 1, 0.3, 1] }
      }
      className="w-full"
    >
      {children}
    </motion.div>
  );
}
