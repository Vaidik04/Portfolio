import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Live Proof & Deterministic Benchmarks",
  description:
    "Verified zero-drift integer paise arithmetic benchmarks, 240ms Bluetooth ESC/POS thermal receipt engine, and cryptographic proof suite by Vaidik Gandhi.",
  alternates: { canonical: "/proof" },
};

export default function ProofLayout({ children }: { children: React.ReactNode }) {
  return children;
}
