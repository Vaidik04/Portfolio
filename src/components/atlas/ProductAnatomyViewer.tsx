"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { RotateCcw, ArrowRight, Play, FileCode, AlertTriangle } from "lucide-react";
import { PRODUCT_ANATOMIES, type ProductAnatomy } from "@/data/atlas";
import { Card } from "@/components/ds/Card";
import { Badge } from "@/components/ds/Badge";
import { Button } from "@/components/ds/Button";

export interface ProductAnatomyViewerProps {
  initialAppId?: "girvi" | "jewelbill" | "advokosh";
}

export const ProductAnatomyViewer: React.FC<ProductAnatomyViewerProps> = ({
  initialAppId = "girvi",
}) => {
  const [selectedAppId, setSelectedAppId] = useState<"girvi" | "jewelbill" | "advokosh">(initialAppId);
  const [stepIdx, setStepIdx] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const product: ProductAnatomy =
    PRODUCT_ANATOMIES.find((p) => p.id === selectedAppId) || PRODUCT_ANATOMIES[0];
  const currentStep = product.steps[stepIdx] || product.steps[0];

  const handleSelectProduct = (id: "girvi" | "jewelbill" | "advokosh") => {
    setSelectedAppId(id);
    setStepIdx(0);
  };

  return (
    <Card variant="standard" className="p-5 sm:p-7 space-y-6">
      {/* Header & Product Switcher */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-[#91A1B5]/15">
        <div className="flex items-center gap-3">
          <div className="relative w-10 h-10 rounded-xl overflow-hidden border border-[#91A1B5]/20 bg-[#070C15]">
            <Image
              src={product.icon}
              alt={`${product.name} icon`}
              fill
              sizes="40px"
              className="object-cover"
            />
          </div>
          <div>
            <div className="text-[10px] font-mono uppercase tracking-widest text-[#39D0BD]">
              Product Anatomy · {product.appId}
            </div>
            <h3 className="text-xl font-heading font-bold text-[#F1F5F9]">
              {product.name} Workflow Trace
            </h3>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {PRODUCT_ANATOMIES.map((p) => {
            const active = p.id === product.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => handleSelectProduct(p.id)}
                style={active ? { backgroundColor: p.accent, color: "#070C15" } : undefined}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-colors cursor-pointer ${
                  active ? "font-bold" : "bg-[#132238] text-[#91A1B5] hover:text-[#F1F5F9]"
                }`}
              >
                {p.name}
              </button>
            );
          })}
          <Button
            variant="outline"
            size="xs"
            onClick={() => setStepIdx(0)}
            leadingIcon={<RotateCcw className="w-3 h-3" />}
          >
            Reset
          </Button>
        </div>
      </div>

      {/* Step Progress & Selector */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-[11px] font-mono text-[#91A1B5]">
          <span>
            Step {stepIdx + 1} of {product.steps.length}
          </span>
          <a
            href={product.playUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[#39D0BD] hover:underline"
          >
            <Play className="w-3 h-3 fill-current" aria-hidden="true" />
            <span>Google Play ({product.appId})</span>
          </a>
        </div>
        <div className="h-1.5 w-full rounded-full bg-[#132238] overflow-hidden">
          <div
            className="h-full transition-all duration-300 rounded-full"
            style={{
              width: `${((stepIdx + 1) / product.steps.length) * 100}%`,
              backgroundColor: product.accent,
            }}
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
          {product.steps.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setStepIdx(idx)}
              className={`text-left p-3 rounded-xl border text-xs font-mono transition-colors cursor-pointer ${
                idx === stepIdx
                  ? "bg-[#132238] border-[#39D0BD] text-[#F1F5F9] font-semibold"
                  : "bg-[#070C15] border-[#91A1B5]/15 text-[#91A1B5] hover:text-[#F1F5F9]"
              }`}
            >
              {s.title}
            </button>
          ))}
        </div>
      </div>

      {/* Flow Split: 4-Stage Pipeline + Authentic Screenshot */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${product.id}-${currentStep.id}`}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
          transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
        >
        <div className="lg:col-span-7 space-y-3">
          {[
            { label: "01 · User Action", value: currentStep.userAction, tone: product.accent },
            { label: "02 · Application Logic", value: currentStep.appLogic, tone: "#39D0BD" },
            { label: "03 · Data Operation", value: currentStep.dataOp, tone: "#65CFE5" },
            { label: "04 · User-Visible Result", value: currentStep.visibleResult, tone: "#F1F5F9" },
          ].map((stage, i) => (
            <div
              key={stage.label}
              className="p-3.5 rounded-xl bg-[#070C15] border border-[#91A1B5]/15 flex items-start gap-3"
            >
              <ArrowRight
                className="w-3.5 h-3.5 mt-1 flex-shrink-0"
                style={{ color: stage.tone }}
                aria-hidden="true"
              />
              <div>
                <div
                  className="text-[10px] font-mono uppercase tracking-wider font-semibold"
                  style={{ color: stage.tone }}
                >
                  {stage.label}
                </div>
                <p className="text-xs sm:text-sm text-[#F1F5F9] font-sans mt-0.5 leading-relaxed">
                  {stage.value}
                </p>
              </div>
              {i < 3 && <span className="sr-only">then</span>}
            </div>
          ))}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-[11px] font-mono">
            <span className="inline-flex items-center gap-1.5 text-[#65CFE5]">
              <FileCode className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{currentStep.sourceFile}</span>
            </span>
            <Badge status="verified">Shipped Workflow</Badge>
          </div>

          <div className="p-3 rounded-xl bg-[#132238]/60 border border-[#F0A35D]/25 text-xs font-sans text-[#91A1B5] flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 text-[#F0A35D] flex-shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              <strong className="text-[#F1F5F9]">Edge Case Handled:</strong> {currentStep.edgeCase}
            </span>
          </div>
        </div>

        <div className="lg:col-span-5 flex justify-center">
          <div className="relative w-full max-w-[260px] aspect-[9/17] rounded-2xl overflow-hidden border border-[#91A1B5]/25 bg-[#070C15] shadow-2xl">
            <Image
              src={currentStep.screenshot}
              alt={`${product.name} — ${currentStep.title}`}
              fill
              sizes="260px"
              className="object-cover object-top"
            />
          </div>
        </div>
        </motion.div>
      </AnimatePresence>
    </Card>
  );
};
