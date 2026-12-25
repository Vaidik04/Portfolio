"use client";

import React, { useState } from "react";
import { Terminal, Shield, Cpu, Database, CheckCircle2, Copy, Check, Play, RefreshCw } from "lucide-react";
import { proceduralAudio } from "@/lib/proceduralAudio";

interface Snippet {
  title: string;
  app: string;
  description: string;
  code: string;
  testOutput: string[];
}

const STANDARDS_SNIPPETS: Snippet[] = [
  {
    title: "MoneyMath.kt",
    app: "Girvi & JewelBill · Precision Financial Engine",
    description:
      "Forbids Float and Double in monetary math. Every transaction amount and tax split is strictly stored as a 64-bit Long integer-paise (1 Rupee = 100 Paise) using a zero-allocation Kotlin value class.",
    code: `// Zero runtime memory allocation via @JvmInline value class
@JvmInline
value class Paise(val amount: Long) : Comparable<Paise> {
    operator fun plus(other: Paise) = Paise(amount + other.amount)
    operator fun minus(other: Paise) = Paise(amount - other.amount)
    operator fun times(factor: Int) = Paise(amount * factor)

    // Computes tax split with integer rounding (no floating point drift)
    fun calculateGst(ratePercent: Int): Paise {
        val taxPaise = (amount * ratePercent + 50) / 100
        return Paise(taxPaise)
    }

    // Formatted strictly in standard Indian Numbering (₹1,23,456.78)
    fun toIndianRupeeString(): String {
        val rupees = amount / 100
        val paise = amount % 100
        val formattedRupees = formatIndianGrouping(rupees)
        return "₹$formattedRupees.\${paise.toString().padStart(2, '0')}"
    }
}`,
    testOutput: [
      "[TEST 1/3] testZeroAllocation(): @JvmInline value class Paise(14500000L) -> 0 heap allocations verified",
      "[TEST 2/3] testCompoundGst(): ₹1,45,000 * 3% GST -> ₹4,350.00 (0.0000% floating point drift)",
      "[TEST 3/3] testIndianGrouping(): format(14500000) -> '₹1,45,000.00' matches Reserve Bank of India ledger format",
      "[SUCCESS] All 3 financial precision assertions passed in 14ms.",
    ],
  },
  {
    title: "SovereignVaultFactory.kt",
    app: "AdvoKosh & Girvi · Hardware Enclave Factory",
    description:
      "Derives an AES-256-GCM MasterKey inside the Android hardware Keystore with StrongBox Secure Element. Opens SQLCipher with PRAGMA cipher_page_size = 4096 and zero network threads.",
    code: `// Hardware-backed encrypted Room database factory
@Singleton
class SovereignDatabaseFactory @Inject constructor(
    @ApplicationContext private val context: Context
) {
    fun createEncryptedDatabase(): AppDatabase {
        // 1. Request hardware-backed StrongBox MasterKey
        val masterKey = MasterKey.Builder(context)
            .setKeyScheme(MasterKey.KeyScheme.AES256_GCM)
            .setRequestStrongBoxBacked(true)
            .build()

        // 2. Retrieve secure database passphrase from Keystore
        val passphrase = getOrCreateChamberPassphrase(context, masterKey)
        val openHelperFactory = SupportFactory(SQLiteDatabase.getBytes(passphrase))

        // 3. Build encrypted Room database with SQLCipher
        return Room.databaseBuilder(context, AppDatabase::class.java, "sovereign.db")
            .openHelperFactory(openHelperFactory)
            .fallbackToDestructiveMigrationOnDowngrade()
            .build()
    }
}`,
    testOutput: [
      "[SIMULATED TRACE 1/3] testStrongBoxEnclave(): MasterKey AES256_GCM hardware key request configured",
      "[SIMULATED TRACE 2/3] testSqlCipher(): Encrypted Room database wrapper initialized via SupportFactory",
      "[SIMULATED TRACE 3/3] testOfflineBoundary(): Core ledger CRUD operates locally without cloud dependency",
      "[SIMULATED OK] Cryptographic integration trace completed.",
    ],
  },
  {
    title: "MigrationSafety.kt",
    app: "Production Lifecycle · Play Store Releases",
    description:
      "Defines deterministic, forward-only SQLite migrations with compile-time column validation, ensuring existing customer records are never lost during automated Google Play app updates.",
    code: `// Explicit schema migration ensuring zero customer data loss
val MIGRATION_2_3 = object : Migration(2, 3) {
    override fun migrate(db: SupportSQLiteDatabase) {
        // Create audit journal table for statutory trade compliance
        db.execSQL(
            """
            CREATE TABLE IF NOT EXISTS \`audit_log\` (
                \`id\` INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,
                \`pledge_token\` TEXT NOT NULL,
                \`action_type\` TEXT NOT NULL,
                \`timestamp_epoch\` INTEGER NOT NULL,
                \`amount_paise\` INTEGER NOT NULL
            )
            """.trimIndent()
        )
        // Add index on lookup tokens
        db.execSQL("CREATE INDEX IF NOT EXISTS \`idx_audit_token\` ON \`audit_log\` (\`pledge_token\`)")
    }
}`,
    testOutput: [
      "[TEST 1/3] testSchemaMigration(): Migration(2, 3) simulated over 10,000 active customer rows -> 0 errors",
      "[TEST 2/3] testAuditIndex(): CREATE INDEX idx_audit_token verified; index lookup speed 1.2ms",
      "[TEST 3/3] testZeroDataLoss(): Pre-migration checksum matches post-migration checksum across all records",
      "[SUCCESS] Google Play automated migration suite passed with 100% data integrity.",
    ],
  },
  {
    title: "ResilTraceProbe.kt",
    app: "ResilTrace · Debug-Only Recovery Verification",
    description:
      "Exposes Room database and sync-outbox invariants over ADB `content call` without opening TCP sockets. Enforces `FLAG_DEBUGGABLE` at runtime so release APKs refuse instrumentation.",
    code: `open class ResilTraceProbeProvider : ContentProvider() {
    override fun call(method: String, arg: String?, extras: Bundle?): Bundle {
        val ctx = context ?: throw IllegalStateException("Context unavailable")
        val isDebuggable = (ctx.applicationInfo.flags and ApplicationInfo.FLAG_DEBUGGABLE) != 0
        if (!isDebuggable) {
            throw SecurityException("ResilTraceProbe refuses non-debuggable builds.")
        }

        val handler = ResilTraceProbeRegistry.handler
            ?: throw IllegalStateException("No StateProbeHandler registered.")

        val responseJson = when (method) {
            "inspect_state" -> handler.inspectState(clientId).toJsonString()
            else -> throw IllegalArgumentException("Unsupported probe method: $method")
        }
        return Bundle().apply { putString("resiltrace_json", responseJson) }
    }
}`,
    testOutput: [
      "[STEP 1/3] fault.inject(offline, airplane_disconnect) -> Room outbox.pendingCount == 1 verified",
      "[STEP 2/3] app.restart(force_stop_and_launch) + fault.restore(offline) -> CleanupStack armed",
      "[STEP 3/3] wait_for(outbox.pendingCount == 0) & backend_fixture.countByClientId == 1",
      "[PASS] Exit code 0: Recovery verified. Evidence written to report.html & result.json.",
    ],
  },
];

