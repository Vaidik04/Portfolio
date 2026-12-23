"use client";

import React, { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { useWorldStore } from "@/store/useWorldStore";

interface Ripple {
  x: number;
  y: number;
  age: number;
}

interface TopoFieldProps {
  className?: string;
  opacity?: number;
  interactive?: boolean;
  levels?: number;
  speed?: number;
}

/**
 * Real-time Marching-Squares Topographic Elevation Field.
 * Renders crisp Navy/Teal aerospace contour isolines that organically drift,
 * warp gently beneath the pointer, and emit sonar elevation ripples on click.
 */
export const TopoField: React.FC<TopoFieldProps> = ({
  className = "",
  opacity = 0.55,
  interactive = true,
  levels = 6,
  speed = 0.34,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const displayMode = useWorldStore((s) => s.displayMode);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const parent = canvas.parentElement;
    if (!parent) return;

    const isDesktop =
      typeof window !== "undefined" &&
      window.matchMedia?.("(min-width: 768px)").matches;
    if (!isDesktop) return undefined;

    const staticOnly = Boolean(shouldReduceMotion) || displayMode === "fast";
    let width = 1;
    let height = 1;
    let cols = 1;
    let rows = 1;
    let cell = 32;
    let grid = new Float32Array(1);
    let visible = true;
    let scrolling = false;
    let scrollTimer: ReturnType<typeof setTimeout> | undefined;
    let raf = 0;
    let time = 2.4;
    let last = 0;
    let lastDraw = 0;
    const FRAME_INTERVAL_MS = 33; // Smooth 30fps cap halves CPU/GPU cost for slow contour drift

    const pointer = {
      x: -9999,
      y: -9999,
      tx: -9999,
      ty: -9999,
      strength: 0,
      inside: false,
    };

    const ripples: Ripple[] = [];

    const resize = () => {
      const rect = parent.getBoundingClientRect();
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Keep contour evaluation budget tightly bounded (~28-36px cells)
      cell = width < 768 ? 34 : 30;
      cols = Math.ceil(width / cell) + 2;
      rows = Math.ceil(height / cell) + 2;
      grid = new Float32Array(cols * rows);
    };

    const fieldValue = (px: number, py: number, t: number): number => {
      const nx = px * 0.0032;
      const ny = py * 0.0036;

      // Layered trigonometric elevation surface (smooth, organic, zero allocations)
      let v =
        Math.sin(nx * 2.1 + t * 0.72 + Math.cos(ny * 1.4 - t * 0.35)) * 0.48 +
        Math.cos(ny * 2.35 - t * 0.58 + Math.sin(nx * 1.65 + t * 0.41)) * 0.42 +
        Math.sin((nx + ny) * 1.35 + t * 0.25) * 0.28 +
        Math.cos((nx - ny * 1.2) * 2.8 - t * 0.44) * 0.16;

      // Interactive pointer gravitational ridge
      if (pointer.strength > 0.005) {
        const dx = px - pointer.x;
        const dy = py - pointer.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < 90000) {
          v += Math.exp(-d2 / 26000) * 0.92 * pointer.strength;
        }
      }

      // Click sonar ripples
      for (let i = 0; i < ripples.length; i++) {
        const r = ripples[i];
        const dx = px - r.x;
        const dy = py - r.y;
        const dist = Math.hypot(dx, dy);
        const radius = r.age * 340;
        const band = dist - radius;
        const fade = Math.max(0, 1 - r.age / 1.9);
        if (Math.abs(band) < 90 && fade > 0) {
          v += Math.sin(band * 0.085) * Math.exp(-(band * band) / 2100) * 0.55 * fade;
        }
      }

      return v;
    };

    const drawFrame = (t: number) => {
      ctx.clearRect(0, 0, width, height);

      // Populate elevation scalar field
      for (let gy = 0; gy < rows; gy++) {
        const py = gy * cell;
        const rowOffset = gy * cols;
        for (let gx = 0; gx < cols; gx++) {
          grid[rowOffset + gx] = fieldValue(gx * cell, py, t);
        }
      }

      // Subtle anchor crosshairs on major lattice intersections
      ctx.fillStyle = "rgba(145, 161, 181, 0.16)";
      const crossStep = 6;
      for (let gy = 2; gy < rows - 1; gy += crossStep) {
        const py = gy * cell;
        for (let gx = 2; gx < cols - 1; gx += crossStep) {
          const px = gx * cell;
          ctx.fillRect(px - 2.5, py - 0.5, 5, 1);
          ctx.fillRect(px - 0.5, py - 2.5, 1, 5);
        }
      }

      // Linear interpolation helper on edge
      const interp = (a: number, b: number, iso: number) => {
        const diff = b - a;
        if (Math.abs(diff) < 1e-5) return 0.5;
        return Math.max(0, Math.min(1, (iso - a) / diff));
      };

      for (let l = 0; l < levels; l++) {
        const frac = l / Math.max(1, levels - 1);
        const iso = -0.95 + frac * 1.9;
        const isMajor = l === 2 || l === 4;

        ctx.beginPath();
        ctx.lineWidth = isMajor ? 1.15 : 0.72;
        ctx.strokeStyle = isMajor
          ? l === 4
            ? "rgba(57, 208, 189, 0.34)"
            : "rgba(101, 207, 229, 0.24)"
          : "rgba(145, 161, 181, 0.11)";

        for (let gy = 0; gy < rows - 1; gy++) {
          const y = gy * cell;
          const row0 = gy * cols;
          const row1 = (gy + 1) * cols;

          for (let gx = 0; gx < cols - 1; gx++) {
            const x = gx * cell;
            const tl = grid[row0 + gx];
            const tr = grid[row0 + gx + 1];
            const br = grid[row1 + gx + 1];
            const bl = grid[row1 + gx];

            let state = 0;
            if (tl > iso) state |= 8;
            if (tr > iso) state |= 4;
            if (br > iso) state |= 2;
            if (bl > iso) state |= 1;

            if (state === 0 || state === 15) continue;

            const topX = x + interp(tl, tr, iso) * cell;
            const topY = y;
            const rightX = x + cell;
            const rightY = y + interp(tr, br, iso) * cell;
            const botX = x + interp(bl, br, iso) * cell;
            const botY = y + cell;
            const leftX = x;
            const leftY = y + interp(tl, bl, iso) * cell;

            switch (state) {
              case 1:
              case 14:
                ctx.moveTo(leftX, leftY);
                ctx.lineTo(botX, botY);
                break;
              case 2:
              case 13:
                ctx.moveTo(botX, botY);
                ctx.lineTo(rightX, rightY);
                break;
              case 3:
              case 12:
                ctx.moveTo(leftX, leftY);
                ctx.lineTo(rightX, rightY);
                break;
              case 4:
              case 11:
                ctx.moveTo(topX, topY);
                ctx.lineTo(rightX, rightY);
                break;
              case 5:
                ctx.moveTo(leftX, leftY);
                ctx.lineTo(topX, topY);
                ctx.moveTo(botX, botY);
                ctx.lineTo(rightX, rightY);
                break;
              case 6:
              case 9:
                ctx.moveTo(topX, topY);
                ctx.lineTo(botX, botY);
                break;
              case 7:
              case 8:
                ctx.moveTo(leftX, leftY);
                ctx.lineTo(topX, topY);
                break;
              case 10:
                ctx.moveTo(leftX, leftY);
                ctx.lineTo(botX, botY);
                ctx.moveTo(topX, topY);
                ctx.lineTo(rightX, rightY);
                break;
            }
          }
        }
        ctx.stroke();
      }
    };

    const tick = (now: number) => {
      raf = 0;
      if (!visible || document.hidden || scrolling) return;
      if (now - lastDraw < FRAME_INTERVAL_MS) {
        raf = requestAnimationFrame(tick);
        return;
      }
      lastDraw = now;
      const dt = last ? Math.min(0.06, (now - last) / 1000) : 0.033;
      last = now;
      time += dt * speed;

      // Smooth pointer spring interpolation
      const follow = 1 - Math.exp(-dt * 7.5);
      if (pointer.inside) {
        pointer.x += (pointer.tx - pointer.x) * follow;
        pointer.y += (pointer.ty - pointer.y) * follow;
      }
      pointer.strength += ((pointer.inside ? 1 : 0) - pointer.strength) * (1 - Math.exp(-dt * 5));

      for (let i = ripples.length - 1; i >= 0; i--) {
        ripples[i].age += dt;
        if (ripples[i].age > 1.9) ripples.splice(i, 1);
      }

      drawFrame(time);
      raf = requestAnimationFrame(tick);
    };

    const wake = () => {
      if (!staticOnly && !raf && visible && !document.hidden && !scrolling) {
        last = 0;
        raf = requestAnimationFrame(tick);
      }
    };

    const onScroll = () => {
      if (staticOnly) return;
      scrolling = true;
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => {
        scrolling = false;
        wake();
      }, 120);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!interactive || staticOnly) return;
      const rect = parent.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const wasInside = pointer.inside;
      pointer.inside = x >= 0 && y >= 0 && x <= rect.width && y <= rect.height;
      if (pointer.inside) {
        pointer.tx = x;
        pointer.ty = y;
        if (!wasInside) {
          pointer.x = x;
          pointer.y = y;
        }
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (!interactive || staticOnly) return;
      const rect = parent.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x >= 0 && y >= 0 && x <= rect.width && y <= rect.height) {
        ripples.push({ x, y, age: 0 });
        if (ripples.length > 4) ripples.shift();
      }
    };

    const onVisibility = () => {
      if (!document.hidden) wake();
    };

    const ro = new ResizeObserver(() => {
      resize();
      drawFrame(time);
    });
    ro.observe(parent);

    const io = new IntersectionObserver((entries) => {
      visible = entries.some((entry) => entry.isIntersecting);
      if (visible) wake();
    });
    io.observe(parent);

    if (interactive && !staticOnly) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      window.addEventListener("pointerdown", onPointerDown, { passive: true });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    resize();
    drawFrame(time);
    wake();

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(scrollTimer);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [shouldReduceMotion, displayMode, interactive, levels, speed]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none block w-full h-full ${className}`}
      style={{
        opacity,
        WebkitMaskImage:
          "radial-gradient(ellipse 92% 84% at 52% 45%, #000 32%, transparent 100%)",
        maskImage:
          "radial-gradient(ellipse 92% 84% at 52% 45%, #000 32%, transparent 100%)",
      }}
    />
  );
};
