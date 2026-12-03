# Vaidik Gandhi - Portfolio & Engineering Archive

I'm Vaidik Gandhi, a systems and applied AI engineer based in Bhopal, India. This repository is the source for my personal portfolio: a Next.js 14 site documenting 38 software builds across offline-first Android apps, full-stack web platforms, local cryptography, and applied AI / optimization systems.

- GitHub: [@Vaidik04](https://github.com/Vaidik04)
- Live App (Google Play): [Girvi](https://play.google.com/store/apps/details?id=com.girvi.app)
- Live Web Platforms: [vaidiktech.app](https://vaidiktech.app) | [vaidikratnam.com](https://vaidikratnam.com)

---

## What I Build

Most of my work starts from a practical constraint: unreliable connectivity, sensitive personal or financial data that shouldn't leave a device, or real-world hardware that has to respond in milliseconds.

### Shipped Mobile & Local-First Software
- **Girvi** (Google Play, Kotlin, Room DB, MVVM): Collateral and gold-loan ledger with zero `android.permission.INTERNET`, 64-bit integer paise arithmetic (zero floating-point drift), and CameraX pledge records.
- **JewelBill** (Java 17, Room SQLite, Bluetooth SPP): Jewellery billing workstation handling multi-karat gold/silver rates, HSN 7113 split CGST/SGST calculations, 58mm/80mm ESC/POS thermal receipt printing, and PDF sharing.
- **AdvoKosh** (Kotlin 2.0, Jetpack Compose, SQLCipher, Hilt): Advocate chamber diary and limitation vault backed by SQLCipher AES-256 with keys bound to Android StrongBox/Keystore, BNS/BNSS/BSA section cross-conversion, and offline court draft templates.
- **NodeMeld** (Kotlin 2.0, Room v3, Google Nearby Connections): Peer-to-peer task and ML Kit OCR mesh across nearby Android devices over `P2P_CLUSTER` and NSD TCP with ECDH P-256 + AES-256-GCM transport and Kahn DAG scheduling.
- **ArthNirnay**: Decision and financial analysis system documented in the full archive.

### Live Web Platforms
- **[vaidiktech.app](https://vaidiktech.app)** (Next.js 16, React 19, TypeScript, Tailwind CSS v4, Cloudflare Pages): Static-exported product discovery, comparison matrix, screenshot gallery, and searchable help centre for Girvi, JewelBill, and AdvoKosh.
- **[vaidikratnam.com](https://vaidikratnam.com)** (Next.js 16, React 19.3, LibSQL + Supabase RLS, `astronomy-engine`): Built for my father's family-owned Indian jewellery and gemstone shop. Combines astronomical Kundali guidance, BIS gold and natural Ratna verification, structured showroom quote/appointment reference tokens (no fake checkout), and a 5-role PBKDF2/HMAC admin studio.

### Applied AI, Optimization & Systems
- **Q-Route / Q-Transit Nexus**: Multimodal urban routing engine using Discrete Quantum-inspired Particle Swarm Optimization (Adaptive D-QPSO) with FastAPI and SUMO.
- **AI Disaster Response & SOS Mesh**: Peer-to-peer Wi-Fi Direct / Bluetooth emergency relay paired with YOLOv8 detection and rescue heatmaps.
- **Additional Builds**: `Jarvis AI`, `SkyCanvas` (MediaPipe Hands GPU drawing), `AgriLink`, `KaamKram`, and `Stock Tracker Pro`.

---

## Inside This Repository

### Stack
- **Framework**: Next.js 14.2.15 (App Router), React 18, TypeScript 5
- **Styling & Motion**: Tailwind CSS 3.4, Framer Motion, Lenis smooth scrolling
- **3D & State**: Three.js / React Three Fiber (`WorldCanvas`), Zustand (`useWorldStore`)
- **Testing**: `scripts/verify_sovereign_math.js` (verifies exact integer paise math vs IEEE 754 float drift, HSN 7113 3% split GST rounding, and scroll timeline clamping)

### App Routes (`51` generated pages)
- `/` - Hero builder dossier, selected works switcher, engineering craft simulators, credentials, and live footer
- `/projects` and `/projects/[id]` - Full searchable archive of all 38 documented builds with dedicated case study pages
- `/architecture` - Local-first storage, encryption, and integer math architecture breakdowns
- `/lab` - Interactive systems & math sandboxes
- `/proof`, `/skills`, `/about`, `/credentials`, `/contact` - Verification checks, technical background, certificates, and direct inquiry channels

---

## Running Locally

```bash
# Install dependencies
npm install

# Run the verification suite (7 checks)
npm test

# Start the development server on http://localhost:3000
npm run dev
```

For a production build:

```bash
npm test
npm run build
npx next start -p 3000
```

---

## License & Attribution

Copyright (c) 2026 Vaidik Gandhi. Built and maintained independently.
