import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Engineering Atlas — Systems, Anatomy, Evidence & Decisions",
  description:
    "Explore Vaidik Gandhi's interactive Engineering Atlas: 5 engineering territories, Girvi/JewelBill/AdvoKosh product anatomy walkthroughs, Evidence Ledger, Decision Theatre, Constraint Lab, and Release Lineage.",
  alternates: { canonical: "/atlas" },
};

export default function AtlasLayout({ children }: { children: React.ReactNode }) {
  return children;
}
