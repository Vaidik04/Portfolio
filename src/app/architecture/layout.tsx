import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Systems & Cryptographic Architecture",
  description:
    "5-layer local-first mobile & systems architecture designed by Vaidik Gandhi: Jetpack Compose, Kotlin StateFlow, Room WAL, SQLCipher AES-256, and Android StrongBox Keystore.",
  alternates: { canonical: "/architecture" },
};

export default function ArchitectureLayout({ children }: { children: React.ReactNode }) {
  return children;
}
