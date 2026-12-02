"use client";

import React, { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Home,
  Layers,
  Shield,
  FlaskConical,
  User,
  Command,
  Terminal,
  ArrowUp,
} from "lucide-react";
import Dock, { type DockItemData } from "@/components/reactbits/Dock";
import { useWorldStore } from "@/store/useWorldStore";
import { proceduralAudio } from "@/lib/proceduralAudio";

export const DockNav: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();
  const { setPaletteOpen, openTerminal } = useWorldStore();
  const [visible, setVisible] = useState(pathname !== "/");

  useEffect(() => {
    if (pathname !== "/") {
      setVisible(true);
      return;
    }
    const onScroll = () => {
      setVisible(window.scrollY > 140);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  const navigate = (href: string) => {
    proceduralAudio.tick();
    router.push(href);
  };

  const items: DockItemData[] = [
    {
      label: "Home",
      icon: <Home className="w-4 h-4" />,
      active: pathname === "/",
      onClick: () => navigate("/"),
    },
    {
      label: "Works",
      icon: <Layers className="w-4 h-4" />,
      active: pathname.startsWith("/projects"),
      onClick: () => navigate("/projects"),
    },
    {
      label: "Craft",
      icon: <Shield className="w-4 h-4" />,
      active: pathname.startsWith("/architecture"),
      onClick: () => navigate("/architecture"),
    },
    {
      label: "Lab",
      icon: <FlaskConical className="w-4 h-4" />,
      active: pathname.startsWith("/lab"),
      onClick: () => navigate("/lab"),
    },
    {
      label: "About",
      icon: <User className="w-4 h-4" />,
      active: pathname.startsWith("/about"),
      onClick: () => navigate("/about"),
      separator: true,
    },
    {
      label: "Search (⌘K)",
      icon: <Command className="w-4 h-4" />,
      onClick: () => {
        proceduralAudio.tick();
        setPaletteOpen(true);
      },
    },
    {
      label: "CLI (`)",
      icon: <Terminal className="w-4 h-4" />,
      onClick: () => {
        proceduralAudio.tick();
        openTerminal();
      },
    },
    {
      label: "Top",
      icon: <ArrowUp className="w-4 h-4" />,
      onClick: () => {
        proceduralAudio.tick();
        window.scrollTo({ top: 0, behavior: "smooth" });
      },
    },
  ];

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          className="hidden lg:block pointer-events-none fixed bottom-4 left-1/2 -translate-x-1/2 z-40"
        >
          <div className="pointer-events-auto">
            <Dock
              items={items}
              position="bottom"
              theme="dark"
              baseItemSize={38}
              magnification={52}
              distance={120}
              panelHeight={52}
              gap={8}
              roundness={14}
              accentColor="#3DDC84"
              showLabels
              showIndicators
              className="!static !transform-none !left-auto !bottom-auto !bg-[#080A0F]/80 !backdrop-blur-2xl !border !border-white/[0.1] shadow-[0_16px_40px_rgba(0,0,0,0.65)]"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
