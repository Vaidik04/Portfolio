"use client";

import React, { useState } from "react";
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion, type MotionValue } from "framer-motion";
import { cn } from "@/lib/utils";

export interface CommandDockItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  active?: boolean;
  onClick: () => void;
}

export interface CommandDockProps {
  items: CommandDockItem[];
  className?: string;
}

const DockButton: React.FC<{
  item: CommandDockItem;
  mouseX: MotionValue<number>;
  reduced: boolean;
}> = ({ item, mouseX, reduced }) => {
  const ref = React.useRef<HTMLButtonElement>(null);
  const [hovered, setHovered] = useState(false);

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect();
    if (!bounds || val === Infinity) return 150;
    return val - bounds.left - bounds.width / 2;
  });

  const widthSync = useTransform(distance, [-120, 0, 120], [42, 56, 42]);
  const size = useSpring(widthSync, { stiffness: 360, damping: 26, mass: 0.25 });

  return (
    <motion.button
      ref={ref}
      type="button"
      onClick={item.onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      aria-label={item.label}
      style={reduced ? { width: 42, height: 42 } : { width: size, height: size }}
      className={cn(
        "relative flex items-center justify-center rounded-xl border transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#39D0BD]",
        item.active
          ? "bg-[#39D0BD]/18 border-[#39D0BD]/60 text-[#39D0BD]"
          : "bg-[#132238]/85 border-[rgba(145,161,181,0.18)] text-[#91A1B5] hover:text-[#F1F5F9] hover:border-[rgba(145,161,181,0.38)]"
      )}
    >
      {hovered && (
        <span
          role="tooltip"
          className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-[#0C1524] border border-[rgba(145,161,181,0.28)] px-2 py-0.5 text-[10px] font-mono text-[#F1F5F9] shadow-lg"
        >
          {item.label}
        </span>
      )}
      <span className="flex items-center justify-center">{item.icon}</span>
      {item.active && (
        <span
          aria-hidden="true"
          className="absolute -bottom-1.5 w-1 h-1 rounded-full bg-[#39D0BD]"
        />
      )}
    </motion.button>
  );
};

export const CommandDock: React.FC<CommandDockProps> = ({ items, className }) => {
  const mouseX = useMotionValue(Infinity);
  const reduced = Boolean(useReducedMotion());

  return (
    <div
      onMouseMove={(e) => !reduced && mouseX.set(e.clientX)}
      onMouseLeave={() => mouseX.set(Infinity)}
      className={cn(
        "inline-flex items-end gap-2.5 px-3 py-2.5 rounded-2xl bg-[#0C1524]/92 border border-[rgba(145,161,181,0.2)] shadow-[0_14px_38px_rgba(0,0,0,0.5)]",
        className
      )}
    >
      {items.map((item) => (
        <DockButton key={item.id} item={item} mouseX={mouseX} reduced={reduced} />
      ))}
    </div>
  );
};
