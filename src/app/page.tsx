"use client";

import React, { useEffect } from "react";
import { OfflineBanner } from "@/components/ui/OfflineBanner";
import { BootloaderOverlay } from "@/components/ui/BootloaderOverlay";
import { ScrollProgressBeam } from "@/components/ui/ScrollProgressBeam";
import { EasterEggs } from "@/components/ui/EasterEggs";
import { Navbar } from "@/components/navbar/Navbar";

// 5-Act Personal Engineering Portfolio
import { HeroSection } from "@/sections/HeroSection";
import { SelectedWorksSection } from "@/sections/SelectedWorksSection";
import { EngineeringFlexBento } from "@/sections/EngineeringFlexBento";
import { ClosingStatementSection } from "@/sections/ClosingStatementSection";
import { FooterSection } from "@/sections/FooterSection";
import { SignalFlowStrip } from "@/components/graphics/SignalFlowStrip";
import ClickSpark from "@/components/reactbits/ClickSpark";

import { useWorldStore } from "@/store/useWorldStore";
import { proceduralAudio } from "@/lib/proceduralAudio";

export default function Home() {
  const { setScrollProgress, setActiveSection } = useWorldStore();

  useEffect(() => {
    let rafPending = false;
    let lastProgress = -1;
    let lastSection = "";

    const updateScroll = () => {
      rafPending = false;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (total <= 0) return;
      const p = Math.max(0, Math.min(1, window.scrollY / total));

      if (Math.abs(p - lastProgress) > 0.004) {
        lastProgress = p;
        setScrollProgress(p);
      }

      const nextSection =
        p < 0.18
          ? "hero"
          : p < 0.45
            ? "flightdeck"
            : p < 0.72
              ? "architecture"
              : p < 0.88
                ? "about"
                : "contact";

      if (nextSection !== lastSection) {
        lastSection = nextSection;
        setActiveSection(nextSection);
      }
    };

    const handleScroll = () => {
      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(updateScroll);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    updateScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [setScrollProgress, setActiveSection]);

  return (
    <>
      {/* 1. Sovereign Navy Backdrop */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#070C15]"
      />

      {/* 2. Scroll Progress Laser, Bootloader & Offline Sentinel */}
      <ScrollProgressBeam />
      <BootloaderOverlay />
      <OfflineBanner />
      <EasterEggs />

      {/* 3. Hairline Swiss Navigation */}
      <Navbar />

      {/* 5. 5-Act Personal Portfolio Flow with Tactile ClickSpark */}
      <ClickSpark
        sparkColor={["#39D0BD", "#65CFE5", "#F1F5F9"]}
        sparkSize={9}
        sparkRadius={18}
        sparkCount={8}
        duration={420}
      >
        <main className="relative z-10 flex flex-col min-h-screen pointer-events-auto w-full max-w-full overflow-x-clip">
          <HeroSection />
          <SignalFlowStrip />
          <SelectedWorksSection />
          <EngineeringFlexBento />
          <ClosingStatementSection />
          <FooterSection />
        </main>
      </ClickSpark>
    </>
  );
}
