import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Verified IIT / NPTEL Credentials",
  description:
    "Proctored IIT / NPTEL certifications (Discrete Mathematics, OOP, DBMS, Machine Learning, Java) and verified technical credentials of Vaidik Gandhi.",
  alternates: { canonical: "/credentials" },
};

export default function CredentialsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
