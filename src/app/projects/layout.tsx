import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects & Engineering Archive (39 Builds)",
  description:
    "Explore 39 software builds by Vaidik Gandhi across Google Play Android apps (Girvi, JewelBill, AdvoKosh), live websites (vaidiktech.app, vaidikratnam.com), NodeMeld P2P mesh, and QRoute.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
