"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ExternalLink, FileText, ChevronRight } from "lucide-react";
import { CERTIFICATES, Certificate } from "@/data/certificates";
import { proceduralAudio } from "@/lib/proceduralAudio";
import { Badge, Dialog, Tabs } from "@/components/ds";

export const VerifiedCredentialsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"all" | "nptel" | "hackerrank" | "udemy">("all");
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const filteredCerts = CERTIFICATES.filter((cert) => {
    if (activeTab === "all") return true;
    return cert.category === activeTab;
  });

  return (
    <section
      id="credentials"
      className="relative py-6 w-full z-10 pointer-events-auto"
    >
      {/* Tabs */}
      <div className="mb-8">
        <Tabs
          ariaLabel="Filter verified credentials"
          value={activeTab}
          onChange={(val) => {
            proceduralAudio.tick();
            setActiveTab(val);
          }}
          options={[
            { id: "all", label: "All Records", count: CERTIFICATES.length },
            { id: "nptel", label: "IIT / NPTEL", count: CERTIFICATES.filter((c) => c.category === "nptel").length },
            { id: "hackerrank", label: "HackerRank", count: CERTIFICATES.filter((c) => c.category === "hackerrank").length },
            { id: "udemy", label: "Specializations", count: CERTIFICATES.filter((c) => c.category === "udemy").length },
          ]}
        />
      </div>

      {/* Credentials Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredCerts.map((cert, idx) => (
          <motion.button
            key={cert.id}
            type="button"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={shouldReduceMotion ? undefined : { y: -3 }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { duration: 0.28, delay: Math.min(idx * 0.03, 0.24), ease: [0.16, 1, 0.3, 1] }
            }
            onClick={() => {
              proceduralAudio.tick();
              setSelectedCert(cert);
            }}
            className="text-left group p-5 rounded-2xl bg-[#0C1524] border border-[rgba(145,161,181,0.14)] hover:border-[#39D0BD]/40 transition-colors duration-300 flex flex-col justify-between cursor-pointer hover:shadow-[0_12px_36px_rgba(0,0,0,0.45)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#39D0BD]"
          >
            <div>
              <div className="flex items-center justify-between text-[11px] font-mono text-[#708198] mb-3">
                <Badge status="verified">
                  {cert.score || cert.badge || "Verified"}
                </Badge>
                <span className="tabular-nums">{cert.date}</span>
              </div>

              <h3 className="text-base font-heading font-bold text-[#F1F5F9] group-hover:text-[#39D0BD] transition-colors">
                {cert.title}
              </h3>

              <p className="text-xs font-sans text-[#91A1B5] mt-1.5">
                {cert.issuer}
              </p>

              <p className="text-[11px] font-sans text-[#708198] leading-relaxed mt-2.5 line-clamp-2">
                {cert.description}
              </p>
            </div>

            <div className="w-full pt-4 mt-4 border-t border-[rgba(145,161,181,0.1)] flex items-center justify-between text-[11px] font-mono text-[#708198]">
              {cert.credentialId ? (
                <span className="truncate max-w-[170px]">ID: {cert.credentialId}</span>
              ) : (
                <span>Formal Record</span>
              )}

              <span className="text-[#65CFE5] inline-flex items-center gap-1 group-hover:underline">
                <span>View Proof</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Accessible Modal Dialog */}
      <Dialog
        open={Boolean(selectedCert)}
        onClose={() => setSelectedCert(null)}
        title={selectedCert?.title ?? ""}
        description={selectedCert ? `${selectedCert.issuer} · ${selectedCert.date}` : undefined}
        variant="sheet"
      >
        {selectedCert && (
          <div className="flex flex-col gap-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
              <div className="p-3.5 rounded-xl bg-[#0A1320] border border-[rgba(145,161,181,0.14)]">
                <div className="text-[#708198] text-[10px] uppercase tracking-wider">Score / Result</div>
                <div className="text-[#F1F5F9] font-bold mt-1">
                  {selectedCert.score || "Passed with Distinction"}
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-[#0A1320] border border-[rgba(145,161,181,0.14)]">
                <div className="text-[#708198] text-[10px] uppercase tracking-wider">Roll / Credential ID</div>
                <div className="text-[#39D0BD] font-bold mt-1 truncate">
                  {selectedCert.credentialId || "Verified"}
                </div>
              </div>
            </div>

            <div>
              <div className="text-xs font-mono text-[#91A1B5] uppercase tracking-wider mb-2">
                Skills Tested &amp; Mastered
              </div>
              <div className="flex flex-wrap gap-1.5">
                {selectedCert.skillsLearned.map((skill, idx) => (
                  <span
                    key={idx}
                    className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-[#132238] border border-[rgba(145,161,181,0.14)] text-[#F1F5F9]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <p className="text-xs font-sans text-[#91A1B5] leading-relaxed bg-[#0A1320] p-3.5 rounded-xl border border-[rgba(145,161,181,0.14)]">
              {selectedCert.description}
            </p>

            {selectedCert.fileUrl && (
              <div className="flex justify-end">
                <a
                  href={selectedCert.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-xl bg-[#39D0BD] text-[#070C15] font-mono font-bold text-xs hover:bg-[#57E0CF] transition-colors"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Open PDF Certificate</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            )}
          </div>
        )}
      </Dialog>
    </section>
  );
};
