"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Power,
  Wifi,
  WifiOff,
  CheckCircle2,
  XCircle,
  Copy,
  Check,
  Play,
  RefreshCw,
  ArrowRight,
  Layers,
  Printer,
} from "lucide-react";
import { useWorldStore } from "@/store/useWorldStore";
import { proceduralAudio } from "@/lib/proceduralAudio";
import { Magnetic } from "@/components/ui/Magnetic";
import CountUp from "@/components/reactbits/CountUp";
import { MagicBento, BentoCell } from "@/components/reactbits/MagicBento";
import { AnimatedList, type AnimatedListEntry } from "@/components/reactbits/AnimatedList";

interface StackLayer {
  num: string;
  name: string;
  tech: string;
  summary: string;
  filename: string;
  code: string;
}

const STACK_LAYERS: StackLayer[] = [
  {
    num: "01",
    name: "Edge Vision & Reactive UI",
    tech: "Jetpack Compose · CameraX · YOLOv8",
    summary:
      "Declarative sub-16ms UI rendering & on-device vision inference running directly on mobile NPU/DSP without cloud round-trips.",
    filename: "PawnLedgerScreen.kt",
    code: `@Composable
fun LedgerDashboard(vm: LedgerViewModel = hiltViewModel()) {
    val state by vm.uiState.collectAsStateWithLifecycle()
    LazyColumn {
        items(state.entries, key = { it.id }) { item ->
            EntryRow(entry = item, onInspect = vm::openEntry)
        }
    }
}`,
  },
  {
    num: "02",
    name: "Consensus & State",
    tech: "Kotlin StateFlow · P2P Mesh · Python",
    summary:
      "Deterministic unidirectional state machines & ad-hoc NodeMeld mesh sync operating cleanly over severed or intermittent links.",
    filename: "SwarmConsensus.kt",
    code: `@Immutable
data class NodeState(
    val epoch: Long,
    val ledgerHash: String,
    val balancePaise: Paise = Paise(0L)
)
val state: StateFlow<NodeState> = _state.asStateFlow()`,
  },
  {
    num: "03",
    name: "Air-Gapped Persistence",
    tech: "Room SQLite · WAL Mode · Zero INTERNET Perm",
    summary:
      "Sensitive ledgers declare zero INTERNET permissions; transactions commit locally in < 4ms with atomic rollback safety.",
    filename: "PledgeDao.kt",
    code: `@Dao
interface PledgeDao {
    @Query("SELECT * FROM pledges WHERE active = 1 ORDER BY updatedAt DESC")
    fun streamActive(): Flow<List<PledgeEntity>>

    @Transaction
    suspend fun settleAtomic(id: Long, amountPaise: Long)
}`,
  },
  {
    num: "04",
    name: "Cryptographic Boundary",
    tech: "SQLCipher AES-256 · 64k PBKDF2 · HMAC-SHA512",
    summary:
      "Full-page 4096-byte cipher encryption verified on every write so raw storage dumps yield pure pseudorandom ciphertext.",
    filename: "CipherFactory.kt",
    code: `val hook = SQLiteDatabaseHook { db ->
    db.execSQL("PRAGMA cipher_page_size = 4096;")
    db.execSQL("PRAGMA kdf_iter = 64000;")
    db.execSQL("PRAGMA cipher_hmac_algorithm = HMAC_SHA512;")
}
SupportOpenHelperFactory(masterBytes, hook)`,
  },
  {
    num: "05",
    name: "Silicon Root of Trust",
    tech: "Android StrongBox HSM · Hardware Keystore",
    summary:
      "Master keys are generated inside isolated Secure Element silicon; private key material never enters readable host RAM.",
    filename: "StrongBoxEnclave.kt",
    code: `MasterKey.Builder(context, "vaidik_strongbox_key")
    .setKeyScheme(MasterKey.KeyScheme.AES256_GCM)
    .setRequestStrongBoxBacked(true)
    .build()`,
  },
];

const RECEIPT_PRESETS = [
  { label: "22K Ring (10g)", basePaise: 8425050 },
  { label: "24K Coin (20g)", basePaise: 15840000 },
];

