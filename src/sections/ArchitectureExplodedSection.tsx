"use client";

import React from "react";
import { Layers, CheckCircle2, Eye, Sparkles } from "lucide-react";
import { useWorldStore } from "@/store/useWorldStore";
import { proceduralAudio } from "@/lib/proceduralAudio";
import { IsometricStackDiagram } from "@/components/graphics/IsometricStackDiagram";

interface LayerInfo {
  id: number;
  label: string;
  name: string;
  tech: string;
  headline: string;
  description: string;
  spec: string[];
  accent: string;
}

const ARCHITECTURE_LAYERS: LayerInfo[] = [
  {
    id: 1,
    label: "LAYER 01",
    name: "Presentation Layer",
    tech: "Jetpack Compose · Material 3",
    headline: "Declarative, Single-Activity UI",
    description:
      "Every screen is rendered with Jetpack Compose in a modern single-Activity architecture. Zero legacy XML views. High-contrast typography and intuitive layouts designed specifically for bright Indian outdoor markets and shop counters.",
    spec: [
      "Single-Activity declarative state rendering",
      "Sub-16ms touch dispatch on mid-range Android silicon",
      "Devanagari script support (गिरवी, एडवोकोश) with zero glyph distortion",
    ],
    accent: "#39D0BD",
  },
  {
    id: 2,
    label: "LAYER 02",
    name: "Domain & State Flow",
    tech: "ViewModel · StateFlow · Coroutines",
    headline: "Unidirectional Data Flow (UDF)",
    description:
      "All user interactions emit typed UiEvents. ViewModels mutate immutable UiState exposed via Kotlin StateFlow. Business logic is strictly decoupled from the UI lifecycle, ensuring zero state loss during app switching or orientation shifts.",
    spec: [
      "Immutable state emissions via StateFlow",
      "Structured concurrency with CoroutineScope lifecycle bindings",
      "Zero-allocation Paise value class for all financial calculations",
    ],
    accent: "#65CFE5",
  },
  {
    id: 3,
    label: "LAYER 03",
    name: "Persistence Layer",
    tech: "Room SQLite · TypeConverters",
    headline: "100% Offline Sovereign Storage",
    description:
      "Full local relational database. Pledges, invoices, and court cause lists are permanently queryable without internet. TypeConverters safely translate complex date/currency structures into native SQLite primitives.",
    spec: [
      "Strict zero android.permission.INTERNET in Girvi manifest",
      "Deterministic database migration testing suite",
      "Direct binary BLOB handling for ESC/POS thermal print bitmaps",
    ],
    accent: "#79A9ED",
  },
  {
    id: 4,
    label: "LAYER 04",
    name: "Cryptographic Boundary",
    tech: "SQLCipher 4.5.5 · 256-bit AES-CBC",
    headline: "Encrypted Database Enclosure",
    description:
      "The entire database file is encrypted on disk using SQLCipher 256-bit AES-CBC with HMAC-SHA256 integrity verification. Every database page is individually encrypted; memory buffers are zeroized upon session termination.",
    spec: [
      "PRAGMA cipher_page_size = 4096; kdf_iter = 256000",
      "Plaintext rows sweep into ciphertext at the persistence barrier",
      "Zero telemetry, zero diagnostic dumps, zero third-party SDK leaks",
    ],
    accent: "#D6B56E",
  },
  {
    id: 5,
    label: "LAYER 05",
    name: "Hardware Root of Trust",
    tech: "Android Keystore · StrongBox TEE",
    headline: "Silicon-Sealed Encryption Keys",
    description:
      "The SQLCipher master passkey never exists in application memory in plaintext. It is derived through hardware-backed Android KeyStore backed by an isolated Secure Element (StrongBox Keymaster) resistant to CPU side-channel attacks.",
    spec: [
      "MasterKey.Builder(AES256_GCM).setRequestStrongBoxBacked(true)",
      "Tamper-resistant dedicated hardware security enclave",
      "Private keys physically cannot leave hardware silicon",
    ],
    accent: "#F0A35D",
  },
];

