"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useWorldStore } from "@/store/useWorldStore";

export const CustomCursor: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [domHovered, setDomHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [domCursorText, setDomCursorText] = useState("");

  const { cursorText: worldCursorText } = useWorldStore();

  const mouseX = useMotionValue(-120);
  const mouseY = useMotionValue(-120);

  // Outer reticle trails with tuned physical spring
  const ringX = useSpring(mouseX, { damping: 24, stiffness: 290, mass: 0.45 });
  const ringY = useSpring(mouseY, { damping: 24, stiffness: 290, mass: 0.45 });

  // Pill badge trails slightly tighter so label never lags awkwardly
  const pillX = useSpring(mouseX, { damping: 28, stiffness: 420 });
  const pillY = useSpring(mouseY, { damping: 28, stiffness: 420 });

  const activeText = worldCursorText || domCursorText;
  const isHovered = domHovered || Boolean(worldCursorText);

  useEffect(() => {
    // Only render on fine-pointer desktop devices
    const finePointer =
      typeof window !== "undefined" &&
      window.matchMedia?.("(pointer: fine)").matches;
    if (!finePointer || shouldReduceMotion) return;

    setMounted(true);

    let lastHovered = false;
    let lastText = "";

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const interactive = target.closest(
        "a, button, [role='button'], [data-interactive='true'], [data-cursor]"
      );
      const nextHovered = Boolean(interactive);
      const nextText = interactive?.getAttribute("data-cursor") || "";

      if (nextHovered !== lastHovered) {
        lastHovered = nextHovered;
        setDomHovered(nextHovered);
      }
      if (nextText !== lastText) {
        lastText = nextText;
        setDomCursorText(nextText);
      }
    };

    const handleMouseDown = () => setIsPressed(true);
    const handleMouseUp = () => setIsPressed(false);
    const handleLeave = () => {
      mouseX.set(-120);
      mouseY.set(-120);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseover", handleMouseOver, { passive: true });
    window.addEventListener("mousedown", handleMouseDown, { passive: true });
    window.addEventListener("mouseup", handleMouseUp, { passive: true });
    document.documentElement.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseover", handleMouseOver);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.documentElement.removeEventListener("mouseleave", handleLeave);
    };
  }, [mouseX, mouseY, shouldReduceMotion]);

  if (!mounted) return null;

  const ringSize = isPressed ? 24 : isHovered ? 44 : 28;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden hidden lg:block"
    >
      {/* Trailing Optical Targeting Ring with Crosshair Ticks */}
      <motion.div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: ringSize,
          height: ringSize,
          rotate: isHovered ? 45 : 0,
          opacity: activeText ? 0.35 : isHovered ? 0.92 : 0.45,
        }}
        transition={{ type: "spring", stiffness: 360, damping: 26 }}
        className="relative rounded-full border border-[#39D0BD]/55"
      >
        <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-[1.5px] h-1.5 bg-[#65CFE5]" />
        <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-[1.5px] h-1.5 bg-[#65CFE5]" />
        <span className="absolute -left-1 top-1/2 -translate-y-1/2 w-1.5 h-[1.5px] bg-[#65CFE5]" />
        <span className="absolute -right-1 top-1/2 -translate-y-1/2 w-1.5 h-[1.5px] bg-[#65CFE5]" />
      </motion.div>

      {/* Instant Inner Photon Dot */}
      <motion.div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          x: mouseX,
          y: mouseY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: isPressed ? 0.6 : isHovered ? 1.45 : 1,
          backgroundColor: isHovered ? "#39D0BD" : "#F1F5F9",
        }}
        transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
        className="w-1.5 h-1.5 rounded-full shadow-[0_0_10px_rgba(57,208,189,0.7)]"
      />

      {/* Context Action Pill */}
      {activeText && (
        <motion.div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "fit-content",
            x: pillX,
            y: pillY,
            translateX: "-50%",
            translateY: "-155%",
          }}
          initial={{ opacity: 0, scale: 0.84, y: 6 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.88 }}
          transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="obsidian-glass-strong rounded-full px-3 py-1 inline-flex w-fit items-center gap-1.5 border border-[#39D0BD]/40 shadow-[0_8px_24px_rgba(3,7,14,0.8)]"
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#39D0BD] opacity-75" />
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#39D0BD]" />
          </span>
          <span className="text-[9px] font-mono tracking-[0.18em] text-[#F1F5F9] uppercase font-bold whitespace-nowrap">
            {activeText}
          </span>
        </motion.div>
      )}
    </div>
  );
};
