import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Technical Skills & Stack",
  description:
    "Technical capabilities of Vaidik Gandhi across TypeScript/Next.js, Kotlin, Python, C++, Room SQLite, SQLCipher, Applied AI, and Quantum-inspired optimization.",
  alternates: { canonical: "/skills" },
};

export default function SkillsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
