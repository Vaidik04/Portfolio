import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact & Collaborations",
  description:
    "Contact Vaidik Gandhi (vaidik.gandhi1@gmail.com) for software engineering roles, AI & distributed systems collaborations, or full-stack web & mobile projects.",
  alternates: { canonical: "/contact" },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
