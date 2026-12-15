import type { Metadata } from "next";
import { PROJECTS } from "@/data/projects";

export const metadata: Metadata = {
  title: `Projects & Engineering Archive (${PROJECTS.length} Builds)`,
  description:
    `Explore ${PROJECTS.length} software builds by Vaidik Gandhi across Google Play Android apps (Girvi, JewelBill, AdvoKosh), live websites (vaidiktech.app, vaidikratnam.com), Projectra, NodeMeld P2P mesh, and QRoute.`,
  alternates: { canonical: "/projects" },
};

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
