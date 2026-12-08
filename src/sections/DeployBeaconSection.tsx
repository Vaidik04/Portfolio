"use client";

import React, { useState } from "react";
import Image from "next/image";
import confetti from "canvas-confetti";
import { Mail, Send, Check, Copy, ArrowUpRight, Github, Linkedin, Play, Sparkles, Globe, Terminal } from "lucide-react";
import { proceduralAudio } from "@/lib/proceduralAudio";
import { useWorldStore } from "@/store/useWorldStore";

const SCOPE_OPTIONS = ["Android / Local-First", "Full-Stack Web", "Applied AI / Systems", "Engineering Role"];
const TIMELINE_OPTIONS = ["Immediate", "1-3 Months", "Exploring"];

export const DeployBeaconSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState("");
  const [name, setName] = useState("");
  const [emailInput, setEmailInput] = useState("");
  const [message, setMessage] = useState("");
  const [selectedScopes, setSelectedScopes] = useState<string[]>(["Applied AI / Systems"]);
  const [timeline, setTimeline] = useState<string>("Immediate");

  const { openTerminal } = useWorldStore();
  const directEmail = "vaidik.gandhi1@gmail.com";

  const copyDirectEmail = async () => {
    proceduralAudio.tick();
    try {
      await navigator.clipboard.writeText(directEmail);
      setCopyError("");
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopyError("Clipboard permission denied. Copy manually: vaidik.gandhi1@gmail.com");
    }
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
    const subject = encodeURIComponent(`[${scopeLine}] Inquiry from ${trimmedName}`);
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nReply-To: ${trimmedEmail}\nScope: ${scopeLine}\nTimeline: ${timeline}\n\n${trimmedMessage}`
    );
    window.location.href = `mailto:${directEmail}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  const toggleScope = (scope: string) => {
    proceduralAudio.tick();
    setSelectedScopes((prev) =>
      prev.includes(scope) ? prev.filter((s) => s !== scope) : [...prev, scope]
    );
  };

  return (
    <section
      id="contact"
      className="relative py-10 sm:py-14 px-4 sm:px-6 max-w-6xl mx-auto w-full z-10 pointer-events-auto overflow-hidden"
    >
      {/* Section Header */}
      <div className="flex flex-col gap-3 mb-8">
        <div className="text-[11px] font-mono uppercase tracking-widest text-accent-android inline-flex items-center gap-2">
          <Globe className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: "12s" }} />
          <span>Direct Contact · Bhopal, India (IST)</span>
        </div>
        <h2 className="swiss-heading font-heading font-bold text-white">
          Let&apos;s engineer something resilient.
        </h2>
        <p className="text-sm sm:text-base text-typography-secondary font-sans max-w-xl leading-relaxed">
          Open to software engineering roles, AI &amp; distributed systems research collaborations, and challenging systems engineering problems.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Column: Direct Access Points (6 Cols) */}
        <div className="lg:col-span-6 flex flex-col gap-6">
          {/* Founder Identity Card with Crisp High-Res Portrait */}
          <div className="obsidian-glass-strong p-4 rounded-xl flex items-center gap-4">
            <div className="relative w-14 h-14 rounded-lg overflow-hidden border border-accent-android/40 flex-shrink-0 bg-[#050608]">
              <Image
                src="/assets/vaidik_hero_portrait.jpg"
                alt="Vaidik Gandhi Portrait"
                fill
                sizes="56px"
                className="object-cover object-top"
              />
            </div>
            <div>
              <div className="font-heading font-bold text-sm text-typography-primary">
                Vaidik Gandhi
              </div>
              <div className="text-xs font-mono text-accent-android mt-0.5">
                Founder @ VaidikTech · Sovereign Android Architect
              </div>
              <div className="text-[11px] font-sans text-typography-muted mt-0.5">
                B.Tech CSE (AI &amp; ML) &apos;26 · Bhopal, India
              </div>
            </div>
          </div>

          <div className="obsidian-glass-strong p-6 rounded-2xl border border-white/10 flex flex-col gap-4">
            <span className="text-xs font-mono text-typography-muted uppercase tracking-wider">
              Direct Email
            </span>
            <div className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-black/40 border border-white/5">
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-accent-android" />
                <span className="font-mono text-xs sm:text-sm text-typography-primary font-medium">
                  {directEmail}
                </span>
              </div>
              <button
                type="button"
                onClick={copyDirectEmail}
                className="px-3 py-1.5 rounded-xl bg-white/[0.05] hover:bg-white/10 text-typography-secondary hover:text-white transition-colors flex items-center gap-1.5 text-xs font-mono cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-accent-android" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? "Copied" : "Copy"}</span>
              </button>
            </div>
            {copyError && (
              <p role="alert" className="text-[11px] font-mono text-rose-400">
                {copyError}
              </p>
            )}
            <p className="text-xs text-typography-secondary font-sans leading-relaxed">
              Direct inbox checked daily. Send engineering roles, architecture questions, or collaboration notes.
            </p>
          </div>

          {/* Social Proof Links */}
          <div className="grid grid-cols-2 gap-3">
            <a
              href="https://github.com/Vaidik04"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-2xl bg-surface border border-white/5 hover:border-white/20 transition-all flex items-center justify-between group"
            >
              <div className="flex items-center gap-2.5">
                <Github className="w-4 h-4 text-typography-muted group-hover:text-white transition-colors" />
                <span className="text-xs font-mono text-typography-secondary group-hover:text-white">
                  GitHub
                </span>
              </div>
              <ArrowUpRight className="w-3.5 h-3.5 text-typography-muted group-hover:text-accent-android transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href="https://in.linkedin.com/in/vaidik-gandhi-395b11378"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-2xl bg-surface border border-white/5 hover:border-white/20 transition-all flex items-center justify-between group"
            >
              <div className="flex items-center gap-2.5">
                <Linkedin className="w-4 h-4 text-accent-violet" />
                <span className="text-xs font-mono text-typography-secondary group-hover:text-white">
                  LinkedIn
                </span>
              </div>
              <ArrowUpRight className="w-3.5 h-3.5 text-typography-muted group-hover:text-accent-android transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href="https://play.google.com/store/apps/developer?id=VaidikTech"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-2xl bg-surface border border-white/5 hover:border-white/20 transition-all flex items-center justify-between group"
            >
              <div className="flex items-center gap-2.5">
                <Play className="w-4 h-4 text-accent-android fill-current" />
                <span className="text-xs font-mono text-typography-secondary group-hover:text-white">
                  Google Play
                </span>
              </div>
              <ArrowUpRight className="w-3.5 h-3.5 text-typography-muted group-hover:text-accent-android transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <button
              type="button"
              onClick={() => {
                proceduralAudio.tick();
                openTerminal();
              }}
              className="p-4 rounded-2xl bg-surface border border-white/5 hover:border-accent-cyan/40 transition-all flex items-center justify-between group text-left"
            >
              <div className="flex items-center gap-2.5">
                <Terminal className="w-4 h-4 text-accent-cyan" />
                <span className="text-xs font-mono text-typography-secondary group-hover:text-white">
                  CLI Terminal
                </span>
              </div>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/5 text-typography-muted">
                `
              </span>
            </button>
          </div>
        </div>

        {/* Right Column: Direct Dispatch Form (6 Cols) */}
        <div className="lg:col-span-6">
          <form
            onSubmit={submitContactInquiry}
            noValidate
            className="obsidian-glass-strong p-6 sm:p-8 rounded-2xl border border-white/10 flex flex-col gap-4"
          >
            <div className="flex items-center justify-between border-b border-white/5 pb-3">
              <span className="font-heading font-bold text-base text-typography-primary">
                Direct Dispatch Request
              </span>
              <span className="text-[11px] font-mono text-accent-android">
                Mailto Draft · Instant
              </span>
            </div>

            {formError && (
              <div role="alert" className="p-3 rounded-lg border border-rose-500/40 bg-rose-500/10 text-xs font-mono text-rose-300">
                {formError}
              </div>
            )}

            {submitted ? (
              <div className="p-8 text-center flex flex-col items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-accent-android/20 border border-accent-android flex items-center justify-center text-accent-android">
                  <Check className="w-6 h-6" />
                </div>
                <h4 className="font-heading font-bold text-lg text-white">
                  Mail Draft Prepared
                </h4>
                <p className="text-xs font-sans text-typography-secondary max-w-xs">
                  Your email client should open with a pre-filled draft to {directEmail}. If it did not open, copy the address on the left and send directly.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-3 text-xs font-mono text-accent-android hover:underline"
                >
                  Edit or compose another message
                </button>
              </div>
            ) : (
              <>
                {/* Selectable Scope Chips */}
                <div className="flex flex-col gap-2">
                  <span className="text-xs font-mono text-typography-muted">
                    Scope / Focus
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {SCOPE_OPTIONS.map((scope) => {
                      const active = selectedScopes.includes(scope);
                      return (
                        <button
                          key={scope}
                          type="button"
                          onClick={() => toggleScope(scope)}
                          className={`px-2.5 py-1.5 rounded-md font-mono text-[11px] border inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                            active
                              ? "bg-accent-android/15 border-accent-android/60 text-accent-android font-semibold"
                              : "bg-black/30 border-white/10 text-typography-muted hover:text-white hover:border-white/25"
                          }`}
                        >
                          {active && <Check className="w-3 h-3" />}
                          <span>{scope}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Timeline Chips */}
                <div className="flex flex-col gap-2">
                  <span className="text-xs font-mono text-typography-muted">
                    Timeline
                  </span>
                  <div className="flex flex-wrap gap-1.5">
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
                          className={`px-2.5 py-1 rounded-md font-mono text-[11px] border transition-colors cursor-pointer ${
                            active
                              ? "bg-[#F4F4F5] text-[#050608] border-[#F4F4F5] font-bold"
                              : "bg-black/30 border-white/10 text-typography-muted hover:text-white"
                          }`}
                        >
                          {t}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="beacon-name" className="text-xs font-mono text-typography-muted">
                    Your Name / Organization
                  </label>
                  <input
                    id="beacon-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name or organization"
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-xs font-mono text-typography-primary placeholder:text-typography-muted/50 focus:outline-none focus:border-accent-android/50"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="beacon-email" className="text-xs font-mono text-typography-muted">
                    Contact Email
                  </label>
                  <input
                    id="beacon-email"
                    type="email"
                    required
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-xs font-mono text-typography-primary placeholder:text-typography-muted/50 focus:outline-none focus:border-accent-android/50"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="beacon-message" className="text-xs font-mono text-typography-muted">
                    Project Scope / Requirements
                  </label>
                  <textarea
                    id="beacon-message"
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe your Android offline workflow, security boundary, or contract proposal..."
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-xs font-mono text-typography-primary placeholder:text-typography-muted/50 focus:outline-none focus:border-accent-android/50 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  style={{ backgroundColor: "#3DDC84", color: "#05060A" }}
                  className="mt-2 flex items-center justify-center gap-2 py-3 px-6 rounded-xl font-mono font-black text-xs tracking-wider uppercase transition-all shadow-[0_0_20px_rgba(61,220,132,0.35)] hover:scale-[1.02] active:scale-95 hover:brightness-105"
                >
                  <Send className="w-3.5 h-3.5 stroke-[2.5]" />
                  <span>Transmit Inquiry</span>
                </button>
              </>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

