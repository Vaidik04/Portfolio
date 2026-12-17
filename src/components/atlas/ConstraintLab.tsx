"use client";

import React, { useMemo, useState } from "react";
import { Wifi, WifiOff, Database, ShieldCheck, Cpu, Calculator } from "lucide-react";
import { Card } from "@/components/ds/Card";
import { Badge } from "@/components/ds/Badge";

export const ConstraintLab: React.FC = () => {
  // 1. Offline Scenario State
  const [internetUp, setInternetUp] = useState(false);
  const [dbReady, setDbReady] = useState(true);
  const [backupEncrypted, setBackupEncrypted] = useState(true);

  // 2. Financial Scenario State (Integer Paise vs Float)
  const [principalInr, setPrincipalInr] = useState(50000);
  const [rateMonthlyPct, setRateMonthlyPct] = useState(2.0);
  const [months, setMonths] = useState(6);

  // 3. Distributed NodeMeld Scenario
  const [peers, setPeers] = useState(4);
  const [tasks, setTasks] = useState(12);
  const [latencyMs, setLatencyMs] = useState(35);

  const financialCalc = useMemo(() => {
    const principalPaise = Math.round(principalInr * 100);
    const interestPaise = Math.round((principalPaise * (rateMonthlyPct / 100) * months));
    const totalPaise = principalPaise + interestPaise;
    const fmt = (p: number) =>
      `₹${(p / 100).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    return {
      principal: fmt(principalPaise),
      interest: fmt(interestPaise),
      total: fmt(totalPaise),
    };
  }, [principalInr, rateMonthlyPct, months]);

  const tasksPerPeer = Math.ceil(tasks / Math.max(1, peers));
  const estWaveMs = tasksPerPeer * latencyMs + 18;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
      {/* Scenario 1: Offline Sovereignty */}
      <Card variant="standard" className="p-5 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-mono uppercase tracking-wider text-[#39D0BD] inline-flex items-center gap-1.5">
            {internetUp ? <Wifi className="w-3.5 h-3.5" /> : <WifiOff className="w-3.5 h-3.5" />}
            <span>Offline Scenario</span>
          </span>
          <Badge status="simulated">SIMULATED</Badge>
        </div>

        <div className="space-y-2 text-xs font-mono">
          {[
            { label: "Internet Link", state: internetUp, toggle: () => setInternetUp((v) => !v) },
            { label: "Room WAL Database", state: dbReady, toggle: () => setDbReady((v) => !v) },
            { label: "Encrypted Backup", state: backupEncrypted, toggle: () => setBackupEncrypted((v) => !v) },
          ].map((ctrl) => (
            <button
              key={ctrl.label}
              type="button"
              onClick={ctrl.toggle}
              className="w-full p-2.5 rounded-xl bg-[#070C15] border border-[#91A1B5]/15 flex items-center justify-between cursor-pointer hover:border-[#39D0BD]/40"
            >
              <span className="text-[#F1F5F9]">{ctrl.label}</span>
              <span className={ctrl.state ? "text-[#39D0BD] font-bold" : "text-rose-400 font-bold"}>
                {ctrl.state ? "ONLINE" : "OFF"}
              </span>
            </button>
          ))}
        </div>

        <div className="p-3.5 rounded-xl bg-[#132238]/70 border border-[#91A1B5]/15 text-xs font-sans text-[#91A1B5] space-y-1">
          <div className="font-mono text-[10px] text-[#65CFE5] uppercase">Expected Architecture State</div>
          <p className="text-[#F1F5F9]">
            {!dbReady
              ? "Local DB unavailable: writes blocked safely until Room initialization completes."
              : internetUp
              ? "Cloud optional: Girvi & AdvoKosh continue reading/writing locally in Room WAL."
              : "Air-gapped mode: 100% of ledger, GST, and statute workflows continue uninterrupted."}
          </p>
          <div className="text-[11px] text-[#91A1B5] flex items-center gap-1.5 pt-1">
            <ShieldCheck className="w-3.5 h-3.5 text-[#39D0BD]" aria-hidden="true" />
            <span>Backup: {backupEncrypted ? "Encrypted archive ready" : "Unprotected export disabled"}</span>
          </div>
        </div>
      </Card>

      {/* Scenario 2: Financial Integer-Paise */}
      <Card variant="standard" className="p-5 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-mono uppercase tracking-wider text-[#F0A35D] inline-flex items-center gap-1.5">
            <Calculator className="w-3.5 h-3.5" />
            <span>Paise Interest Lab</span>
          </span>
          <Badge status="simulated">SIMULATED</Badge>
        </div>

        <div className="space-y-3 text-xs font-mono">
          <label className="block">
            <div className="flex justify-between text-[#91A1B5] mb-1">
              <span>Principal (₹)</span>
              <span className="text-[#F1F5F9]">₹{principalInr.toLocaleString("en-IN")}</span>
            </div>
            <input
              type="range"
              min={5000}
              max={200000}
              step={5000}
              value={principalInr}
              onChange={(e) => setPrincipalInr(Number(e.target.value))}
              className="w-full accent-[#F0A35D]"
            />
          </label>
          <label className="block">
            <div className="flex justify-between text-[#91A1B5] mb-1">
              <span>Monthly Rate (%)</span>
              <span className="text-[#F1F5F9]">{rateMonthlyPct.toFixed(1)}%</span>
            </div>
            <input
              type="range"
              min={0.5}
              max={5}
              step={0.5}
              value={rateMonthlyPct}
              onChange={(e) => setRateMonthlyPct(Number(e.target.value))}
              className="w-full accent-[#F0A35D]"
            />
          </label>
          <label className="block">
            <div className="flex justify-between text-[#91A1B5] mb-1">
              <span>Duration (Months)</span>
              <span className="text-[#F1F5F9]">{months} mo</span>
            </div>
            <input
              type="range"
              min={1}
              max={24}
              step={1}
              value={months}
              onChange={(e) => setMonths(Number(e.target.value))}
              className="w-full accent-[#F0A35D]"
            />
          </label>
        </div>

        <div className="p-3.5 rounded-xl bg-[#070C15] border border-[#91A1B5]/15 font-mono text-xs space-y-1 tabular-mono">
          <div className="flex justify-between text-[#91A1B5]">
            <span>Principal:</span>
            <span>{financialCalc.principal}</span>
          </div>
          <div className="flex justify-between text-[#F0A35D]">
            <span>Simple Interest:</span>
            <span>{financialCalc.interest}</span>
          </div>
          <div className="flex justify-between text-[#F1F5F9] font-bold pt-1 border-t border-[#91A1B5]/15">
            <span>Total Payable:</span>
            <span>{financialCalc.total}</span>
          </div>
        </div>
      </Card>

      {/* Scenario 3: NodeMeld Distributed */}
      <Card variant="standard" className="p-5 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-mono uppercase tracking-wider text-[#65CFE5] inline-flex items-center gap-1.5">
            <Cpu className="w-3.5 h-3.5" />
            <span>NodeMeld Peer Mesh</span>
          </span>
          <Badge status="simulated">SIMULATED</Badge>
        </div>

        <div className="space-y-3 text-xs font-mono">
          <label className="block">
            <div className="flex justify-between text-[#91A1B5] mb-1">
              <span>Nearby Peers</span>
              <span className="text-[#F1F5F9]">{peers} devices</span>
            </div>
            <input
              type="range"
              min={1}
              max={8}
              value={peers}
              onChange={(e) => setPeers(Number(e.target.value))}
              className="w-full accent-[#65CFE5]"
            />
          </label>
          <label className="block">
            <div className="flex justify-between text-[#91A1B5] mb-1">
              <span>OCR Job Batch</span>
              <span className="text-[#F1F5F9]">{tasks} tasks</span>
            </div>
            <input
              type="range"
              min={2}
              max={32}
              step={2}
              value={tasks}
              onChange={(e) => setTasks(Number(e.target.value))}
              className="w-full accent-[#65CFE5]"
            />
          </label>
          <label className="block">
            <div className="flex justify-between text-[#91A1B5] mb-1">
              <span>Simulated Link Latency</span>
              <span className="text-[#F1F5F9]">{latencyMs} ms</span>
            </div>
            <input
              type="range"
              min={10}
              max={120}
              step={5}
              value={latencyMs}
              onChange={(e) => setLatencyMs(Number(e.target.value))}
              className="w-full accent-[#65CFE5]"
            />
          </label>
        </div>

        <div className="p-3.5 rounded-xl bg-[#070C15] border border-[#91A1B5]/15 font-mono text-xs space-y-1 tabular-mono">
          <div className="flex justify-between text-[#91A1B5]">
            <span>Load / Peer:</span>
            <span className="text-[#F1F5F9]">~{tasksPerPeer} leased jobs</span>
          </div>
          <div className="flex justify-between text-[#65CFE5]">
            <span>Est. Model Wave:</span>
            <span>{estWaveMs} ms (simulated)</span>
          </div>
          <div className="text-[10px] text-[#687B92] pt-1 flex items-center gap-1.5">
            <Database className="w-3 h-3" aria-hidden="true" />
            <span>Browser simulation only; not physical device telemetry.</span>
          </div>
        </div>
      </Card>
    </div>
  );
};
