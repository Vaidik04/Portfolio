"use client";

import React, { useEffect } from "react";
import dynamic from "next/dynamic";
import { OfflineBanner } from "@/components/ui/OfflineBanner";
import { BootloaderOverlay } from "@/components/ui/BootloaderOverlay";
import { ScrollProgressBeam } from "@/components/ui/ScrollProgressBeam";
import { EasterEggs } from "@/components/ui/EasterEggs";
import { Navbar } from "@/components/navbar/Navbar";

// Tight, High-Impact 5-Act Personal Engineering Portfolio
import { HeroSection } from "@/sections/HeroSection";
import { KineticVelocityBand } from "@/components/fx/KineticVelocityBand";
import { SelectedWorksSection } from "@/sections/SelectedWorksSection";
import { ClosingStatementSection } from "@/sections/ClosingStatementSection";
import { FooterSection } from "@/sections/FooterSection";
import ClickSpark from "@/components/reactbits/ClickSpark";

import { useWorldStore } from "@/store/useWorldStore";

// Lazy-load the Three.js / React Three Fiber interactive 3D core
const InteractiveMonolithStage = dynamic(
  () =>
    import("@/components/fx/InteractiveMonolithStage").then(
      (m) => m.InteractiveMonolithStage
    ),
  { ssr: false }
);

export default function Home() {
  const { setScrollProgress, setActiveSection, isPlugPulled, isOffline } =
    useWorldStore();
  const disconnected = isPlugPulled || isOffline;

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
        p < 0.22
          ? "hero"
          : p < 0.56
            ? "flightdeck"
            : p < 0.82
              ? "architecture"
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
      {/* 1. Sovereign Navy Backdrop (Shifts subtly when Pull the Plug is active) */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#070C15] transition-all duration-700"
        style={
          disconnected
            ? {
                boxShadow: "inset 0 0 140px rgba(240, 163, 93, 0.14)",
              }
            : undefined
        }
      />

      {/* 2. Scroll Progress Laser, Bootloader & Offline Sentinel */}
      <ScrollProgressBeam />
      <BootloaderOverlay />
      <OfflineBanner />
      <EasterEggs />

      {/* 3. Hairline Swiss Navigation */}
      <Navbar />

      {/* 4. Focused 5-Act Hyper-Interactive Flow (No Endless Scroll!) */}
      <ClickSpark
        sparkColor={
          disconnected
            ? ["#F0A35D", "#D6B56E", "#F1F5F9"]
            : ["#39D0BD", "#65CFE5", "#F1F5F9"]
        }
        sparkSize={9}
        sparkRadius={20}
        sparkCount={8}
        duration={420}
      >
        <main className="relative z-10 flex flex-col min-h-screen pointer-events-auto w-full max-w-full overflow-x-clip">
          <HeroSection />
          <KineticVelocityBand />
          <SelectedWorksSection />
          <InteractiveMonolithStage />
          <ClosingStatementSection />
          <FooterSection />
        </main>
      </ClickSpark>
    </>
  );
}
