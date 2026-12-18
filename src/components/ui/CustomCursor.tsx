"use client";

import React, { useEffect, useState } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";
import { useWorldStore } from "@/store/useWorldStore";

export const CustomCursor: React.FC = () => {
  const [mounted, setMounted] = useState(false);
  const [domHovered, setDomHovered] = useState(false);
  const [domCursorText, setDomCursorText] = useState("");

  const { cursorText: worldCursorText } = useWorldStore();

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { damping: 28, stiffness: 350 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const activeText = worldCursorText || domCursorText;
  const isHovered = domHovered || Boolean(worldCursorText);

  useEffect(() => {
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

      const interactive = target.closest("a, button, [role='button'], [data-interactive='true'], [data-cursor]");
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

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseover", handleMouseOver, { passive: true });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseover", handleMouseOver);
    };
  }, [mouseX, mouseY]);

  if (!mounted) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden hidden lg:block">
      {activeText ? (
        <motion.div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "fit-content",
            x: smoothX,
            y: smoothY,
            translateX: "-50%",
            translateY: "-115%",
          }}
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="obsidian-glass-strong rounded-full px-2.5 py-1 inline-flex w-fit items-center gap-1.5"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-accent-android" />
          <span className="text-[9px] font-mono tracking-widest text-white uppercase font-semibold whitespace-nowrap">
            {activeText}
          </span>
        </motion.div>
      ) : (
        <motion.div
          style={{
            x: mouseX,
            y: mouseY,
            translateX: "-50%",
            translateY: "-50%",
          }}
          animate={{
            scale: isHovered ? 2.1 : 1,
            opacity: isHovered ? 0.5 : 0.85,
          }}
          transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className="w-1.5 h-1.5 rounded-full bg-white mix-blend-difference"
        />
      )}
    </div>
  );
};
