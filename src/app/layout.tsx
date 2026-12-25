import type { Metadata, Viewport } from "next";
import { Syne, Plus_Jakarta_Sans, JetBrains_Mono, Noto_Sans_Devanagari, Instrument_Serif } from "next/font/google";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { ServiceWorkerSentinel } from "@/components/offline/ServiceWorkerSentinel";
import { CommandPalette } from "@/components/ui/CommandPalette";
import { DeveloperTerminal } from "@/components/ui/DeveloperTerminal";
import { BackToTop } from "@/components/ui/BackToTop";
import { Toaster } from "@/components/ds/Toast";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { AmbientGridAtmosphere } from "@/components/graphics/AmbientGridAtmosphere";
import { HyperAtmosphere } from "@/components/fx/HyperAtmosphere";
import { SpatialFXDeck } from "@/components/fx/SpatialFXDeck";
import { getSiteUrl } from "@/lib/siteUrl";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const notoSansDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  variable: "--font-devanagari",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--font-serif",
  display: "swap",
});

const SITE_URL = getSiteUrl();

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#070C15",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Vaidik Gandhi | Systems, Applied AI & Full-Stack Engineer",
    template: "%s | Vaidik Gandhi",
  },
  description:
    "Official portfolio of Vaidik Gandhi (B.Tech CSE AI & ML '26, Bhopal, India). Founder of VaidikTech, builder of Girvi, JewelBill, AdvoKosh, NodeMeld, QRoute, vaidiktech.app, and vaidikratnam.com.",
  keywords: [
    "Vaidik Gandhi",
    "Vaidik Gandhi Bhopal",
    "Vaidik Gandhi LNCT",
    "Vaidik Gandhi VaidikTech",
    "Vaidik04",
    "Systems Engineer",
    "Applied AI Engineer",
    "Full-Stack Engineer",
    "VaidikTech",
    "VaidikRatnam",
    "Girvi",
    "JewelBill",
    "AdvoKosh",
    "Projectra",
    "NodeMeld",
    "ArthNirnay",
    "QRoute",
  ],
  authors: [{ name: "Vaidik Gandhi", url: SITE_URL }],
  creator: "Vaidik Gandhi",
  publisher: "Vaidik Gandhi",
  alternates: {
    canonical: "/",
  },
  verification: {
    google: "googlebb8d5800deb7fb67",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/icon.svg",
    apple: "/icon.svg",
  },
  openGraph: {
    title: "Vaidik Gandhi | Systems, Applied AI & Full-Stack Engineer",
    description:
      "Official portfolio of Vaidik Gandhi: distributed multi-agent networks, quantum-inspired routing, full-stack Next.js platforms, and offline-first Android software.",
    url: SITE_URL,
    siteName: "Vaidik Gandhi",
    locale: "en_IN",
    type: "profile",
    firstName: "Vaidik",
    lastName: "Gandhi",
    username: "Vaidik04",
    images: [
      {
        url: "/assets/vaidik_hero_portrait.jpg",
        width: 800,
        height: 800,
        alt: "Vaidik Gandhi — Systems & Applied AI Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vaidik Gandhi | Systems, Applied AI & Full-Stack Engineer",
    description:
      "Official engineering portfolio of Vaidik Gandhi: systems engineering, applied AI, full-stack web platforms, and local-first software.",
    images: ["/assets/vaidik_hero_portrait.jpg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      "url": SITE_URL,
      "name": "Vaidik Gandhi",
      "description": "Official engineering portfolio of Vaidik Gandhi",
      "publisher": { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profilepage`,
      "url": SITE_URL,
      "name": "Vaidik Gandhi | Systems, Applied AI & Full-Stack Engineer",
      "mainEntity": { "@id": `${SITE_URL}/#person` },
      "isPartOf": { "@id": `${SITE_URL}/#website` },
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      "name": "Vaidik Gandhi",
      "alternateName": ["Vaidik", "Vaidik04", "Vaidik Gandhi Bhopal"],
      "givenName": "Vaidik",
      "familyName": "Gandhi",
      "email": "mailto:vaidik.gandhi1@gmail.com",
      "image": `${SITE_URL}/assets/vaidik_hero_portrait.jpg`,
      "jobTitle": "Systems, Applied AI & Full-Stack Engineer · Founder of VaidikTech",
      "description":
        "Software engineer and founder of VaidikTech from Bhopal, India, building applied AI systems, full-stack web platforms, and offline-first Android applications.",
      "homeLocation": {
        "@type": "Place",
        "name": "Bhopal, Madhya Pradesh, India",
      },
      "worksFor": {
        "@type": "Organization",
        "name": "VaidikTech",
        "url": "https://vaidiktech.app",
      },
      "url": SITE_URL,
      "sameAs": [
        "https://github.com/Vaidik04",
        "https://in.linkedin.com/in/vaidik-gandhi-395b11378",
        "https://vaidiktech.app",
        "https://vaidikratnam.com",
        "https://play.google.com/store/apps/dev?id=vaidiktech",
      ],
      "alumniOf": {
        "@type": "CollegeOrUniversity",
        "name": "Lakshmi Narain College of Technology (LNCT), Bhopal",
      },
      "knowsAbout": [
        "Distributed Systems Architecture",
        "Multi-Agent AI & Swarm Intelligence",
        "Quantum-Inspired Combinatorial Optimization",
        "Full-Stack Next.js & TypeScript Engineering",
        "Offline-First Android & Cryptographic Keystore Security",
      ],
    },
    {
      "@type": "SoftwareApplication",
      "name": "Girvi (गिरवी) - Gold Loan OS",
      "operatingSystem": "Android",
      "applicationCategory": "BusinessApplication",
      "offers": { "@type": "Offer", "price": "0" },
      "description":
        "Zero-permission offline-first pawn and gold loan ledger for Indian pawnbrokers. Built with Kotlin, Room SQLite, and integer-paise math.",
      "installUrl": "https://play.google.com/store/apps/details?id=com.girvi.app",
    },
    {
      "@type": "SoftwareApplication",
      "name": "JewelBill (ज्वेलबिल) - Thermal POS",
      "operatingSystem": "Android",
      "applicationCategory": "BusinessApplication",
      "offers": { "@type": "Offer", "price": "0" },
      "description":
        "Direct Bluetooth SPP ESC/POS thermal invoicing engine for jewellery stores. Calculates HSN 7113 split GST in 240ms.",
      "installUrl": "https://play.google.com/store/apps/details?id=com.jewellery.invoice",
    },
    {
      "@type": "SoftwareApplication",
      "name": "AdvoKosh (एडवोकोश) - Advocate Chamber Vault",
      "operatingSystem": "Android",
      "applicationCategory": "ProductivityApplication",
      "offers": { "@type": "Offer", "price": "0" },
      "description":
        "High Court advocate limitation diary and cause list manager secured by SQLCipher 256-bit AES and hardware Keystore StrongBox.",
      "installUrl": "https://play.google.com/store/apps/details?id=com.vakalat.app",
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} ${notoSansDevanagari.variable} ${instrumentSerif.variable} dark`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-bg text-text font-sans antialiased min-h-screen relative selection:bg-accent selection:text-accent-on">
        <MotionProvider>
        {/* Fine Architectural Film Grain Texture */}
        <div className="noise-overlay" />

        {/* Ambient Blueprint Grid, Coordinate Reticles & Inner-Route TopoField */}
        <AmbientGridAtmosphere />

        {/* Live WebGL2 Atmospheric Shaders (Rays / Beams / Aurora) & Navier-Stokes Fluid Ink */}
        <HyperAtmosphere />

        {/* Subtle Desktop Architectural Container Blueprint Rails */}
        <div
          aria-hidden="true"
          className="hidden xl:block pointer-events-none fixed inset-y-0 left-1/2 -translate-x-1/2 w-full max-w-7xl border-x border-white/[0.04] z-[2]"
        />

        {/* Subtle Desktop Interactive Cursor */}
        <CustomCursor />

        {/* Floating Spatial FX & Telemetry Control Deck */}
        <SpatialFXDeck />

        {/* Real Offline Service Worker & Connectivity Sentinel */}
        <ServiceWorkerSentinel />

        {/* Global Keyboard Power Tools (Cmd+K & Backtick CLI) */}
        <CommandPalette />
        <DeveloperTerminal />
        <BackToTop />
        <Toaster />

        {children}
        </MotionProvider>
      </body>
    </html>
  );
}
