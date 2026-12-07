import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About & Engineering Background",
  description:
    "About Vaidik Gandhi — B.Tech CSE (AI & ML) '26 student at LNCT Bhopal and founder of VaidikTech, building applied AI, full-stack web platforms, and local-first software.",
  alternates: { canonical: "/about" },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
