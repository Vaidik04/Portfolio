"use client";

import React, { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Volume2, VolumeX, ArrowUpRight, Menu, X, Terminal, Sparkles, Zap, Command, Home, Compass, Layers, FlaskConical, Mail, SlidersHorizontal } from "lucide-react";
import { useWorldStore } from "@/store/useWorldStore";
import { proceduralAudio } from "@/lib/proceduralAudio";

interface NavItem {
  num: string;
  name: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { num: "00", name: "Atlas", href: "/atlas" },
  { num: "01", name: "Works", href: "/projects" },
  { num: "02", name: "Arch", href: "/architecture" },
  { num: "03", name: "Lab", href: "/lab" },
  { num: "04", name: "Proof", href: "/proof" },
  { num: "05", name: "About", href: "/about" },
  { num: "06", name: "Certs", href: "/credentials" },
];

const MOBILE_DOCK_ITEMS = [
  { name: "Home", href: "/", icon: Home },
  { name: "Atlas", href: "/atlas", icon: Compass },
  { name: "Works", href: "/projects", icon: Layers },
  { name: "Lab", href: "/lab", icon: FlaskConical },
  { name: "Contact", href: "/contact", icon: Mail },
];

export const Navbar: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [localTime, setLocalTime] = useState("");
  const lastScrollY = useRef(0);
  const pathname = usePathname();
  const { soundEnabled, toggleSound, openTerminal, setPaletteOpen, displayMode, setDisplayMode, scrollProgress, fxDeckOpen, toggleFxDeck, isPlugPulled } = useWorldStore();

  useEffect(() => {
    const updateTime = () => {
      try {
        const timeStr = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date());
        setLocalTime(timeStr);
      } catch {
        setLocalTime("");
      }
    };
    updateTime();
    const interval = setInterval(updateTime, 15000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    let raf = false;
    const handleScroll = () => {
      if (raf) return;
      raf = true;
      requestAnimationFrame(() => {
        raf = false;
        const currentScrollY = Math.max(0, window.scrollY);
        setScrolled(currentScrollY > 24);

        // Ignore tiny bounce deltas so mobile momentum scroll feels calm and rock-solid
        if (currentScrollY > 180 && currentScrollY > lastScrollY.current + 14) {
          setVisible(false);
        } else if (currentScrollY < lastScrollY.current - 12 || currentScrollY <= 180) {
          setVisible(true);
        }
        lastScrollY.current = currentScrollY;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = () => {
    proceduralAudio.tick();
    setMobileMenuOpen(false);
  };

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 pt-[env(safe-area-inset-top)] transition-transform duration-200 border-b will-change-transform ${
          visible ? "translate-y-0" : "-translate-y-full"
        } ${
          scrolled
            ? "bg-[#070C15]/[0.97] md:bg-[#070C15]/92 md:backdrop-blur-lg border-[#91A1B5]/[0.16]"
            : "bg-[#070C15]/[0.9] md:bg-[#070C15]/72 md:backdrop-blur-md border-[#91A1B5]/[0.1]"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-4">
          {/* Left: Personal Engineer Wordmark */}
          <Link
            href="/"
            onClick={handleNavClick}
            className="group flex items-center gap-3 focus:outline-none min-w-0"
          >
            <span className="relative w-7 h-7 rounded-full overflow-hidden border border-white/15 group-hover:border-accent-android/60 transition-colors flex-shrink-0">
              <Image
                src="/assets/vaidik_hero_portrait.jpg"
                alt="Vaidik Gandhi"
                fill
                sizes="28px"
                className="object-cover object-top"
              />
            </span>
            <span className="flex flex-col min-w-0">
              <span className="font-heading font-bold text-xs sm:text-sm tracking-tight text-white truncate">
                VAIDIK GANDHI
              </span>
              <span className="text-[10px] font-mono text-typography-faint flex items-center gap-1 sm:gap-1.5 tabular-mono whitespace-nowrap">
                <span>
                  BHOPAL<span className="hidden sm:inline">, IN</span>
                </span>
                {localTime && (
                  <>
                    <span className="text-white/20">·</span>
                    <span className="text-typography-muted">
                      {localTime.includes(":") ? (
                        <>
                          {localTime.split(":")[0]}
                          <span className="animate-colon-blink text-[#39D0BD]">:</span>
                          {localTime.split(":")[1]}
                        </>
                      ) : (
                        localTime
                      )}
                      <span className="hidden sm:inline"> IST</span>
                    </span>
                  </>
                )}
              </span>
            </span>
          </Link>

          {/* Center: Swiss Hairline Index */}
          <nav className="hidden lg:flex items-center gap-6">
            {NAV_ITEMS.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href));

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={handleNavClick}
                  className={`relative py-1 text-xs font-mono tracking-wide transition-colors flex items-center gap-1.5 ${
                    isActive
                      ? "text-white"
                      : "text-typography-muted hover:text-white"
                  }`}
                >
                  <span className="text-[10px] text-typography-faint tabular-mono">{item.num}</span>
                  <span>{item.name}</span>
                  {isActive && (
                    <motion.span
                      layoutId="navActiveIndicator"
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 380, damping: 30 }
                      }
                      className="absolute -bottom-[19px] inset-x-0 h-[1.5px] bg-[#39D0BD] shadow-[0_0_8px_rgba(57,208,189,0.6)]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right: Mode, Telemetry Tools & Contact */}
          <div className="flex items-center gap-2">
            {/* Dual Mode Switch: 3D vs Editorial Fast (hidden on small phones to keep wordmark untruncated) */}
            <div className="hidden sm:flex items-center p-0.5 rounded-md bg-white/[0.03] border border-white/10 text-[10px] font-mono">
              <button
                type="button"
                onClick={() => setDisplayMode("experience")}
                className={`px-2 py-1 rounded transition-colors flex items-center gap-1 ${
                  displayMode === "experience"
                    ? "bg-white/10 text-white"
                    : "text-typography-faint hover:text-white"
                }`}
                title="3D Interactive Canvas Mode"
              >
                <Sparkles className="w-2.5 h-2.5 text-accent-android" />
                <span>3D</span>
              </button>
              <button
                type="button"
                onClick={() => setDisplayMode("fast")}
                className={`px-2 py-1 rounded transition-colors flex items-center gap-1 ${
                  displayMode === "fast"
                    ? "bg-white/10 text-white"
                    : "text-typography-faint hover:text-white"
                }`}
                title="Fast 2D Editorial Mode (Zero WebGL)"
              >
                <Zap className="w-2.5 h-2.5 text-[#65CFE5]" />
                <span>2D</span>
              </button>
            </div>

            {/* Cmd+K Search Trigger */}
            <button
              type="button"
              onClick={() => {
                proceduralAudio.tick();
                setPaletteOpen(true);
              }}
              className="hidden sm:flex items-center gap-1.5 px-2.5 h-8 rounded-md border border-white/10 bg-white/[0.02] hover:border-white/25 text-[10px] font-mono text-typography-muted hover:text-white transition-colors cursor-pointer"
              title="Command Palette (Ctrl/Cmd + K)"
            >
              <Command className="w-3 h-3 text-accent-android" />
              <span className="hidden md:inline">Search</span>
              <span className="text-white/50">⌘K</span>
            </button>

            {/* Terminal Toggle Button (`) */}
            <button
              type="button"
              onClick={() => {
                proceduralAudio.tick();
                openTerminal();
              }}
              className="hidden sm:flex w-8 h-8 rounded-md border border-white/10 bg-white/[0.02] text-typography-muted hover:text-sky-400 hover:border-sky-400/40 items-center justify-center transition-colors"
              title="Open CLI HUD (`)"
              aria-label="Open CLI Terminal"
            >
              <Terminal className="w-3.5 h-3.5" />
            </button>

            {/* Mobile FX Lab Trigger (Inside Header — Zero Overlap!) */}
            <button
              type="button"
              onClick={toggleFxDeck}
              className={`md:hidden w-9 h-9 rounded-lg border flex items-center justify-center transition-colors active:scale-95 ${
                fxDeckOpen
                  ? "bg-[#39D0BD]/15 border-[#39D0BD]/60 text-[#39D0BD]"
                  : isPlugPulled
                    ? "bg-[#F0A35D]/15 border-[#F0A35D]/55 text-[#F0A35D]"
                    : "bg-white/[0.03] border-white/15 text-[#91A1B5]"
              }`}
              aria-label="Toggle Mobile FX Lab"
              aria-expanded={fxDeckOpen}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
            </button>

            {/* Audio Toggle */}
            <button
              type="button"
              onClick={toggleSound}
              className={`w-9 h-9 rounded-lg border flex items-center justify-center transition-colors ${
                soundEnabled
                  ? "bg-accent-android/15 border-accent-android/50 text-accent-android"
                  : "bg-white/[0.02] border-white/10 text-typography-faint hover:text-white hover:border-white/25"
              }`}
              title={soundEnabled ? "Sound Enabled (Click to Mute)" : "Sound Muted (Click to Enable)"}
              aria-label="Toggle WebAudio feedback"
            >
              {soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            </button>

            {/* Contact CTA */}
            <Link
              href="/contact"
              data-cursor="CONTACT"
              onClick={handleNavClick}
              className="btn-chrome-sweep hidden sm:inline-flex items-center gap-1.5 px-3.5 h-8 rounded-full bg-[#39D0BD] text-[#070C15] hover:bg-[#65CFE5] font-mono font-bold text-[11px] tracking-wide transition-colors shadow-[0_0_20px_-8px_rgba(57,208,189,0.55)]"
            >
              <span>Contact</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>

            {/* Tablet / Mobile Drawer Trigger */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden w-9 h-9 rounded-lg border border-white/15 bg-white/[0.04] flex items-center justify-center text-white"
              aria-label="Toggle navigation drawer"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* 1.5px Scroll Progress Thread (Subpages only; / uses ScrollProgressBeam) */}
        {pathname !== "/" && (
          <div
            aria-hidden="true"
            className="h-[1.5px] w-full bg-gradient-to-r from-[#39D0BD] via-[#65CFE5] to-[#F1F5F9] origin-left transition-transform duration-75"
            style={{ transform: `scaleX(${Math.max(0, Math.min(1, scrollProgress))})` }}
          />
        )}
      </header>

      {/* Mobile Floating Bottom Dock (Phones < md portrait only) */}
      <nav
        aria-label="Mobile quick dock"
        className="md:hidden mobile-dock-hide-landscape fixed bottom-[calc(0.65rem+env(safe-area-inset-bottom))] inset-x-3 z-40 max-w-md mx-auto pointer-events-auto"
      >
        <div className="grid grid-cols-5 items-center p-1.5 rounded-2xl bg-[#0C1524]/[0.97] border border-[rgba(145,161,181,0.24)] shadow-[0_16px_44px_rgba(0,0,0,0.78)]">
          {MOBILE_DOCK_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={handleNavClick}
                className={`relative flex flex-col items-center justify-center gap-0.5 min-h-[48px] py-2 rounded-xl text-[10px] font-mono transition-colors active:scale-95 ${
                  isActive ? "text-[#070C15] font-bold" : "text-[#91A1B5] hover:text-[#F1F5F9]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="mobileDockActivePill"
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 420, damping: 32 }
                    }
                    className="absolute inset-0 rounded-xl bg-[#39D0BD] shadow-[0_0_18px_rgba(57,208,189,0.28)]"
                  />
                )}
                <Icon className="relative z-10 w-4 h-4" />
                <span className="relative z-10 leading-none">{item.name}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Mobile / Tablet Editorial Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[45] bg-[#070C15]/96 backdrop-blur-2xl flex flex-col justify-between p-6 pt-24 pb-[calc(2rem+env(safe-area-inset-bottom))] lg:hidden overflow-y-auto"
          >
            <div className="flex flex-col divide-y divide-[#91A1B5]/[0.12] border-y border-[#91A1B5]/[0.12] my-auto">
              {NAV_ITEMS.map((item, idx) => {
                const isActive =
                  pathname === item.href ||
                  (item.href !== "/" && pathname.startsWith(item.href));

                return (
                  <motion.div
                    key={item.name}
                    initial={shouldReduceMotion ? false : { opacity: 0, x: -14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { duration: 0.25, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }
                    }
                  >
                    <Link
                      href={item.href}
                      onClick={handleNavClick}
                      className={`py-4 flex items-center justify-between transition-colors ${
                        isActive ? "text-[#39D0BD]" : "text-[#F1F5F9] hover:text-[#39D0BD]"
                      }`}
                    >
                      <span className="text-2xl font-heading font-bold tracking-tight">{item.name}</span>
                      <span className="text-xs font-mono text-[#708198]">{item.num}</span>
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            <div className="pt-6 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => {
                  proceduralAudio.tick();
                  setMobileMenuOpen(false);
                  setPaletteOpen(true);
                }}
                className="w-full py-3 rounded-full border border-[#91A1B5]/20 bg-[#0C1524] text-[#F1F5F9] font-mono text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
              >
                <Command className="w-3.5 h-3.5 text-[#39D0BD]" />
                <span>Search Portfolio (⌘K)</span>
              </button>
              <Link
                href="/contact"
                onClick={handleNavClick}
                className="w-full text-center py-3.5 rounded-full bg-[#39D0BD] hover:bg-[#57E0CF] text-[#070C15] font-mono font-bold text-xs uppercase tracking-wider transition-colors"
              >
                Get in touch
              </Link>
              <div className="text-center text-xs font-mono text-[#91A1B5]">
                vaidik.gandhi1@gmail.com
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
