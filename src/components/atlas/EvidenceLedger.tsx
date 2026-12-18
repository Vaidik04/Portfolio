"use client";

import React, { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Search } from "lucide-react";
import { EVIDENCE_RECORDS, type EvidenceStatus } from "@/data/atlas";
import { Badge, type BadgeStatus } from "@/components/ds/Badge";
import { Card } from "@/components/ds/Card";

const STATUS_TO_BADGE: Record<EvidenceStatus, BadgeStatus> = {
  Verified: "verified",
  Simulated: "simulated",
  Experimental: "experimental",
  Estimated: "estimated",
  Unverified: "unverified",
};

export const EvidenceLedger: React.FC = () => {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<EvidenceStatus | "All">("All");
  const shouldReduceMotion = useReducedMotion();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return EVIDENCE_RECORDS.filter((rec) => {
      const matchesStatus = statusFilter === "All" || rec.status === statusFilter;
      const matchesQuery =
        !q ||
        rec.claim.toLowerCase().includes(q) ||
        rec.category.toLowerCase().includes(q) ||
        rec.source.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [query, statusFilter]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 p-4 rounded-2xl bg-[#0C1524] border border-[#91A1B5]/15">
        <div className="flex flex-wrap items-center gap-1.5">
          {(["All", "Verified", "Simulated", "Experimental", "Estimated"] as const).map((st) => {
            const active = statusFilter === st;
            return (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 rounded-full text-[11px] font-mono transition-colors cursor-pointer ${
                  active
                    ? "bg-[#39D0BD] text-[#070C15] font-bold"
                    : "bg-[#132238] text-[#91A1B5] hover:text-[#F1F5F9]"
                }`}
              >
                {st}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-64">
          <Search className="w-3.5 h-3.5 text-[#91A1B5] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter claims or sources..."
            aria-label="Search Evidence Ledger"
            className="w-full pl-8 pr-3 py-1.5 rounded-full bg-[#070C15] border border-[#91A1B5]/20 focus:border-[#39D0BD] text-xs font-mono text-[#F1F5F9] placeholder:text-[#687B92] focus:outline-none"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <Card variant="standard" className="p-8 text-center text-xs font-mono text-[#91A1B5]">
          No evidence records match your filter.
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((rec, idx) => (
            <motion.div
              key={rec.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={shouldReduceMotion ? undefined : { y: -3 }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { duration: 0.25, delay: Math.min(idx * 0.04, 0.2), ease: [0.16, 1, 0.3, 1] }
              }
            >
              <Card variant="standard" className="p-5 space-y-3 flex flex-col justify-between h-full">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#65CFE5]">
                    {rec.category}
                  </span>
                  <Badge status={STATUS_TO_BADGE[rec.status]}>{rec.status}</Badge>
                </div>
                <h4 className="text-base font-heading font-bold text-[#F1F5F9]">{rec.claim}</h4>
                <p className="text-xs text-[#91A1B5] font-sans leading-relaxed">
                  {rec.description}
                </p>
              </div>

              <div className="pt-3 border-t border-[#91A1B5]/12 space-y-1.5 text-[11px] font-mono">
                <div className="text-[#F1F5F9]">
                  <span className="text-[#687B92]">Source:</span> {rec.source}
                </div>
                <div className="text-[#91A1B5]">
                  <span className="text-[#687B92]">Method:</span> {rec.methodology}
                </div>
                <div className="text-[#91A1B5]">
                  <span className="text-[#687B92]">Limits:</span> {rec.limitations}
                </div>
                <div className="flex justify-between text-[10px] text-[#687B92] pt-1">
                  <span>{rec.appVersion}</span>
                  <span>Verified: {rec.verificationDate}</span>
                </div>
              </div>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};
