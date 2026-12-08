"use client";

import React, { useEffect } from "react";
import dynamic from "next/dynamic";
import Lenis from "lenis";

const DynamicWorldCanvas = dynamic(
  () => import("@/components/canvas/WorldCanvas").then((m) => m.WorldCanvas),
  { ssr: false }
);
import { CommandPalette } from "@/components/ui/CommandPalette";
import { OfflineBanner } from "@/components/ui/OfflineBanner";
import { BootloaderOverlay } from "@/components/ui/BootloaderOverlay";
import { ScrollProgressBeam } from "@/components/ui/ScrollProgressBeam";
import { DeveloperTerminal } from "@/components/ui/DeveloperTerminal";
import { EasterEggs } from "@/components/ui/EasterEggs";
import { Navbar } from "@/components/navbar/Navbar";

// Clean-Slate 5-Act Personal Engineering Portfolio
import { HeroSection } from "@/sections/HeroSection";
import { SelectedWorksSection } from "@/sections/SelectedWorksSection";
import { AboutCredentialsSection } from "@/sections/AboutCredentialsSection";
import { HomeBeaconTeaser } from "@/sections/HomeBeaconTeaser";
import { FooterSection } from "@/sections/FooterSection";
import ScrollVelocity from "@/components/reactbits/ScrollVelocity";
import ClickSpark from "@/components/reactbits/ClickSpark";

import { useWorldStore } from "@/store/useWorldStore";
import { proceduralAudio } from "@/lib/proceduralAudio";

export default function Home() {
  const { setScrollProgress, setScrollVelocity, setActiveSection, displayMode, manualExploded, scrollProgress } =
    useWorldStore();

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
    });

    lenis.on("scroll", (e: { progress: number; velocity: number }) => {
      const p = Math.max(0, Math.min(1, e.progress));
      setScrollProgress(p);
      setScrollVelocity(e.velocity || 0);

      if (Math.abs(e.velocity) > 1.8) {
        proceduralAudio.whoosh(e.velocity);
      }

      if (p < 0.18) setActiveSection("hero");
      else if (p < 0.45) setActiveSection("flightdeck");
      else if (p < 0.72) setActiveSection("architecture");
      else if (p < 0.88) setActiveSection("about");
      else setActiveSection("contact");
    });

    const handleNativeScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (total > 0) {
        const p = Math.max(0, Math.min(1, window.scrollY / total));
        setScrollProgress(p);
      }
    };
    window.addEventListener("scroll", handleNativeScroll, { passive: true });

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleNativeScroll);
      lenis.destroy();
    };
  }, [setScrollProgress, setScrollVelocity, setActiveSection]);

  return (
    <>
      {/* 1. Unified 3D World Stage (Lazy-loaded on demand in 3D mode) */}
      {displayMode === "experience" && (manualExploded || scrollProgress > 0.86) ? (
        <DynamicWorldCanvas />
      ) : (
        <div
          aria-hidden="true"
          className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#06080D]"
        />
      )}

      {/* 2. Scroll Progress Laser, Bootloader & Offline Sentinel */}
      <ScrollProgressBeam />
      <BootloaderOverlay />
      <OfflineBanner />
      <EasterEggs />

      {/* 3. Keyboard Power Tools (Cmd+K & Backtick CLI) */}
      <CommandPalette />
      <DeveloperTerminal />

      {/* 4. Hairline Swiss Navigation */}
      <Navbar />

      {/* 5. Minimal 4-Act Personal Portfolio Flow with Tactile ClickSpark */}
      <ClickSpark
        sparkColor={["#3B82F6", "#38BDF8", "#F8FAFC"]}
        sparkSize={9}
        sparkRadius={18}
        sparkCount={8}
        duration={420}
      >
        <main className="relative z-10 flex flex-col min-h-screen pointer-events-none w-full max-w-full overflow-x-clip">
          <HeroSection />
          <div className="w-full border-y border-[#E2E8F0]/[0.09] py-3 bg-[#0B101B]/85 pointer-events-auto overflow-x-clip">
            <ScrollVelocity
              texts={[
                "VAIDIK GANDHI · BHOPAL, INDIA · QUIETLY FOCUSED · RESTLESSLY CURIOUS · FIRST PRINCIPLES ·",
                "LEARN BY BUILDING · HONEST SYSTEMS · ZERO SHORTCUTS · REAL-WORLD SOFTWARE ·",
              ]}
              velocity={26}
              className="font-mono text-xs sm:text-sm tracking-[0.22em] text-white/25"
            />
          </div>
          <AboutCredentialsSection />
          <SelectedWorksSection />
          <HomeBeaconTeaser />
          <FooterSection />
        </main>
      </ClickSpark>
    </>
  );
}
