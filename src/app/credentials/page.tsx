"use client";

import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/navbar/Navbar";
import { FooterSection } from "@/sections/FooterSection";
import { VerifiedCredentialsSection } from "@/sections/VerifiedCredentialsSection";
import { MetricCard, Reveal } from "@/components/ds";
import { CERTIFICATES } from "@/data/certificates";
import { ArrowLeft, Award, ShieldCheck, GraduationCap } from "lucide-react";

export default function CredentialsPage() {
  const nptelCount = CERTIFICATES.filter((c) => c.category === "nptel").length;

  return (
    <div className="min-h-screen bg-[#070C15] text-[#F1F5F9] flex flex-col selection:bg-[#39D0BD] selection:text-[#070C15] relative">
      <Navbar />

      <main className="relative z-10 flex-1 max-w-6xl mx-auto px-4 sm:px-6 pt-24 sm:pt-28 pb-20 w-full">
        <Reveal>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-mono text-[#91A1B5] hover:text-[#39D0BD] transition-colors mb-6"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </Link>

          <div className="pb-8 border-b border-[rgba(145,161,181,0.15)]">
            <div className="text-[11px] font-mono uppercase tracking-widest text-[#39D0BD] mb-2">
              06 // Academic Rigor &amp; Proctored Examinations
            </div>
            <h1 className="swiss-display font-heading font-bold text-[#F1F5F9]">
              Verified Credentials
            </h1>
            <p className="text-[#91A1B5] text-sm sm:text-base max-w-3xl mt-4 font-sans leading-relaxed">
              Formal examinations across Java Systems Programming, Object-Oriented Software Design, Machine Learning, Data Structures, Relational Database Management Systems, and Discrete Mathematics through NPTEL (IIT Kharagpur, IIT Ropar, and Chennai Mathematical Institute).
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
          <MetricCard
            label="Total Records"
            value={CERTIFICATES.length}
            numericValue={CERTIFICATES.length}
            helper="Verified academic & industry records"
            accentColor="#39D0BD"
            icon={<Award className="w-4 h-4" />}
          />
          <MetricCard
            label="NPTEL Courses"
            value={nptelCount}
            numericValue={nptelCount}
            helper="Ministry of Education proctored exams"
            accentColor="#65CFE5"
            icon={<GraduationCap className="w-4 h-4" />}
          />
          <MetricCard
            label="Verification"
            value="Roll IDs"
            helper="Certificate IDs & PDF proof attached"
            accentColor="#D6B56E"
            icon={<ShieldCheck className="w-4 h-4" />}
          />
        </div>

        <Reveal delay={0.08} className="mt-8">
          <VerifiedCredentialsSection />
        </Reveal>
      </main>

      <FooterSection />
    </div>
  );
}