export const ArchitectureExplodedSection: React.FC = () => {
  const { focusedLayer, setFocusedLayer, manualExploded, toggleManualExploded } = useWorldStore();

  return (
    <section
      id="architecture"
      className="relative py-10 sm:py-14 px-4 sm:px-6 max-w-6xl mx-auto w-full z-10 pointer-events-auto"
    >
      {/* Section Header */}
      <div className="max-w-2xl flex flex-col gap-4 mb-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0C1524] border border-[rgba(145,161,181,0.18)] text-xs font-mono text-[#65CFE5] w-fit">
          <Layers className="w-3.5 h-3.5" />
          <span>The Exploded 5-Layer Stack</span>
        </div>

        <h2 className="text-3xl sm:text-5xl font-heading font-extrabold tracking-tight text-[#F1F5F9] leading-tight">
          Five decoupled software layers. Offline-first architecture.
        </h2>

        <p className="text-base text-[#91A1B5] font-sans leading-relaxed">
          Each layer is separated by explicit contracts for reliable field operation. Click any layer card below to inspect persistence, encryption, and execution boundaries.
        </p>

        {/* Toggle 3D Freeze / Explode Button */}
        <div className="pt-2">
          <button
            onClick={() => {
              proceduralAudio.tick();
              toggleManualExploded();
            }}
            data-cursor={manualExploded ? "ASSEMBLE" : "EXPLODE"}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#0C1524] border border-[#39D0BD]/50 hover:border-[#39D0BD] text-xs font-mono font-bold text-[#F1F5F9] transition-colors cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#39D0BD]" />
            <span>{manualExploded ? "Assemble Stack" : "Explode 5 Slabs"}</span>
          </button>
        </div>
      </div>

      {/* Interactive Isometric 5-Slab Blueprint Diagram */}
      <div className="mb-8">
        <IsometricStackDiagram
          layers={ARCHITECTURE_LAYERS}
          focusedLayer={focusedLayer}
          exploded={manualExploded}
          onSelectLayer={(id) => setFocusedLayer(id)}
        />
      </div>

      {/* Layer Cards Stack (Grid on Tablet & Desktop) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {ARCHITECTURE_LAYERS.map((layer) => {
          const isFocused = focusedLayer === layer.id;

          return (
            <div
              key={layer.id}
              onClick={() => {
                const next = isFocused ? null : layer.id;
                setFocusedLayer(next);
                proceduralAudio.tick();
              }}
              className={`p-6 rounded-3xl border min-w-0 overflow-hidden transition-all duration-300 cursor-pointer ${
                isFocused
                  ? "bg-[#132238]/95 border-[#39D0BD]/70 shadow-[0_0_28px_rgba(57,208,189,0.18)] scale-[1.01]"
                  : "bg-[#0C1524]/95 border-[rgba(145,161,181,0.15)] hover:border-[#39D0BD]/40 hover:bg-[#132238]/80 shadow-xl"
              }`}
            >
              <div className="flex items-start justify-between gap-2 mb-3">
                <div className="flex items-center gap-2 min-w-0 flex-wrap">
                  <span
                    className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                    style={{ backgroundColor: layer.accent }}
                  />
                  <span className="text-xs font-mono font-bold text-[#91A1B5]">
                    {layer.label}
                  </span>
                  <span className="text-sm font-heading font-bold text-[#F1F5F9]">
                    {layer.name}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 text-xs font-mono text-[#39D0BD] flex-shrink-0 whitespace-nowrap">
                  <Eye className="w-3.5 h-3.5" />
                  <span>{isFocused ? "Active" : "Inspect"}</span>
                </div>
              </div>

              <div className="text-xs font-mono font-semibold mb-2" style={{ color: layer.accent }}>
                {layer.tech}
              </div>

              <h4 className="text-base font-heading font-bold text-[#F1F5F9] mb-2">
                {layer.headline}
              </h4>

              <p className="text-xs sm:text-sm font-sans text-[#91A1B5] leading-relaxed mb-4">
                {layer.description}
              </p>

              <div className="space-y-1.5 border-t border-[rgba(145,161,181,0.12)] pt-3">
                {layer.spec.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs font-mono text-[#91A1B5] min-w-0">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#39D0BD] flex-shrink-0 mt-0.5" />
                    <span className="min-w-0 [overflow-wrap:anywhere]">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
