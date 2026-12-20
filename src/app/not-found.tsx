"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, Compass } from "lucide-react";

export default function NotFound() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <main className="min-h-screen bg-[#070C15] text-[#F1F5F9] flex flex-col justify-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : { duration: 0.35, ease: [0.16, 1, 0.3, 1] }
        }
        className="rounded-2xl bg-[#0C1524] border border-[rgba(145,161,181,0.16)] p-8 sm:p-12"
      >
        <div className="text-[11px] font-mono uppercase tracking-widest text-[#39D0BD] mb-3 inline-flex items-center gap-2">
          <Compass className="w-3.5 h-3.5" />
          <span>404 // Route Not Found</span>
        </div>
        <h1 className="swiss-display font-heading font-bold text-[#F1F5F9]">
          Page not found.
        </h1>
        <p className="mt-4 text-sm sm:text-base text-[#91A1B5] font-sans max-w-lg leading-relaxed">
          The route you requested does not exist or has moved. Return to the main portfolio, inspect the Engineering Atlas, or browse the project catalog.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href="/"
            className="btn-chrome-sweep inline-flex items-center gap-2 px-5 min-h-[44px] rounded-full bg-[#39D0BD] text-[#070C15] hover:bg-[#57E0CF] font-mono font-bold text-xs uppercase tracking-wider transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/atlas"
            className="inline-flex items-center gap-2 px-5 min-h-[44px] rounded-full bg-[#132238] border border-[rgba(145,161,181,0.2)] hover:border-[#39D0BD]/50 text-[#F1F5F9] font-mono text-xs uppercase tracking-wider transition-colors"
          >
            <span>Engineering Atlas</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#39D0BD]" />
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-4 min-h-[44px] text-xs font-mono text-[#91A1B5] hover:text-[#F1F5F9] transition-colors"
          >
            <span>All Projects</span>
          </Link>
        </div>
      </motion.div>
    </main>
  );
}
