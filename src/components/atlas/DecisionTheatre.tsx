"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { DECISION_EXHIBITS } from "@/data/atlas";
import { Card } from "@/components/ds/Card";
import { CodeBlock } from "@/components/ds/CodeBlock";

export const DecisionTheatre: React.FC = () => {
  const [activeId, setActiveId] = useState(DECISION_EXHIBITS[0].id);
  const shouldReduceMotion = useReducedMotion();
  const exhibit = DECISION_EXHIBITS.find((d) => d.id === activeId) || DECISION_EXHIBITS[0];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {DECISION_EXHIBITS.map((item) => {
          const active = item.id === exhibit.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveId(item.id)}
              className={`relative px-4 py-2 rounded-full text-xs font-mono transition-colors cursor-pointer ${
                active
                  ? "text-[#070C15] font-bold"
                  : "bg-[#0C1524] border border-[#91A1B5]/20 text-[#91A1B5] hover:text-[#F1F5F9]"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="decisionTabPill"
                  transition={shouldReduceMotion ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-[#39D0BD] shadow-[0_0_18px_rgba(57,208,189,0.22)]"
                />
              )}
              <span className="relative z-10">{item.title}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={exhibit.id}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
          transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        >
          <Card variant="elevated" className="p-5 sm:p-7 space-y-6">
        <div>
          <div className="text-[10px] font-mono uppercase tracking-widest text-[#39D0BD] mb-1">
            Engineering Decision Dossier
          </div>
          <h3 className="text-xl sm:text-2xl font-heading font-bold text-[#F1F5F9]">
            {exhibit.title}
          </h3>
          <p className="mt-1.5 text-xs sm:text-sm text-[#91A1B5] font-sans">{exhibit.context}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-[#070C15] border border-[#91A1B5]/15">
            <div className="text-[10px] font-mono uppercase tracking-wider text-[#F0A35D] mb-1.5">
              1. Problem
            </div>
            <p className="text-xs sm:text-sm text-[#F1F5F9] font-sans leading-relaxed">
              {exhibit.problem}
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#070C15] border border-[#39D0BD]/25">
            <div className="text-[10px] font-mono uppercase tracking-wider text-[#39D0BD] mb-1.5">
              3. Decision
            </div>
            <p className="text-xs sm:text-sm text-[#F1F5F9] font-sans leading-relaxed">
              {exhibit.decision}
            </p>
          </div>
        </div>

        {/* Approaches Comparison */}
        <div className="space-y-2">
          <div className="text-[10px] font-mono uppercase tracking-wider text-[#91A1B5]">
            2. Evaluated Approaches
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {exhibit.approaches.map((a) => (
              <div
                key={a.name}
                className="p-3.5 rounded-xl bg-[#0C1524] border border-[#91A1B5]/15 text-xs"
              >
                <div className="font-mono font-bold text-[#F1F5F9]">{a.name}</div>
                <div className="font-sans text-[#91A1B5] mt-1 leading-relaxed">{a.verdict}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="p-3.5 rounded-xl bg-[#070C15] border border-[#91A1B5]/12">
            <div className="font-mono text-[10px] uppercase text-[#65CFE5] mb-1">4. Testing</div>
            <p className="text-[#91A1B5] font-sans leading-relaxed">{exhibit.testing}</p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#070C15] border border-[#91A1B5]/12">
            <div className="font-mono text-[10px] uppercase text-[#D6B56E] mb-1">5. Trade-offs</div>
            <p className="text-[#91A1B5] font-sans leading-relaxed">{exhibit.tradeOffs}</p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#070C15] border border-[#91A1B5]/12">
            <div className="font-mono text-[10px] uppercase text-[#F0A35D] mb-1">6. Limitations</div>
            <p className="text-[#91A1B5] font-sans leading-relaxed">{exhibit.limitations}</p>
          </div>
        </div>

        <CodeBlock
          filename={exhibit.filename}
          language={exhibit.language}
          code={exhibit.code}
          highlightLines={exhibit.highlightLines}
          explanation={exhibit.implementation}
        />
          </Card>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
