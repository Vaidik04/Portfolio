"use client";

import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/navbar/Navbar";
import { FooterSection } from "@/sections/FooterSection";
import { DeployBeaconSection } from "@/sections/DeployBeaconSection";
import { Reveal } from "@/components/ds";
import { ArrowLeft } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#070C15] text-[#F1F5F9] flex flex-col selection:bg-[#39D0BD] selection:text-[#070C15] relative">
      <Navbar />

      <main className="relative z-10 flex-1 max-w-6xl mx-auto px-4 sm:px-6 pt-24 sm:pt-28 pb-20 w-full">
        <Reveal>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-mono text-[#91A1B5] hover:text-[#39D0BD] transition-colors mb-4"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </Link>
        </Reveal>

        <Reveal delay={0.06}>
          <DeployBeaconSection />
        </Reveal>
      </main>

      <FooterSection />
    </div>
  );
}
