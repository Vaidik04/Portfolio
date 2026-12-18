"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Mail,
  Send,
  Check,
  Copy,
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  Github,
  Linkedin,
  Play,
  Globe,
  Terminal,
} from "lucide-react";
import { proceduralAudio } from "@/lib/proceduralAudio";
import { useWorldStore } from "@/store/useWorldStore";
import { Button, FieldWrapper, Input, Textarea, Card, Badge, toast } from "@/components/ds";

const PURPOSE_OPTIONS = [
  "Full-Time Engineering Role",
  "Android / Offline-First Product",
  "Applied AI & Systems Architecture",
  "Technical Advisory / Review",
];
const SCOPE_OPTIONS = [
  "Android / Local-First",
  "Full-Stack Web",
  "Applied AI / Systems",
  "Distributed Mesh / Edge",
];
const TIMELINE_OPTIONS = ["Immediate", "1–3 Months", "Flexible / Exploring"];

const TOTAL_STEPS = 5;

export const DeployBeaconSection: React.FC = () => {
  const [step, setStep] = useState(1);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState("");

  const [purpose, setPurpose] = useState<string>(PURPOSE_OPTIONS[0]);
  const [selectedScopes, setSelectedScopes] = useState<string[]>(["Android / Local-First"]);
  const [message, setMessage] = useState("");
  const [timeline, setTimeline] = useState<string>("Immediate");
  const [budgetNote, setBudgetNote] = useState("");
  const [name, setName] = useState("");
  const [emailInput, setEmailInput] = useState("");
  const shouldReduceMotion = useReducedMotion();

  const { openTerminal } = useWorldStore();
  const directEmail = "vaidik.gandhi1@gmail.com";

  const copyDirectEmail = async () => {
    proceduralAudio.tick();
    try {
      await navigator.clipboard.writeText(directEmail);
      setCopyError("");
      setCopied(true);
      toast.success("Email copied", directEmail);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopyError("Clipboard permission denied. Copy manually: vaidik.gandhi1@gmail.com");
    }
  };

  const toggleScope = (scope: string) => {
    proceduralAudio.tick();
    setSelectedScopes((prev) =>
      prev.includes(scope) ? prev.filter((s) => s !== scope) : [...prev, scope]
    );
  };

  const handleNext = () => {
    setFormError("");
    if (step === 2 && selectedScopes.length === 0) {
      setFormError("Select at least one technical area to continue.");
      return;
    }
    if (step === 3 && message.trim().length < 10) {
      setFormError("Please enter at least 10 characters describing your project or role.");
      return;
    }
    proceduralAudio.tick();
    setStep((s) => Math.min(TOTAL_STEPS, s + 1));
  };

  const handleBack = () => {
    setFormError("");
    proceduralAudio.tick();
    setStep((s) => Math.max(1, s - 1));
  };

  const submitContactInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = emailInput.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail.includes("@") || trimmedMessage.length < 10) {
      setFormError("Enter your name, a valid email address, and at least 10 characters of scope.");
      return;
    }

    setFormError("");
    proceduralAudio.shockwave();
    const scopeLine = selectedScopes.length > 0 ? selectedScopes.join(", ") : "General";
    const subject = encodeURIComponent(`[${purpose}] ${scopeLine} — ${trimmedName}`);
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nReply-To: ${trimmedEmail}\nPurpose: ${purpose}\nTechnical Area: ${scopeLine}\nTimeline: ${timeline}${
        budgetNote.trim() ? `\nBudget / Notes: ${budgetNote.trim()}` : ""
      }\n\n${trimmedMessage}`
    );
    window.location.href = `mailto:${directEmail}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="relative py-10 sm:py-14 px-4 sm:px-6 max-w-6xl mx-auto w-full z-10 pointer-events-auto overflow-hidden"
    >
      {/* Section Header */}
      <div className="flex flex-col gap-3 mb-8">
        <div className="text-[11px] font-mono uppercase tracking-widest text-[#39D0BD] inline-flex items-center gap-2">
          <Globe className="w-3.5 h-3.5" />
          <span>Direct Contact · Bhopal, India (IST)</span>
        </div>
        <h1 className="swiss-heading font-heading font-bold text-[#F1F5F9]">
          Let&apos;s engineer something resilient.
        </h1>
        <p className="text-sm sm:text-base text-[#91A1B5] font-sans max-w-xl leading-relaxed">
          Open to software engineering roles, AI &amp; distributed systems collaborations, and offline-first product engineering.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left Column: Direct Access Points */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          <Card variant="elevated" className="p-4 flex items-center gap-4">
            <div className="relative w-14 h-14 rounded-xl overflow-hidden border border-[#39D0BD]/40 flex-shrink-0 bg-[#070C15]">
              <Image
                src="/assets/vaidik_hero_portrait.jpg"
                alt="Vaidik Gandhi Portrait"
                fill
                sizes="56px"
                className="object-cover object-top"
              />
            </div>
            <div>
              <div className="font-heading font-bold text-sm text-[#F1F5F9]">
                Vaidik Gandhi
              </div>
              <div className="text-xs font-mono text-[#39D0BD] mt-0.5">
                Founder @ VaidikTech · Systems &amp; Android
              </div>
              <div className="text-[11px] font-sans text-[#708198] mt-0.5">
                B.Tech CSE (AI &amp; ML) &apos;26 · Bhopal, India
              </div>
            </div>
          </Card>

          <Card variant="technical" className="p-5 flex flex-col gap-3.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-[#91A1B5] uppercase tracking-wider">
                Direct Email
              </span>
              <Badge status="verified">
                Checked Daily
              </Badge>
            </div>

            <div className="flex items-center justify-between gap-3 p-3 rounded-xl bg-[#070C15] border border-[rgba(145,161,181,0.14)]">
              <div className="flex items-center gap-2.5 min-w-0">
                <Mail className="w-4 h-4 text-[#39D0BD] shrink-0" />
                <span className="font-mono text-xs sm:text-sm text-[#F1F5F9] truncate">
                  {directEmail}
                </span>
              </div>
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={copyDirectEmail}
                leadingIcon={copied ? <Check className="w-3.5 h-3.5 text-[#55C99A]" /> : <Copy className="w-3.5 h-3.5" />}
              >
                {copied ? "Copied" : "Copy"}
              </Button>
            </div>

            {copyError && (
              <p role="alert" className="text-xs font-mono text-[#EF7777]">
                {copyError}
              </p>
            )}
          </Card>

          {/* Direct Links */}
          <div className="grid grid-cols-2 gap-3">
            <a
              href="https://github.com/Vaidik04"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-2xl bg-[#0C1524] border border-[rgba(145,161,181,0.15)] hover:border-[#39D0BD]/40 transition-all flex items-center justify-between group"
            >
              <div className="flex items-center gap-2.5">
                <Github className="w-4 h-4 text-[#91A1B5] group-hover:text-[#F1F5F9] transition-colors" />
                <span className="text-xs font-mono text-[#91A1B5] group-hover:text-[#F1F5F9]">
                  GitHub
                </span>
              </div>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#708198] group-hover:text-[#39D0BD] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href="https://in.linkedin.com/in/vaidik-gandhi-395b11378"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-2xl bg-[#0C1524] border border-[rgba(145,161,181,0.15)] hover:border-[#79A9ED]/50 transition-all flex items-center justify-between group"
            >
              <div className="flex items-center gap-2.5">
                <Linkedin className="w-4 h-4 text-[#79A9ED]" />
                <span className="text-xs font-mono text-[#91A1B5] group-hover:text-[#F1F5F9]">
                  LinkedIn
                </span>
              </div>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#708198] group-hover:text-[#79A9ED] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href="https://play.google.com/store/apps/developer?id=VaidikTech"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-2xl bg-[#0C1524] border border-[rgba(145,161,181,0.15)] hover:border-[#39D0BD]/40 transition-all flex items-center justify-between group"
            >
              <div className="flex items-center gap-2.5">
                <Play className="w-4 h-4 text-[#39D0BD] fill-current" />
                <span className="text-xs font-mono text-[#91A1B5] group-hover:text-[#F1F5F9]">
                  Google Play
                </span>
              </div>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#708198] group-hover:text-[#39D0BD] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <button
              type="button"
              onClick={() => {
                proceduralAudio.tick();
                openTerminal();
              }}
              className="p-4 rounded-2xl bg-[#0C1524] border border-[rgba(145,161,181,0.15)] hover:border-[#65CFE5]/45 transition-all flex items-center justify-between group text-left cursor-pointer"
            >
              <div className="flex items-center gap-2.5">
                <Terminal className="w-4 h-4 text-[#65CFE5]" />
                <span className="text-xs font-mono text-[#91A1B5] group-hover:text-[#F1F5F9]">
                  CLI Terminal
                </span>
              </div>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#132238] text-[#91A1B5]">
                `
              </span>
            </button>
          </div>
        </div>

        {/* Right Column: Guided 5-Step Enquiry Wizard */}
        <div className="lg:col-span-7">
          <form
            onSubmit={submitContactInquiry}
            noValidate
            className="p-6 sm:p-7 rounded-2xl bg-[#0C1524] border border-[rgba(145,161,181,0.18)] flex flex-col gap-5 shadow-[0_16px_48px_rgba(0,0,0,0.4)]"
          >
            {/* Header & Progress Bar */}
            <div className="flex flex-col gap-3 border-b border-[rgba(145,161,181,0.14)] pb-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-heading font-bold text-base text-[#F1F5F9]">
                  Guided Engineering Enquiry
                </span>
                <span className="text-[11px] font-mono text-[#39D0BD] tabular-nums">
                  Step {submitted ? TOTAL_STEPS : step} / {TOTAL_STEPS}
                </span>
              </div>
              <div className="grid grid-cols-5 gap-1.5" aria-hidden="true">
                {[1, 2, 3, 4, 5].map((idx) => (
                  <div
                    key={idx}
                    className={`h-1.5 rounded-full transition-colors ${
                      idx <= (submitted ? TOTAL_STEPS : step)
                        ? "bg-[#39D0BD]"
                        : "bg-[#132238]"
                    }`}
                  />
                ))}
              </div>
            </div>

            {formError && (
              <div
                role="alert"
                className="p-3 rounded-xl border border-[#EF7777]/45 bg-[#EF7777]/10 text-xs font-mono text-[#EF7777]"
              >
                {formError}
              </div>
            )}

            {submitted ? (
              <motion.div
                key="submitted"
                initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={shouldReduceMotion ? { duration: 0 } : { type: "spring", stiffness: 360, damping: 28 }}
                className="p-6 sm:p-8 text-center flex flex-col items-center gap-3"
              >
                <div className="w-12 h-12 rounded-full bg-[#39D0BD]/15 border border-[#39D0BD] flex items-center justify-center text-[#39D0BD]">
                  <Check className="w-6 h-6" />
                </div>
                <h4 className="font-heading font-bold text-lg text-[#F1F5F9]">
                  Mailto Draft Prepared
                </h4>
                <p className="text-xs sm:text-sm font-sans text-[#91A1B5] max-w-md leading-relaxed">
                  Your email client should open with a structured draft addressed to {directEmail}. If no client opened, copy the email address on the left.
                </p>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setSubmitted(false)}
                  className="mt-2"
                >
                  Edit or compose another message
                </Button>
              </motion.div>
            ) : (
              <>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`step-${step}`}
                    initial={shouldReduceMotion ? false : { opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: -14 }}
                    transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  >
                {step === 1 && (
                  <div className="space-y-3">
                    <div className="text-xs font-mono uppercase tracking-wider text-[#91A1B5]">
                      1. Purpose of Enquiry
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {PURPOSE_OPTIONS.map((opt) => {
                        const active = purpose === opt;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => {
                              proceduralAudio.tick();
                              setPurpose(opt);
                            }}
                            className={`min-h-[48px] p-3.5 rounded-xl border text-left text-xs font-mono transition-all cursor-pointer flex items-center justify-between gap-2 ${
                              active
                                ? "bg-[#39D0BD]/15 border-[#39D0BD] text-[#F1F5F9] font-semibold"
                                : "bg-[#0A1320] border-[rgba(145,161,181,0.16)] text-[#91A1B5] hover:border-[rgba(145,161,181,0.34)]"
                            }`}
                          >
                            <span>{opt}</span>
                            {active && <Check className="w-3.5 h-3.5 text-[#39D0BD] shrink-0" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-3">
                    <div className="text-xs font-mono uppercase tracking-wider text-[#91A1B5]">
                      2. Technical Areas (Select one or more)
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {SCOPE_OPTIONS.map((scope) => {
                        const active = selectedScopes.includes(scope);
                        return (
                          <button
                            key={scope}
                            type="button"
                            onClick={() => toggleScope(scope)}
                            className={`min-h-[48px] p-3.5 rounded-xl font-mono text-xs border inline-flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                              active
                                ? "bg-[#39D0BD]/15 border-[#39D0BD] text-[#F1F5F9] font-semibold"
                                : "bg-[#0A1320] border-[rgba(145,161,181,0.16)] text-[#91A1B5] hover:text-[#F1F5F9]"
                            }`}
                          >
                            <span>{scope}</span>
                            {active && <Check className="w-3.5 h-3.5 text-[#39D0BD] shrink-0" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <FieldWrapper
                    id="beacon-message"
                    label="3. Project Scope / Role Brief"
                    required
                    helperText="Minimum 10 characters. Describe your Android workflow, AI pipeline, or engineering role."
                  >
                    <Textarea
                      id="beacon-message"
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Describe your requirements, offline constraints, or team context..."
                    />
                  </FieldWrapper>
                )}

                {step === 4 && (
                  <div className="space-y-4">
                    <div className="space-y-2.5">
                      <span className="text-xs font-mono uppercase tracking-wider text-[#91A1B5]">
                        4. Timeline
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {TIMELINE_OPTIONS.map((t) => {
                          const active = timeline === t;
                          return (
                            <button
                              key={t}
                              type="button"
                              onClick={() => {
                                proceduralAudio.tick();
                                setTimeline(t);
                              }}
                              className={`min-h-[40px] px-3.5 py-2 rounded-xl font-mono text-xs border transition-colors cursor-pointer ${
                                active
                                  ? "bg-[#39D0BD] text-[#070C15] border-[#39D0BD] font-bold"
                                  : "bg-[#0A1320] border-[rgba(145,161,181,0.16)] text-[#91A1B5] hover:text-[#F1F5F9]"
                              }`}
                            >
                              {t}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <FieldWrapper
                      id="beacon-budget"
                      label="Optional Compensation / Budget Note"
                      helperText="Leave blank for general engineering roles or open-ended discussions."
                    >
                      <Input
                        id="beacon-budget"
                        type="text"
                        value={budgetNote}
                        onChange={(e) => setBudgetNote(e.target.value)}
                        placeholder="e.g., Full-time SDE / Fixed milestone"
                      />
                    </FieldWrapper>
                  </div>
                )}

                {step === 5 && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <FieldWrapper id="beacon-name" label="Your Name / Organization" required>
                        <Input
                          id="beacon-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your name or team"
                        />
                      </FieldWrapper>

                      <FieldWrapper id="beacon-email" label="Contact Email" required>
                        <Input
                          id="beacon-email"
                          type="email"
                          required
                          value={emailInput}
                          onChange={(e) => setEmailInput(e.target.value)}
                          placeholder="you@company.com"
                        />
                      </FieldWrapper>
                    </div>

                    <div className="p-3.5 rounded-xl bg-[#0A1320] border border-[rgba(145,161,181,0.14)] text-xs font-mono text-[#91A1B5] space-y-1">
                      <div>
                        <span className="text-[#708198]">Purpose:</span>{" "}
                        <span className="text-[#F1F5F9]">{purpose}</span>
                      </div>
                      <div>
                        <span className="text-[#708198]">Areas:</span>{" "}
                        <span className="text-[#39D0BD]">{selectedScopes.join(", ")}</span>
                      </div>
                      <div>
                        <span className="text-[#708198]">Timeline:</span>{" "}
                        <span className="text-[#F1F5F9]">{timeline}</span>
                      </div>
                    </div>
                  </div>
                )}
                  </motion.div>
                </AnimatePresence>

                {/* Navigation Controls */}
                <div className="flex items-center justify-between gap-3 pt-2 border-t border-[rgba(145,161,181,0.12)]">
                  {step > 1 ? (
                    <Button
                      type="button"
                      variant="ghost"
                      size="md"
                      onClick={handleBack}
                      leadingIcon={<ArrowLeft className="w-4 h-4" />}
                    >
                      Back
                    </Button>
                  ) : (
                    <span className="text-[11px] font-mono text-[#708198]">
                      Mailto Draft · No Server Tracking
                    </span>
                  )}

                  {step < TOTAL_STEPS ? (
                    <Button
                      type="button"
                      variant="primary"
                      size="md"
                      onClick={handleNext}
                      trailingIcon={<ArrowRight className="w-4 h-4" />}
                    >
                      Continue
                    </Button>
                  ) : (
                    <Button
                      type="submit"
                      variant="primary"
                      size="md"
                      leadingIcon={<Send className="w-4 h-4" />}
                    >
                      Prepare Email Draft
                    </Button>
                  )}
                </div>
              </>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};
