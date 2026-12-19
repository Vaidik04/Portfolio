"use client";

import React, { useState } from "react";
import { Sparkles, Terminal, Layers, ShieldCheck, Cpu } from "lucide-react";
import {
  Accordion,
  Badge,
  Button,
  Card,
  CodeBlock,
  CommandDock,
  Dialog,
  FieldWrapper,
  Input,
  MetricCard,
  ProgressBar,
  Reveal,
  RollingNumber,
  SearchInput,
  SpringSlider,
  Switch,
  Tabs,
  Textarea,
  Timeline,
  Tooltip,
  toast,
} from "@/components/ds";

const SWATCHES = [
  { name: "Background", hex: "#070C15" },
  { name: "Deep Navy", hex: "#0C1524" },
  { name: "Surface", hex: "#132238" },
  { name: "Elevated", hex: "#1A2A40" },
  { name: "Teal Accent", hex: "#39D0BD" },
  { name: "Cyan Highlight", hex: "#65CFE5" },
  { name: "Girvi Amber", hex: "#F0A35D" },
  { name: "JewelBill Gold", hex: "#D6B56E" },
  { name: "AdvoKosh Blue", hex: "#79A9ED" },
];

export default function DesignSystemPage() {
  const [tab, setTab] = useState<"buttons" | "inputs" | "overlays" | "motion">("buttons");
  const [search, setSearch] = useState("Room WAL");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [offlineEnabled, setOfflineEnabled] = useState(true);
  const [progress, setProgress] = useState(72);

  return (
    <main className="min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-12">
      <Reveal>
        <header className="space-y-3 border-b border-[rgba(145,161,181,0.16)] pb-6">
          <Badge status="live">
            Internal Component Laboratory · VaidikTech DS
          </Badge>
          <h1 className="swiss-heading font-heading font-bold text-[#F1F5F9]">
            Design System &amp; Component States
          </h1>
          <p className="text-sm font-sans text-[#91A1B5] max-w-2xl">
            Canonical UI primitives, semantic tokens, and GPU-composited Framer Motion components powering the Engineering Atlas portfolio.
          </p>
        </header>
      </Reveal>

      {/* Color Tokens */}
      <Reveal delay={0.05}>
        <section className="space-y-4">
          <h2 className="text-lg font-heading font-bold text-[#F1F5F9]">01 // Color Tokens</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {SWATCHES.map((s) => (
              <div
                key={s.name}
                className="rounded-xl border border-[rgba(145,161,181,0.16)] bg-[#0C1524] p-3 flex items-center gap-3"
              >
                <span
                  className="w-8 h-8 rounded-lg border border-white/15 shrink-0"
                  style={{ backgroundColor: s.hex }}
                />
                <div className="min-w-0">
                  <div className="text-xs font-sans font-semibold text-[#F1F5F9] truncate">{s.name}</div>
                  <div className="text-[11px] font-mono text-[#708198]">{s.hex}</div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Interactive Tabs Showcase */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-lg font-heading font-bold text-[#F1F5F9]">02 // Interactive Primitives</h2>
          <Tabs
            variant="pill"
            value={tab}
            onChange={setTab}
            options={[
              { id: "buttons", label: "Buttons & Badges" },
              { id: "inputs", label: "Inputs & Fields" },
              { id: "overlays", label: "Dialogs & Disclosure" },
              { id: "motion", label: "Motion & Data" },
            ]}
          />
        </div>

        {tab === "buttons" && (
          <Card variant="elevated" className="p-6 space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <Button
                variant="primary"
                leadingIcon={<Sparkles className="w-4 h-4" />}
                onClick={() => toast.success("Primary action triggered", "Design System Toaster")}
              >
                Primary Action
              </Button>
              <Button variant="secondary" leadingIcon={<Terminal className="w-4 h-4" />}>
                Secondary
              </Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="technical" leadingIcon={<Layers className="w-4 h-4" />}>
                Technical CTA
              </Button>
              <Button variant="primary" loading>
                Loading
              </Button>
              <Button variant="outline" disabled>
                Disabled
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-[rgba(145,161,181,0.14)]">
              <Badge status="published">Published</Badge>
              <Badge status="verified">Verified</Badge>
              <Badge status="simulated">Simulated</Badge>
              <Badge status="experimental">Experimental</Badge>
              <Badge status="published" accentColor="#F0A35D">Girvi</Badge>
              <Badge status="published" accentColor="#D6B56E">JewelBill</Badge>
              <Badge status="published" accentColor="#79A9ED">AdvoKosh</Badge>
            </div>
          </Card>
        )}

        {tab === "inputs" && (
          <Card variant="elevated" className="p-6 grid grid-cols-1 md:grid-cols-2 gap-5">
            <FieldWrapper id="ds-search" label="Search Input" helperText="Supports instant clear action.">
              <SearchInput
                id="ds-search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onClear={() => setSearch("")}
                placeholder="Search records..."
              />
            </FieldWrapper>

            <FieldWrapper id="ds-invalid" label="Validation State" errorText="Valid email address is required.">
              <Input id="ds-invalid" invalid defaultValue="invalid-email" />
            </FieldWrapper>

            <FieldWrapper id="ds-textarea" label="Technical Brief" className="md:col-span-2">
              <Textarea id="ds-textarea" rows={3} placeholder="Describe system constraints..." />
            </FieldWrapper>
          </Card>
        )}

        {tab === "overlays" && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="primary" onClick={() => setDialogOpen(true)}>
                Open Accessible Dialog
              </Button>
              <Tooltip content="Focus & hover accessible tooltip">
                <Button variant="outline">Hover or Focus Me</Button>
              </Tooltip>
            </div>

            <Accordion
              defaultOpenId="a1"
              items={[
                {
                  id: "a1",
                  title: "Why integer-paise representation?",
                  meta: "Financial Precision · Girvi & JewelBill",
                  content: "Prevents binary IEEE-754 floating-point drift during GST and compound interest calculations.",
                },
                {
                  id: "a2",
                  title: "Why Room with WAL mode?",
                  meta: "Local-First Persistence · AdvoKosh",
                  content: "Allows concurrent reads alongside atomic writes with zero dependency on cellular networks.",
                },
              ]}
            />

            <CodeBlock
              filename="LedgerMath.kt"
              language="kotlin"
              highlightLines={[2]}
              code={`fun addPaise(a: Long, b: Long): Long {\n  return a + b // Exact integer arithmetic\n}`}
            />

            <Dialog
              open={dialogOpen}
              onClose={() => setDialogOpen(false)}
              title="Design System Dialog"
              description="Supports Escape key, backdrop click, and focus restoration."
              variant="sheet"
            >
              <p className="text-sm font-sans text-[#91A1B5]">
                Verified accessible dialog primitive rendering on both desktop modals and mobile bottom sheets.
              </p>
            </Dialog>
          </div>
        )}

        {tab === "motion" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <MetricCard
                label="Drift Guarantee"
                value="0 paise"
                helper="Verified across 10k ops"
                accentColor="#39D0BD"
                icon={<ShieldCheck className="w-4 h-4" />}
              />
              <MetricCard
                label="Published Apps"
                value="3"
                numericValue={3}
                helper="Girvi · JewelBill · AdvoKosh"
                accentColor="#F0A35D"
                icon={<Sparkles className="w-4 h-4" />}
              />
              <MetricCard
                label="Thermal Print"
                value="240 ms"
                numericValue={240}
                suffix=" ms"
                helper="Simulated benchmark"
                accentColor="#65CFE5"
                icon={<Cpu className="w-4 h-4" />}
              />
            </div>

            <Card variant="elevated" className="p-6 space-y-5">
              <Switch
                checked={offlineEnabled}
                onChange={setOfflineEnabled}
                label="Air-Gapped Offline Mode"
                description="Tactile spring toggle with keyboard & screen-reader switch semantics."
                stateLabels={["OFF", "ACTIVE"]}
              />

              <SpringSlider
                label="Spring Slider · Target Progress"
                value={progress}
                min={0}
                max={100}
                step={1}
                onChange={setProgress}
                formatValue={(v) => `${v}%`}
                accentColor="#39D0BD"
              />

              <div className="space-y-3">
                <ProgressBar
                  value={progress}
                  max={100}
                  label="Animated Progress Primitive"
                  valueText={`${progress}%`}
                  accentColor="#39D0BD"
                />
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-2">
                    {[25, 50, 72, 100].map((v) => (
                      <Button key={v} variant="outline" size="xs" onClick={() => setProgress(v)}>
                        {v}%
                      </Button>
                    ))}
                  </div>
                  <div className="font-heading text-xl font-bold text-[#39D0BD]">
                    <RollingNumber value={progress} suffix="%" />
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[rgba(145,161,181,0.14)] flex flex-col items-start gap-2.5">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#91A1B5]">
                  Magnifying Command Dock
                </span>
                <CommandDock
                  items={[
                    { id: "spark", label: "Overview", icon: <Sparkles className="w-4 h-4" />, active: true, onClick: () => toast.info("Overview selected") },
                    { id: "layers", label: "Stack", icon: <Layers className="w-4 h-4" />, onClick: () => toast.info("Stack selected") },
                    { id: "shield", label: "Security", icon: <ShieldCheck className="w-4 h-4" />, onClick: () => toast.info("Security selected") },
                    { id: "cli", label: "Terminal", icon: <Terminal className="w-4 h-4" />, onClick: () => toast.info("Terminal selected") },
                    { id: "cpu", label: "Benchmarks", icon: <Cpu className="w-4 h-4" />, onClick: () => toast.info("Benchmarks selected") },
                  ]}
                />
              </div>
            </Card>

            <Timeline
              items={[
                {
                  id: "tl-1",
                  title: "Spring UI Primitives",
                  meta: "Phase 01 · Design System",
                  accentColor: "#39D0BD",
                  badge: <Badge status="verified">VERIFIED</Badge>,
                  description: "Added Switch, MetricCard, ProgressBar, Timeline, and MotionReveal primitives.",
                },
                {
                  id: "tl-2",
                  title: "Global Reduced Motion",
                  meta: "Phase 02 · Accessibility",
                  accentColor: "#65CFE5",
                  badge: <Badge status="published">ACTIVE</Badge>,
                  description: "Wrapped RootLayout in MotionConfig reducedMotion='user' for seamless accessibility.",
                },
              ]}
            />
          </div>
        )}
      </section>
    </main>
  );
}