export const EngineeringCraftSection: React.FC = () => {
  const {
    isPlugPulled,
    togglePlug,
    isOffline,
    manualExploded,
    toggleManualExploded,
    setFocusedLayer,
  } = useWorldStore();

  const [flickering, setFlickering] = useState(false);
  const [activeLayer, setActiveLayer] = useState(3);
  const [copiedCode, setCopiedCode] = useState(false);
  const [runningBench, setRunningBench] = useState(false);
  const [benchResult, setBenchResult] = useState<{
    floatTotal: string;
    longTotal: string;
    driftPaise: string;
  } | null>(null);

  const [presetIdx, setPresetIdx] = useState(0);
  const [printingReceipt, setPrintingReceipt] = useState(false);
  const [receiptPrinted, setReceiptPrinted] = useState(false);

  const isActuallyOffline = isPlugPulled || isOffline;
  const layer = STACK_LAYERS[activeLayer];

  const basePaise = RECEIPT_PRESETS[presetIdx].basePaise;
  const halfGstPaise = Math.round((basePaise * 15) / 1000);
  const totalPaise = basePaise + halfGstPaise * 2;
  const fmtINR = (paise: number) =>
    `₹${(paise / 100).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

  const telemetryStream: AnimatedListEntry[] = useMemo(() => {
    if (isActuallyOffline) {
      return [
        {
          id: "off-1",
          title: "Cloud Sync: POST /api/v2/ledger/sync",
          detail: "ERR_INTERNET_DISCONNECTED · Timed out",
          meta: "HTTP 504",
          tone: "rose",
        },
        {
          id: "off-2",
          title: "Room WAL Commit (Girvi Ledger)",
          detail: "64-bit Long paise transaction atomic write",
          meta: "1.8 ms",
          tone: "emerald",
        },
        {
          id: "off-3",
          title: "NodeMeld P2P_CLUSTER Beacon",
          detail: "ECDH P-256 peer relay via Wi-Fi Direct",
          meta: "0 Cloud",
          tone: "cyan",
        },
      ];
    }
    return [
      {
        id: "on-1",
        title: "Service Worker Shell Precached",
        detail: "Offline fallback routes ready in local cache",
        meta: "SW OK",
        tone: "emerald",
      },
      {
        id: "on-2",
        title: "StrongBox Keystore Enclave Verified",
        detail: "AES-256-GCM key bound to hardware TEE",
        meta: "64k KDF",
        tone: "cyan",
      },
      {
        id: "on-3",
        title: "Cloud Upstream Probe (Optional)",
        detail: "Flip Pull the Plug to simulate basement outage",
        meta: "148 ms",
        tone: "amber",
      },
    ];
  }, [isActuallyOffline]);

  const toggleAirGapSimulation = () => {
    proceduralAudio.breakerThud();
    setFlickering(true);
    setTimeout(() => setFlickering(false), 420);
    togglePlug();
  };

  const selectStackLayer = (idx: number) => {
    proceduralAudio.tick();
    setActiveLayer(idx);
    setFocusedLayer(idx + 1);
  };

  const copyLayerSnippet = async () => {
    proceduralAudio.tick();
    try {
      await navigator.clipboard.writeText(layer.code);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      setCopiedCode(false);
    }
  };

  const runMathProver = () => {
    proceduralAudio.tick();
    setRunningBench(true);
    setTimeout(() => {
      let floatSum = 0.0;
      let paiseSum = BigInt(0);
      for (let i = 0; i < 10000; i++) {
        floatSum += 19.99;
        paiseSum += BigInt(1999);
      }
      const floatPaiseDiff = Math.abs(floatSum * 100 - Number(paiseSum));
      setBenchResult({
        floatTotal: `₹${floatSum.toLocaleString("en-IN", { minimumFractionDigits: 6, maximumFractionDigits: 8 })}`,
        longTotal: `₹${(Number(paiseSum) / 100).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
        driftPaise: floatPaiseDiff.toExponential(2),
      });
      setRunningBench(false);
      proceduralAudio.shockwave();
    }, 280);
  };

  const triggerThermalPrint = () => {
    proceduralAudio.tick();
    setPrintingReceipt(true);
    setReceiptPrinted(false);
    setTimeout(() => {
      setPrintingReceipt(false);
      setReceiptPrinted(true);
      proceduralAudio.tick();
    }, 240);
  };

  return (
    <section
      id="engineering-craft"
      className="relative py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full z-10 pointer-events-auto border-t border-white/[0.08]"
    >
      {flickering && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-[999] pointer-events-none bg-black/70 animate-pulse"
          style={{ animationIterationCount: 3, animationDuration: "0.14s" }}
        />
      )}

      {/* Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-8 border-b border-white/[0.08]">
        <div className="max-w-2xl">
          <div className="text-[11px] font-mono uppercase tracking-widest text-accent-android mb-2">
            03 // Engineering Craft &amp; Live Proofs
          </div>
          <h2 className="swiss-heading font-heading font-bold text-white">
            Pull the plug. Verify the math. Print in 240ms.
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              proceduralAudio.tick();
              toggleManualExploded();
            }}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md border border-white/10 hover:border-white/30 text-xs font-mono text-typography-muted hover:text-white transition-colors cursor-pointer"
          >
            <Layers className="w-3.5 h-3.5 text-sky-400" />
            <span>{manualExploded ? "Collapse 3D Stack" : "Explode 3D Stack"}</span>
          </button>
          <Link
            href="/proof"
            onClick={() => proceduralAudio.tick()}
            className="inline-flex items-center gap-1.5 text-xs font-mono text-accent-android hover:underline"
          >
            <span>Full Proof Suite</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Verified Quantitative Benchmarks Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 py-6">
        {[
          { label: "Paise Ledger Drift", to: 0, suffix: " paise", detail: "64-bit Long fixed-point" },
          { label: "ESC/POS Thermal Print", to: 240, suffix: "ms", detail: "Direct Bluetooth SPP" },
          { label: "PBKDF2 Key Stretching", to: 64000, suffix: "x", detail: "StrongBox AES-256-GCM" },
          { label: "Android Network Perms", to: 0, suffix: " perms", detail: "Air-gapped manifest" },
        ].map((item) => (
          <BentoCell key={item.label} className="p-4">
            <div className="text-[10px] font-mono uppercase tracking-wider text-typography-faint">
              {item.label}
            </div>
            <div className="text-xl sm:text-2xl font-heading font-bold text-white mt-1 tabular-mono">
              <CountUp to={item.to} suffix={item.suffix} separator="," duration={1.4} />
            </div>
            <div className="text-[11px] font-mono text-typography-muted mt-0.5">{item.detail}</div>
          </BentoCell>
        ))}
      </div>

      {/* Asymmetric Magic Bento Grid */}
      <MagicBento>
        {/* Cell 1 (7 Cols): Air-Gap Outage Simulator + AnimatedList Telemetry Feed */}
        <BentoCell className="md:col-span-7 p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-white/[0.08]">
            <div>
              <div className="flex items-center gap-2 text-[11px] font-mono text-typography-muted mb-1.5">
                {isActuallyOffline ? (
                  <>
                    <WifiOff className="w-3.5 h-3.5 text-accent-android" />
                    <span className="text-accent-android font-bold uppercase">
                      {isOffline ? "True Browser Offline" : "Simulated Air-Gap Active"}
                    </span>
                  </>
                ) : (
                  <>
                    <Wifi className="w-3.5 h-3.5 text-sky-400" />
                    <span>Service Worker Active · Offline Shell Precached</span>
                  </>
                )}
              </div>
              <h3 className="text-xl font-heading font-bold text-white tracking-tight">
                Cloud goes down. Software doesn&apos;t.
              </h3>
              <p className="text-xs text-typography-muted font-sans leading-relaxed mt-1 max-w-xl">
                Flip the breaker to watch remote SaaS APIs stall while Room WAL, NodeMeld P2P, and local StrongBox encryption keep running.
              </p>
            </div>

            <Magnetic strength={0.2}>
              <button
                type="button"
                onClick={toggleAirGapSimulation}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-md border font-mono font-bold text-[11px] uppercase tracking-wider transition-all cursor-pointer flex-shrink-0 ${
                  isActuallyOffline
                    ? "bg-accent-android/15 border-accent-android text-accent-android"
                    : "bg-rose-500/10 border-rose-500/50 hover:border-rose-400 text-rose-300"
                }`}
              >
                <Power className={`w-3.5 h-3.5 ${isActuallyOffline ? "rotate-180" : ""}`} />
                <span>{isActuallyOffline ? "Restore Link" : "Pull the Plug"}</span>
              </button>
            </Magnetic>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-4 font-mono text-[11px]">
            <div className="p-3 rounded-lg bg-[#050608] border border-white/[0.06] flex items-center justify-between">
              <span className="text-typography-faint">Cloud SaaS</span>
              <span className={`inline-flex items-center gap-1.5 ${isActuallyOffline ? "text-rose-400 font-bold" : "text-sky-400"}`}>
                {isActuallyOffline ? <XCircle className="w-3.5 h-3.5" /> : <RefreshCw className="w-3 h-3 animate-spin" />}
                <span>{isActuallyOffline ? "HTTP 504 · Halted" : "148ms RTT"}</span>
              </span>
            </div>
            <div className="p-3 rounded-lg bg-[#050608] border border-accent-android/25 flex items-center justify-between">
              <span className="text-typography-faint">Sovereign Runtime</span>
              <span className="inline-flex items-center gap-1.5 text-accent-android font-bold">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>0ms Local WAL</span>
              </span>
            </div>
          </div>

          <AnimatedList items={telemetryStream} maxHeight="195px" />
        </BentoCell>

        {/* Cell 2 (5 Cols): Prover A — 10,000-Op Float Drift vs Long Paise */}
        <BentoCell className="md:col-span-5 p-5 sm:p-6 justify-between">
          <div>
            <div className="text-[10px] font-mono uppercase tracking-widest text-accent-android mb-1.5">
              Prover A // Deterministic Math
            </div>
            <h3 className="text-lg font-heading font-bold text-white">
              Float Drift vs. 64-bit Long Paise
            </h3>
            <p className="text-xs text-typography-muted font-sans mt-1.5 leading-relaxed">
              Execute 10,000 high-frequency ₹19.99 additions directly in-browser to compare IEEE 754 drift against integer paise exactness.
            </p>

            <button
              type="button"
              onClick={runMathProver}
              disabled={runningBench}
              className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-md bg-accent-android text-[#050608] font-mono font-bold text-[11px] uppercase tracking-wider hover:brightness-110 transition-all cursor-pointer"
            >
              {runningBench ? (
                <>
                  <RefreshCw className="w-3 h-3 animate-spin" />
                  <span>Running 10k ops...</span>
                </>
              ) : (
                <>
                  <Play className="w-3 h-3 fill-current" />
                  <span>Run 10k Ops Test</span>
                </>
              )}
            </button>
          </div>

          <div className="mt-5 p-4 rounded-xl bg-[#050608] border border-white/[0.08] font-mono text-[11px] space-y-2.5 tabular-mono">
            {benchResult ? (
              <>
                <div>
                  <div className="flex justify-between text-typography-faint mb-1">
                    <span>IEEE 754 Float64</span>
                    <span className="text-rose-400">{benchResult.floatTotal}</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-white/[0.05] overflow-hidden">
                    <div className="h-full w-[94%] bg-rose-400/80 rounded-full" />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-white font-bold mb-1">
                    <span>64-bit Long Paise</span>
                    <span className="text-accent-android">{benchResult.longTotal}</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-white/[0.05] overflow-hidden">
                    <div className="h-full w-full bg-accent-android rounded-full" />
                  </div>
                </div>
                <div className="pt-2 border-t border-white/[0.06] text-[10px] flex justify-between">
                  <span className="text-accent-android">PASS · 0 Paise Drift</span>
                  <span className="text-rose-400">Float Err: {benchResult.driftPaise}p</span>
                </div>
              </>
            ) : (
              <div className="text-typography-faint text-[11px] leading-relaxed">
                Expected exact sum: ₹1,99,900.00. Click Run to inspect live divergence.
              </div>
            )}
          </div>
        </BentoCell>

        {/* Cell 3 (5 Cols): Prover B — HSN 7113 Split GST & 240ms ESC/POS Tape */}
        <BentoCell className="md:col-span-5 p-5 sm:p-6 justify-between" accent="rgba(245, 194, 107, 0.2)">
          <div>
            <div className="text-[10px] font-mono uppercase tracking-widest text-[#F5C26B] mb-1.5">
              Prover B // Hardware POS
            </div>
            <h3 className="text-lg font-heading font-bold text-white">
              HSN 7113 &amp; 240ms ESC/POS
            </h3>

            <div className="flex items-center gap-1.5 mt-3">
              {RECEIPT_PRESETS.map((p, idx) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => {
                    proceduralAudio.tick();
                    setPresetIdx(idx);
                  }}
                  className={`px-2.5 py-1 rounded text-[10px] font-mono border cursor-pointer transition-colors ${
                    presetIdx === idx
                      ? "bg-[#F4F4F5] text-[#050608] border-[#F4F4F5] font-bold"
                      : "border-white/10 text-typography-muted hover:text-white"
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={triggerThermalPrint}
              disabled={printingReceipt}
              className="mt-3 inline-flex items-center gap-2 px-3.5 py-2 rounded-md border border-[#F5C26B]/50 bg-[#F5C26B]/10 hover:bg-[#F5C26B]/20 text-[#F5C26B] font-mono font-bold text-[11px] uppercase tracking-wider transition-all cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>{printingReceipt ? "Spooling 58mm..." : "Print 240ms Receipt"}</span>
            </button>
          </div>

          <div className="mt-5 p-3.5 rounded-xl bg-[#050608] border border-white/[0.08] font-mono text-[10px] space-y-1.5 tabular-mono text-typography-muted">
            <div className="flex justify-between text-white font-bold border-b border-dashed border-white/15 pb-1.5">
              <span>JEWELBILL ESC/POS</span>
              <span className={receiptPrinted ? "text-accent-android" : ""}>
                {receiptPrinted ? "240ms OK" : "58mm SPP"}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Taxable ({RECEIPT_PRESETS[presetIdx].label}):</span>
              <span className="text-white">{fmtINR(basePaise)}</span>
            </div>
            <div className="flex justify-between">
              <span>CGST (1.5%) + SGST (1.5%):</span>
              <span>{fmtINR(halfGstPaise)} × 2</span>
            </div>
            <div className="flex justify-between text-[#F5C26B] font-bold pt-1.5 border-t border-dashed border-white/15">
              <span>NET PAYABLE:</span>
              <span>{fmtINR(totalPaise)}</span>
            </div>
          </div>
        </BentoCell>

        {/* Cell 4 (7 Cols): 5-Layer Cryptographic & Systems Stack Inspector */}
        <BentoCell className="md:col-span-7 p-5 sm:p-6">
          <div className="flex items-center justify-between mb-3.5">
            <span className="text-[11px] font-mono uppercase tracking-widest text-typography-muted">
              5-Layer Cryptographic &amp; Systems Stack
            </span>
            <Link
              href="/architecture"
              onClick={() => proceduralAudio.tick()}
              className="text-[11px] font-mono text-sky-400 hover:underline"
            >
              Architecture Deep-Dive →
            </Link>
          </div>

          <div className="grid grid-cols-5 p-1 bg-[#050608] border border-white/[0.08] rounded-lg mb-4 gap-1">
            {STACK_LAYERS.map((item, idx) => {
              const selected = activeLayer === idx;
              return (
                <button
                  key={item.num}
                  type="button"
                  onClick={() => selectStackLayer(idx)}
                  className={`relative py-1.5 px-2 text-center font-mono text-[11px] rounded-md transition-colors cursor-pointer ${
                    selected
                      ? "text-[#050608] font-bold"
                      : "text-typography-muted hover:text-white"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="craftLayerTab"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 bg-[#F4F4F5] rounded-md"
                    />
                  )}
                  <span className="relative z-10">L{item.num}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between flex-wrap gap-2 mb-1">
            <h4 className="text-base sm:text-lg font-heading font-bold text-white">
              {layer.num} · {layer.name}
            </h4>
            <span className="text-[11px] font-mono text-accent-android">{layer.tech}</span>
          </div>
          <p className="text-xs text-typography-muted font-sans leading-relaxed mb-3">
            {layer.summary}
          </p>

          <div className="rounded-lg border border-white/[0.08] bg-[#050608] overflow-hidden mt-auto">
            <div className="flex items-center justify-between px-4 py-2 border-b border-white/[0.06] text-[11px] font-mono text-typography-faint">
              <span className="text-white/80">{layer.filename}</span>
              <button
                type="button"
                onClick={copyLayerSnippet}
                className="inline-flex items-center gap-1 hover:text-white transition-colors cursor-pointer"
              >
                {copiedCode ? (
                  <>
                    <Check className="w-3 h-3 text-accent-android" />
                    <span className="text-accent-android">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
            <pre className="p-4 text-[11px] font-mono leading-relaxed text-sky-300/90 overflow-x-auto">
              <code>
                {layer.code.split("\n").map((line, i) => (
                  <span key={i} className="block">
                    <span className="inline-block w-6 select-none text-typography-faint/60 tabular-mono">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>{line}</span>
                  </span>
                ))}
              </code>
            </pre>
          </div>
        </BentoCell>
      </MagicBento>
    </section>
  );
};
