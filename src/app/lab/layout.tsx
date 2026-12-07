import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Interactive R&D Lab & Prototypes",
  description:
    "Interactive engineering sandboxes by Vaidik Gandhi: NodeMeld P2P & Kahn DAG task simulator, live 64-bit integer paise vs float64 GST divergence prover, and procedural WebAudio synth.",
  alternates: { canonical: "/lab" },
};

export default function LabLayout({ children }: { children: React.ReactNode }) {
  return children;
}