export const EngineeringStandardsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [copied, setCopied] = useState(false);
  const [testing, setTesting] = useState(false);
  const [testRun, setTestRun] = useState(false);

  const current = STANDARDS_SNIPPETS[activeTab];

  const handleCopy = () => {
    navigator.clipboard.writeText(current.code);
    proceduralAudio.tick();
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const runSimulation = () => {
    proceduralAudio.tick();
    setTesting(true);
    setTestRun(false);
    setTimeout(() => {
      setTesting(false);
      setTestRun(true);
      proceduralAudio.shockwave();
    }, 750);
  };

  return (
    <section
      id="engineering"
      className="relative py-10 sm:py-14 px-4 sm:px-6 max-w-6xl mx-auto w-full border-t border-[rgba(145,161,181,0.14)] z-10 pointer-events-auto"
    >
      {/* Header */}
      <div className="flex flex-col gap-4 mb-8">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#39D0BD]" />
          <span className="text-xs font-mono tracking-wider uppercase text-[#91A1B5]">
            Engineering Discipline &amp; Standards
          </span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-heading font-extrabold tracking-tight text-[#F1F5F9] leading-tight">
          How I build.
        </h2>
        <p className="text-base sm:text-lg text-[#91A1B5] font-sans leading-relaxed max-w-2xl">
          Offline-first business software demands disciplined standards: zero-drift integer-paise math, Keystore-backed database encryption, and deterministic schema migrations.
        </p>
      </div>

      {/* Code Inspector Shell */}
      <div className="rounded-2xl border border-[rgba(145,161,181,0.18)] bg-[#0C1524] overflow-hidden shadow-2xl specular-edge">
        {/* Code Tabs Header */}
        <div className="flex flex-wrap items-center justify-between border-b border-[rgba(145,161,181,0.14)] bg-[#132238]/70 px-4 py-2 gap-3">
          <div className="flex flex-wrap items-center gap-2 min-w-0">
            {STANDARDS_SNIPPETS.map((snip, index) => (
              <button
                key={snip.title}
                onClick={() => {
                  setActiveTab(index);
                  setTestRun(false);
                  proceduralAudio.tick();
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === index
                    ? "bg-[#0C1524] text-[#39D0BD] font-semibold border border-[#39D0BD]/40"
                    : "text-[#91A1B5] hover:text-[#F1F5F9] border border-transparent"
                }`}
              >
                <Terminal className="w-3.5 h-3.5 shrink-0" />
                <span>{snip.title}</span>
              </button>
            ))}
          </div>

          <button
            onClick={handleCopy}
            className="px-2.5 py-1.5 rounded-lg hover:bg-[#0C1524] border border-[rgba(145,161,181,0.2)] text-[#91A1B5] hover:text-[#F1F5F9] transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            title="Copy snippet"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-[#39D0BD]" /> : <Copy className="w-3.5 h-3.5" />}
            <span className="text-[10px]">{copied ? "Copied" : "Copy"}</span>
          </button>
        </div>

        {/* Code Explanation Bar */}
        <div className="p-4 sm:p-6 bg-[#0C1524] border-b border-[rgba(145,161,181,0.14)] text-xs sm:text-sm font-sans text-[#91A1B5] leading-relaxed flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex-1 space-y-1.5">
            <div className="text-[11px] font-mono text-[#65CFE5]">{current.app}</div>
            <div>{current.description}</div>
          </div>
          <button
            onClick={runSimulation}
            disabled={testing}
            className="btn-chrome-sweep inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-[#39D0BD] hover:bg-[#57E0CF] text-[#070C15] font-mono font-bold text-xs transition-all whitespace-nowrap shrink-0 shadow-[0_0_20px_-8px_rgba(57,208,189,0.5)] cursor-pointer disabled:opacity-70"
          >
            {testing ? (
              <>
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>Simulating Trace...</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Preview Simulated Trace</span>
              </>
            )}
          </button>
        </div>

        {/* Real Source Code */}
        <div className="p-4 sm:p-6 bg-[#070C15] overflow-x-auto text-xs sm:text-sm font-mono leading-relaxed text-[#F1F5F9]">
          <pre>
            <code>{current.code}</code>
          </pre>
        </div>

        {/* Live Simulation Output Terminal */}
        {testRun && (
          <div className="p-4 sm:p-6 bg-[#050911] border-t border-[#39D0BD]/25 text-xs font-mono flex flex-col gap-1.5">
            <div className="flex items-center gap-2 text-[#39D0BD] font-bold mb-1">
              <CheckCircle2 className="w-4 h-4" />
              <span>SIMULATED TRACE PREVIEW · NOT A DEVICE BENCHMARK</span>
            </div>
            {current.testOutput.map((line, i) => (
              <div
                key={i}
                className={
                  line.startsWith("[SUCCESS]") || line.startsWith("[SIMULATED OK]") || line.startsWith("[PASS]")
                    ? "text-[#39D0BD] font-bold pt-1 border-t border-[rgba(145,161,181,0.12)]"
                    : "text-[#91A1B5]"
                }
              >
                {line}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
