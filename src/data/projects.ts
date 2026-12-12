export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  name: string;
  tagline: string;
  timeline: string;
  category: "commercial" | "systems" | "ai" | "tools";
  badge: string;
  badgeType: "playstore" | "production" | "research" | "opensource";
  platform: string;
  icon: string;
  heroImage: string;
  screenshots?: string[];
  problem: string;
  solution: string;
  techStack: string[];
  keyMetrics: ProjectMetric[];
  highlights: string[];
  links: {
    playStore?: string;
    github?: string;
    demo?: string;
  };
  accentColor?: string;
  codeSnippet?: {
    filename: string;
    language: string;
    code: string;
  };
}

export const PROJECTS: Project[] = [
  // =========================================================================
  // 1. GIRVI (गिरवी) - PUBLISHED ON GOOGLE PLAY
  // =========================================================================
  {
    id: "girvi",
    name: "Girvi (गिरवी)",
    tagline: "Digital Management Solution for Pawn & Girvi Businesses",
    timeline: "Apr 2025 - Present",
    category: "commercial",
    badge: "Published on Google Play",
    badgeType: "playstore",
    platform: "Native Android · Kotlin 2.0+ & Room 2.6+",
    icon: "/assets/apps/girvi/logo.png",
    heroImage: "/assets/apps/girvi/01_dashboard.png",
    screenshots: [
      "/assets/apps/girvi/01_dashboard.png",
      "/assets/apps/girvi/02_calculator_simple.png",
      "/assets/apps/girvi/03_calculator_compound.png",
      "/assets/apps/girvi/04_add_transaction.png",
      "/assets/apps/girvi/05_transactions_list.png",
      "/assets/apps/girvi/06_reports.png",
      "/assets/apps/girvi/07_nayi_bahi.png",
      "/assets/apps/girvi/08_profile_settings.png",
      "/assets/apps/girvi/09_settings.png",
      "/assets/apps/girvi/10_about_vaidiktech.png"
    ],
    accentColor: "#3DDC84",
    problem:
      "Traditional Indian pawnbrokers and moneylenders (sahukars) manage hundreds of active collateral pledge loans across physical paper registers. Finding customer transaction history, calculating accrued monthly compound interest accurately, and safeguarding pledged gold photos is vulnerable to physical damage, disputes, and audit risks.",
    solution:
      "Engineered a native, 100% offline-first Android solution with Kotlin and Room Database under MVVM architecture. The application explicitly declares ZERO network permissions (no android.permission.INTERNET), guaranteeing complete local data sovereignty. Manages the full pledge lifecycle from CameraX photo evidence recording and monthly compound interest calculations to partial capital settlements and encrypted local database backups.",
    techStack: [
      "Kotlin 2.0+ (K2)",
      "Android 15 (SDK 35)",
      "Room SQLite 2.6+",
      "MVVM Architecture",
      "Coroutines & StateFlow 1.8+",
      "Jetpack ViewModel",
      "CameraX 1.4+",
      "Zero Network Permissions",
      "Local Encrypted Backup"
    ],
    keyMetrics: [
      { label: "Network Permissions", value: "0 (Air-Gapped)" },
      { label: "Play Store Release", value: "Published" },
      { label: "Interest Precision", value: "Compound Paise Math" },
      { label: "Local Data Sovereignty", value: "100% On-Device" }
    ],
    highlights: [
      "Complete customer pledge lifecycle tracking (active, partial payment, redeemed, overdue)",
      "Zero-permission architecture guaranteeing 100% air-gapped data sovereignty for financial records",
      "Custom integer-paise financial engine eliminating IEEE 754 floating-point rounding errors",
      "Integrated CameraX image capture with on-device compression for pledged jewelry items",
      "One-click WhatsApp customer payment reminders and localized billing receipts",
      "Encrypted SQLite/Room database export and restoration without relying on external servers"
    ],
    links: {
      playStore: "https://play.google.com/store/apps/details?id=com.girvi.app",
      github: "https://github.com/Vaidik04/GirviAndroid"
    },
    codeSnippet: {
      filename: "GirviInterestEngine.kt",
      language: "kotlin",
      code: `package com.girvi.app.core.math

/**
 * Air-gapped integer-paise financial computation engine.
 * Eliminates IEEE 754 floating-point inaccuracies in monthly compounding interest.
 */
class GirviInterestEngine {
    fun calculateCompoundInterest(
        principalPaise: Long,
        monthlyRateBasisPoints: Long, // e.g. 2.0% -> 200 bps
        elapsedDays: Int
    ): Long {
        val wholeMonths = elapsedDays / 30
        val remainderDays = elapsedDays % 30
        
        var currentPrincipal = principalPaise
        for (m in 0 until wholeMonths) {
            val monthInterest = (currentPrincipal * monthlyRateBasisPoints) / 10000L
            currentPrincipal += monthInterest
        }
        
        val dailyInterest = ((currentPrincipal * monthlyRateBasisPoints) / 10000L * remainderDays) / 30L
        return (currentPrincipal - principalPaise) + dailyInterest
    }
}`
    }
  },

  // =========================================================================
  // 2. JEWELBILL (JEWELINVOICE) - PUBLISHED ON GOOGLE PLAY
  // =========================================================================
  {
    id: "jewelbill",
    name: "JewelBill (JewelInvoice)",
    tagline: "Jewellery Billing, Multi-Karat GST & Thermal POS Workstation",
    timeline: "Dec 2025 - Feb 2026",
    category: "commercial",
    badge: "Published on Google Play",
    badgeType: "playstore",
    platform: "Native Android · Java 21 & Room SQLite 2.6+",
    icon: "/assets/apps/jewelbill/logo.png",
    heroImage: "/assets/apps/jewelbill/01_dashboard.png",
    screenshots: [
      "/assets/apps/jewelbill/01_dashboard.png",
      "/assets/apps/jewelbill/02_create_invoice.png",
      "/assets/apps/jewelbill/03_all_invoices.png",
      "/assets/apps/jewelbill/04_view_invoice.png",
      "/assets/apps/jewelbill/05_daybook.png",
      "/assets/apps/jewelbill/06_reports_analytics.png",
      "/assets/apps/jewelbill/07_inventory.png",
      "/assets/apps/jewelbill/08_karigar_workshop.png",
      "/assets/apps/jewelbill/09_refinery_melting.png",
      "/assets/apps/jewelbill/10_repair_orders.png",
      "/assets/apps/jewelbill/14_invoice_celebration.png"
    ],
    accentColor: "#22D3EE",
    problem:
      "Jewelry retail billing in India involves complex multi-karat calculations (24K, 22K, 18K), dynamic daily metal rates, net weight after deducting stone weights, making charges (per gram or flat percentage), 3% split GST (1.5% CGST + 1.5% SGST), and instant thermal receipt printing at checkout counters.",
    solution:
      "Built a high-performance native Android billing workstation engineered in modern Java 21, Room SQLite 2.6+, and MVVM architecture. Integrates Bluetooth ESC/POS thermal printing for standard 58mm and 80mm receipt printers with raw bitmap generation, HSN 7113 compliance, automatic GST calculation, and real-time customer khata balance tracking.",
    techStack: [
      "Java 21 / Kotlin Interop",
      "Android 15 (SDK 35)",
      "Room SQLite 2.6+",
      "Bluetooth ESC/POS Thermal Protocol",
      "MVVM Architecture",
      "Thermal Receipt Bytecode Engine",
      "Split GST 3% (HSN 7113)",
      "Multi-Karat Purity Engine"
    ],
    keyMetrics: [
      { label: "Play Store Release", value: "Published" },
      { label: "Thermal POS Support", value: "58mm & 80mm ESC/POS" },
      { label: "Academic Verification", value: "IIT Kharagpur Java Elite" },
      { label: "GST Compliance", value: "3% Split CGST/SGST" },
      { label: "Purity Calculations", value: "24K / 22K / 18K / Silver" }
    ],
    highlights: [
      "Hardware-level ESC/POS raw byte stream printing over classic Bluetooth RFCOMM",
      "Backed by formal IIT Kharagpur Elite Certification in Java (concurrency, raw I/O streams, bytecode)",
      "Dynamic multi-karat valuation engine computing gross weight, stone weight, and net weight",
      "Complete GST breakdown compliant with Indian tax standards (CGST 1.5% + SGST 1.5%)",
      "Integrated customer ledger (Khata) maintaining debit, credit, and outstanding balance history",
      "High-speed item catalog with instant search, making charges auto-adjustment, and barcode support",
      "Zero-latency offline operation engineered for fast-paced retail checkout counters"
    ],
    links: {
      playStore: "https://play.google.com/store/apps/details?id=com.jewellery.invoice",
      github: "https://github.com/Vaidik04/InvoiceApp"
    },
    codeSnippet: {
      filename: "EscPosThermalPrinter.java",
      language: "java",
      code: `package com.jewellery.invoice.printer;

import java.io.OutputStream;
import java.nio.charset.StandardCharsets;

public class EscPosThermalPrinter {
    private static final byte[] INIT = {0x1B, 0x40};
    private static final byte[] ALIGN_CENTER = {0x1B, 0x61, 0x01};
    private static final byte[] DOUBLE_HEIGHT_BOLD = {0x1B, 0x21, 0x38};
    private static final byte[] CUT_PAPER = {0x1D, 0x56, 0x41, 0x00};

    public void printInvoice(OutputStream os, String shopName, String invoiceNo, long totalPaise) throws Exception {
        os.write(INIT);
        os.write(ALIGN_CENTER);
        os.write(DOUBLE_HEIGHT_BOLD);
        os.write((shopName + "\n").getBytes(StandardCharsets.UTF_8));
        os.write(new byte[]{0x1B, 0x21, 0x00});
        os.write(("INVOICE: #" + invoiceNo + "\n").getBytes(StandardCharsets.UTF_8));
        os.write(("TOTAL: Rs. " + (totalPaise / 100.0) + "\n\n").getBytes(StandardCharsets.UTF_8));
        os.write(CUT_PAPER);
        os.flush();
    }
}`
    }
  },

  // =========================================================================
  // 3. ADVOKOSH (एडवोकोश) - PUBLISHED ON GOOGLE PLAY
  // =========================================================================
  {
    id: "advokosh",
    name: "AdvoKosh (एडवोकोश)",
    tagline: "Indian Advocate Practice Management & Legal Repository",
    timeline: "Nov 2025 - Present",
    category: "commercial",
    badge: "Published on Google Play",
    badgeType: "playstore",
    platform: "Native Android · Jetpack Compose M3 & SQLCipher 4.5+",
    icon: "/assets/apps/advokosh/logo.png",
    heroImage: "/assets/apps/advokosh/01_dashboard.png",
    screenshots: [
      "/assets/apps/advokosh/01_dashboard.png",
      "/assets/apps/advokosh/02_cases_screen.png",
      "/assets/apps/advokosh/03_new_case_form.png",
      "/assets/apps/advokosh/04_clients_screen.png",
      "/assets/apps/advokosh/05_prospective_intake.png",
      "/assets/apps/advokosh/06_calendar_court_board.png",
      "/assets/apps/advokosh/07_tools_more_screen.png",
      "/assets/apps/advokosh/08_bns_converter.png",
      "/assets/apps/advokosh/09_limitation_calculator.png",
      "/assets/apps/advokosh/10_legal_notices.png",
      "/assets/apps/advokosh/11_billing_ledger.png"
    ],
    accentColor: "#7C5CFF",
    problem:
      "Indian advocates and law chambers manage sensitive client dossiers, court hearing schedules, and statutory transitions (IPC to Bharatiya Nyaya Sanhita - BNS, CrPC to BNSS, IEA to BSA). Leaking privileged case communications or missing critical limitation deadlines carries severe disciplinary and legal consequences.",
    solution:
      "Architected a single-activity native Android practice management workstation in Jetpack Compose and Material 3 (BOM 2024.10+). Secures all client records with SQLCipher 4.5.5 256-bit AES-CBC full-database encryption backed by Android Keystore MasterKey (AES-256-GCM). Features 8 reliable WorkManager background alert workers, bilingual cross-law mapping tables (IPC ↔ BNS), and 8 offline court draft legal templates.",
    techStack: [
      "Kotlin 2.0+ (K2)",
      "Jetpack Compose M3",
      "Android 15 (SDK 35)",
      "SQLCipher 4.5.5 (AES-256)",
      "Android Keystore MasterKey",
      "WorkManager 2.9+",
      "Room Database 2.6+",
      "Coroutines & StateFlow 1.8+"
    ],
    keyMetrics: [
      { label: "Play Store Release", value: "Published" },
      { label: "Database Security", value: "SQLCipher 256-bit AES" },
      { label: "Key Storage", value: "Hardware Keystore MasterKey" },
      { label: "Alert Workers", value: "8 WorkManager Tasks" }
    ],
    highlights: [
      "Hardware-backed Android Keystore MasterKey generating dynamic 256-bit passphrase for SQLCipher",
      "Single-activity 100% Jetpack Compose architecture with custom Material 3 typography and dark theme",
      "Instant IPC ↔ BNS (Bharatiya Nyaya Sanhita) bidirectional statute conversion and section lookup",
      "8 distinct WorkManager workers for court date alarms, limitation deadlines, and evidence backup",
      "8 standardized offline draft templates: Bail Petition, Vakalatnama, RTI Application, Section 125 CrPC",
      "Client billing tracker with fee receipts, court stamp duties, and case chronology export"
    ],
    links: {
      playStore: "https://play.google.com/store/apps/details?id=com.advokosh.app",
      github: "https://github.com/Vaidik04/AdvoKosh"
    },
    codeSnippet: {
      filename: "AdvoKoshSecurityVault.kt",
      language: "kotlin",
      code: `package com.advokosh.app.security

import android.content.Context
import androidx.security.crypto.MasterKeys
import net.sqlcipher.database.SupportFactory

object SecurityVault {
    fun createSupportFactory(context: Context): SupportFactory {
        val masterKeyAlias = MasterKeys.getOrCreate(MasterKeys.AES256_GCM_SPEC)
        val passPhraseBytes = KeyStoreManager.getOrCreateDatabasePassphrase(context, masterKeyAlias)
        return SupportFactory(passPhraseBytes)
    }
}`
    }
  },

  // =========================================================================
  // 4. PROJECTRA - PERSONAL DEVELOPER OPERATING SYSTEM
  // =========================================================================
  {
    id: "projectra",
    name: "Projectra",
    tagline: "Personal Developer Operating System & 4-Layer Context Memory Graph",
    timeline: "2026 - Present",
    category: "systems",
    badge: "Flagship Systems · v1.0",
    badgeType: "opensource",
    platform: "Next.js · FastAPI · PostgreSQL 16 (pgvector) · VS Code Extension",
    icon: "/assets/vaidiktech_symbol.svg",
    heroImage: "/assets/vaidiktech_symbol.svg",
    accentColor: "#38BDF8",
    problem:
      "When juggling multiple active codebases (mobile apps, backend services, research prototypes), engineering context scatters across GitHub PRs, local branches, tasks, and late-night architectural decisions. Returning to a project after a month wastes half a day reconstructing where work left off.",
    solution:
      "Engineered a Turborepo monorepo uniting a 5-zone Next.js App Router developer shell, a FastAPI modular monolith, Celery + Redis async workers, a VS Code desktop companion extension, and PostgreSQL 16 with pgvector and Row-Level Security. Deterministic Resume Project state reconstruction pairs with read-only GitHub App webhooks, an immutable 4-layer event journal, and citation-checked scoped AI.",
    techStack: [
      "Next.js App Router",
      "FastAPI & Pydantic v2",
      "PostgreSQL 16 + pgvector",
      "Celery + Redis Workers",
      "VS Code Extension (esbuild)",
      "React Flow Work Graph",
      "Turborepo + pnpm",
      "Row-Level Security (RLS)"
    ],
    keyMetrics: [
      { label: "Memory Architecture", value: "4-Layer Event Graph" },
      { label: "VS Code Companion", value: "10 Palette Actions" },
      { label: "Project Lifecycle", value: "7 Non-Linear Stages" },
      { label: "Tenant Isolation", value: "Postgres RLS + Context" }
    ],
    highlights: [
      "Resume Project reconstructs last verified state, recent GitHub activity, open tasks, and linked architectural decisions in seconds",
      "4-layer memory pipeline: immutable event journal -> deterministic snapshots -> pgvector + FTS hybrid search -> offline workspace outbox",
      "Read-only GitHub App connector with 1-hour installation token refresh, constant-time HMAC webhook verification, and X-GitHub-Delivery deduplication",
      "VS Code companion with SecretStorage pairing, Workspace Trust awareness, and zero telemetry collection of file contents or keystrokes",
      "Strict source-of-truth boundaries and citation-checked scoped AI where write actions require explicit user approval"
    ],
    links: {
      github: "https://github.com/Vaidik04/Projectra"
    },
    codeSnippet: {
      filename: "services/ai/retriever.py",
      language: "python",
      code: `# Deterministic snapshots never trigger LLM calls on routine commits.
# AI retrieval runs strictly on demand with pgvector + FTS hybrid search
# and citation verification against source-of-truth commits/PRs/sessions.
class HybridMemoryRetriever:
    async def resume_project(self, workspace_id: str, project_id: str) -> ResumeBundle:
        snapshot = await self.snapshot_store.latest(workspace_id, project_id)
        events = await self.journal.since_snapshot(workspace_id, project_id, snapshot.cursor)
        return ResumeBundle.reconstruct(snapshot=snapshot, delta_events=events)`
    }
  },

  // =========================================================================
  // 5. NODEMELD - OFFLINE P2P TASK EXECUTION & DOCUMENT OCR
  // =========================================================================
  {
    id: "nodemeld",
    name: "NodeMeld",
    tagline: "Offline Peer-to-Peer Task Execution & Document OCR Across Android Devices",
    timeline: "Dec 2025 - Nov 2026",
    category: "systems",
    badge: "Verified Release APK",
    badgeType: "production",
    platform: "Native Android · Kotlin 2.0 & Jetpack Compose (Material 3)",
    icon: "/assets/vaidiktech_symbol.svg",
    heroImage: "/assets/vaidiktech_symbol.svg",
    accentColor: "#3DDC84",
    problem:
      "When cellular towers or internet links are unavailable, nearby Android phones still sit idle with unused compute. Small field teams need to distribute batch document OCR and image processing locally without a cloud server.",
    solution:
      "Built an offline-first peer-to-peer coordinator/worker engine in Kotlin 2.0 and Jetpack Compose. Devices discover and pair over Google Nearby Connections (P2P_CLUSTER) or ECDH P-256 + AES-256-GCM encrypted NsdManager Wi-Fi sockets, execute bundled ML Kit Latin and Devanagari OCR, and track leased jobs through a retry-safe state machine with Kahn's topological DAG workflows, a discrete-event Digital Twin simulator, and thermal/battery throttling.",
    techStack: [
      "Kotlin 2.0",
      "Jetpack Compose (M3)",
      "Nearby Connections 19.3",
      "ECDH P-256 + AES-256-GCM",
      "NsdManager Sockets",
      "ML Kit OCR 16.0.1",
      "Room Database v3",
      "Kahn DAG Engine"
    ],
    keyMetrics: [
      { label: "Transport", value: "Nearby P2P / E2EE NSD" },
      { label: "Network Requirement", value: "0 (Offline-First)" },
      { label: "OCR Runtime", value: "Bundled Latin + Devanagari" },
      { label: "Integrity", value: "SHA-256 + Lease State Machine" }
    ],
    highlights: [
      "Adaptive P2P transport supporting Nearby Connections P2P_CLUSTER and ECDH P-256 + AES-256-GCM local Wi-Fi sockets via NsdManager",
      "Mutual pairing-code verification, lease timeouts, duplicate-result rejection, and SHA-256 payload verification",
      "Bundled ML Kit Latin and Devanagari text recognition plus local EXIF/bitmap normalization and regex redaction",
      "Visual DAG workflow composer validated with Kahn's topological sort, plus Digital Twin simulator, FedAvg lab, and LaTeX benchmark export",
      "Thermal and battery throttling via Android PowerManager and BatteryManager"
    ],
    links: {
      github: "https://github.com/Vaidik04/SwarmOS"
    }
  },

  // =========================================================================
  // 5. RESILTRACE - ANDROID RELIABILITY & FAULT-INJECTION FRAMEWORK
  // =========================================================================
  {
    id: "resiltrace",
    name: "ResilTrace",
    tagline: "Local-First Android Reliability Testing & Recovery Verification Framework",
    timeline: "2026",
    category: "tools",
    badge: "Open Source · Apache-2.0",
    badgeType: "opensource",
    platform: "Python 3.11+ CLI · ADB, Emulator Console & Kotlin Probe SDK",
    icon: "/assets/vaidiktech_symbol.svg",
    heroImage: "/assets/vaidiktech_symbol.svg",
    accentColor: "#22D3EE",
    problem:
      "Standard Android UI tests only verify happy paths on stable networks. In real offline-first, field-work, or payment apps, happy-path checks miss lost Room outbox rows after process kills, duplicate server writes on retry, and broken state recovery after Doze or permission revocations.",
    solution:
      "Built a declarative YAML-driven fault-injection and recovery verification runner (Python CLI + debug-only Kotlin ContentProvider Probe SDK). Coordinates OfflineLab, LifecycleLab, PowerLab, and PermissionLab faults around Maestro or ADB UIAutomator flows, protects device state via a LIFO CleanupStack with SIGINT rollback, evaluates invariants with a restricted AST parser, and outputs reproducible evidence bundles (redacted logcat, screenshots, JSON, and HTML reports).",
    techStack: [
      "Python 3.11+ (Typer & Pydantic V2)",
      "Android ADB & Emulator Console TCP",
      "Kotlin ContentProvider Probe SDK",
      "Maestro & ADB UIAutomator",
      "Python AST Assertion Evaluator",
      "LIFO CleanupStack & SIGINT Rollback",
      "FastAPI + SQLite Test Fixture",
      "Jinja2 HTML & JSON Reports",
      "PyYAML & JSON Schema"
    ],
    keyMetrics: [
      { label: "CLI Commands", value: "8 (doctor..cleanup)" },
      { label: "Fault Labs", value: "Offline · Lifecycle · Power · Perms" },
      { label: "Exit Verdicts", value: "PASS / FAIL / INCONCLUSIVE / UNSUPPORTED" },
      { label: "Starter Scenarios", value: "6 YAML Fault Suites" }
    ],
    highlights: [
      "Four Fault Labs: OfflineLab (airplane, latency, seeded unstable_wifi), LifecycleLab (recreate, am kill, force-stop), PowerLab (Doze, App Standby), and PermissionLab (runtime revoke/grant)",
      "Separates observed UI checks (adapter: ui) from verified Room/outbox state via debug-only ResilTraceProbeProvider over adb shell content call (enforces ApplicationInfo.FLAG_DEBUGGABLE)",
      "Four-state exit semantics: PASS (0), FAIL (1), INCONCLUSIVE (3), and UNSUPPORTED (4) so unreachable probes or unsupported device capabilities never silently pass",
      "Restricted ast.parse(..., mode='eval') assertion evaluator (no eval()), deterministic RNG seeds (--seed), and LIFO CleanupStack restoring baseline device state on failure or Ctrl+C",
      "Self-contained evidence bundles (report.html, result.json, frozen scenario.yaml, screenshots, logcat.txt) with ArtifactRedactor masking Bearer tokens, JWTs, and credentials",
      "Ships with Offline Notes sample app (Kotlin, Jetpack Compose, Room, WorkManager), FastAPI + SQLite test fixture, and 6 starter scenarios across offline, lifecycle, power, and permissions"
    ],
    links: {
      github: "https://github.com/Vaidik04/ResilTrace"
    },
    codeSnippet: {
      filename: "faults/base.py",
      language: "python",
      code: `class FaultController(ABC):
    """Lifecycle interface implemented by every ResilTrace fault module."""
    module_name: str

    @abstractmethod
    def check_support(self, caps: DeviceCapabilities, profile: str, params: dict[str, Any]) -> SupportCheck:
        """Check whether the connected target supports this fault profile."""

    @abstractmethod
    def prepare(self, ctx: ExecutionContext, profile: str, params: dict[str, Any]) -> dict[str, Any]:
        """Capture baseline device state prior to mutation."""

    @abstractmethod
    def apply(self, ctx: ExecutionContext, profile: str, params: dict[str, Any], baseline: dict[str, Any]) -> FaultHandle:
        """Inject the failure and return a handle used for cleanup."""

    @abstractmethod
    def restore(self, ctx: ExecutionContext, handle: FaultHandle) -> None:
        """Undo the injected failure using the captured baseline snapshot."""`
    }
  },

  // =========================================================================
  // 6. ARTHNIRNAY - OFFLINE BILINGUAL PERSONAL FINANCE DECISION ECOSYSTEM
  // =========================================================================
  {
    id: "arthnirnay",
    name: "ArthNirnay (अर्थनिर्णय)",
    tagline: "100% Offline-First, Bilingual Personal Finance Decision & Literacy Ecosystem for India",
    timeline: "2026",
    category: "commercial",
    badge: "14-Module Clean Architecture",
    badgeType: "production",
    platform: "Native Android · Kotlin & Jetpack Compose (Material 3)",
    icon: "/assets/vaidiktech_symbol.svg",
    heroImage: "/assets/vaidiktech_symbol.svg",
    accentColor: "#3DDC84",
    problem:
      "Most Indian personal finance apps monetize users through loan referrals, demat affiliate links, or opaque calculators while requiring constant internet and telemetry permissions.",
    solution:
      "Engineered a 14-module offline-first Clean Architecture Android ecosystem built strictly around zero conflict of interest and DPDP Act 2023 privacy. Runs deterministic BigDecimal (HALF_UP) financial simulations, bilingual English/Hindi encyclopedia search, statutory consumer redressal workflows, multi-decade Indian macro benchmarks (1968-2024), and on-device ML Kit OCR document parsing (DocLab 2.0).",
    techStack: [
      "Kotlin 2.0",
      "Jetpack Compose (M3)",
      "14-Module Clean Arch",
      "BigDecimal HALF_UP",
      "Room + DataStore",
      "ML Kit OCR",
      "Bilingual EN / HI",
      "DPDP Offline-First"
    ],
    keyMetrics: [
      { label: "Architecture", value: "14 Gradle Modules" },
      { label: "Numeric Precision", value: "BigDecimal HALF_UP" },
      { label: "Knowledge Base", value: "95+ Bilingual Entries" },
      { label: "Network / Ads", value: "0 (Zero Telemetry)" }
    ],
    highlights: [
      "Financial Decision Studio evaluating Loan Prepay vs SIP, Old vs New Tax Regime (115BAC), FD vs Arbitrage, 0% EMI traps, and SGB vs Physical Gold",
      "Virtual Rs. 5,00,000 Portfolio Playground with decision journal and concentration risk warnings (>40%)",
      "12 step-by-step statutory redressal workflows (1930 Cyber Fraud, RBI RB-IOS, SEBI SCORES 2.0, IEPF-5, CIBIL disputes)",
      "14 branching Money Stories, 16 Behavioral Bias drills, and historical Indian macro series (1968-2024) verified with SHA-256 manifests",
      "DocLab 2.0 on-device parsing for Key Fact Statements (KFS), salary payslips, and insurance IRR schedules"
    ],
    links: {
      github: "https://github.com/Vaidik04/ArthNirnay"
    }
  },

  // =========================================================================
  // 7. GRIDCARE - DISASTER HOSPITAL TRIAGE
  // =========================================================================
  {
    id: "gridcare",
    name: "GridCare",
    tagline: "Offline Disaster Hospital Patient Triage & Medication Ledger",
    timeline: "Nov 2025 - Dec 2025",
    category: "commercial",
    badge: "Release Candidate RC1",
    badgeType: "production",
    platform: "Native Android · 2.61 MB R8 Minified",
    icon: "/assets/vaidiktech_symbol.svg",
    heroImage: "/assets/vaidiktech_symbol.svg",
    accentColor: "#EF4444",
    problem:
      "When regional grid failure or natural disasters disrupt hospital networks, medical staff must triage hundreds of incoming trauma victims. Modern hospital information systems crash without internet, leading to untracked triage classifications, fatal drug allergy oversights, and uncoordinated surgeries.",
    solution:
      "Engineered an ultra-compact (2.61 MB minified via ProGuard/R8), 100% offline hospital triage and medication administration ledger. Built with Room Database v3, Kotlin Coroutines, and strict zero-network permissions. Features START triage protocols, automated drug interaction verification, and 25/25 verified green unit tests.",
    techStack: [
      "Kotlin",
      "Room Database v3",
      "START Protocol Engine",
      "ProGuard / R8 Optimization",
      "Zero Network Permissions",
      "JUnit 5 & MockK"
    ],
    keyMetrics: [
      { label: "APK Size", value: "2.61 MB (R8 Minified)" },
      { label: "Unit Tests", value: "25/25 Passed (100%)" },
      { label: "Network Perms", value: "0 (Air-Gapped)" },
      { label: "Triage Protocol", value: "START Standard" }
    ],
    highlights: [
      "Validated START (Simple Triage and Rapid Treatment) color categorization (Red, Yellow, Green, Black)",
      "Ultra-compact release build compiled with R8 full-mode optimization for resource-constrained handsets",
      "Local drug allergy and contraindication checking before logging emergency injections or narcotics",
      "Comprehensive test suite covering database migrations, concurrency conflicts, and triage state machines",
      "Instant offline patient wristband identifier generation with CameraX barcode scanning"
    ],
    links: {
      github: "https://github.com/Vaidik04/GridCare"
    }
  },

  // =========================================================================
  // 8. KAAMKRAM (कामक्रम) - TASK & WORKER MANAGEMENT
  // =========================================================================
  {
    id: "kaamkram",
    name: "KaamKram (कामक्रम)",
    tagline: "Field Worker Operations & Multi-Shift Dispatch Hub",
    timeline: "Oct 2025 - Jan 2026",
    category: "commercial",
    badge: "Open Source Production",
    badgeType: "opensource",
    platform: "Native Android · Kotlin & Room",
    icon: "/assets/vaidiktech_symbol.svg",
    heroImage: "/assets/vaidiktech_symbol.svg",
    accentColor: "#F59E0B",
    problem:
      "Contractors, facility managers, and workshop supervisors in India struggle to manage daily wage labor attendance, shift handovers, piece-rate productivity bonuses, and advance payouts using disorganized handwritten paper slips.",
    solution:
      "Developed a clean, high-efficiency worker management application built with Kotlin, Room Database, and MVVM architecture. Delivers multi-shift scheduling, automated daily overtime calculations, attendance biometric/photo verification, advance salary deductions, and bilingual exportable payroll summaries.",
    techStack: [
      "Kotlin",
      "Room Database",
      "MVVM Architecture",
      "Android Jetpack",
      "Coroutines",
      "Excel / PDF Export Engine"
    ],
    keyMetrics: [
      { label: "Shift Types", value: "Multi-Shift & Night" },
      { label: "Payroll Accuracy", value: "100% Integer Math" },
      { label: "Language Support", value: "Hindi & English" },
      { label: "Data Portability", value: "CSV & PDF Export" }
    ],
    highlights: [
      "Attendance tracking with daily half-day, full-day, overtime, and leave accounting",
      "Piece-rate wage and daily wage calculation engines with instant advance debit adjustments",
      "Bilingual interface designed specifically for small Indian enterprise owners and site supervisors",
      "One-click WhatsApp pay slip generation and monthly payroll PDF export"
    ],
    links: {
      github: "https://github.com/Vaidik04/KaamKram"
    }
  },

  // =========================================================================
  // 9. QROUTE (UNIFIED FLAGSHIP) - QUANTUM-INSPIRED TRANSIT OPTIMIZER
  // =========================================================================
  {
    id: "qroute",
    name: "QRoute",
    tagline: "Quantum-Inspired Urban Routing & Multi-Modal Transit Optimization",
    timeline: "Nov 2025 - Dec 2025",
    category: "systems",
    badge: "Core Transit Engine",
    badgeType: "research",
    platform: "Python · Simulated Annealing, Kalman Filtering & GTFS",
    icon: "/assets/vaidiktech_symbol.svg",
    heroImage: "/assets/vaidiktech_symbol.svg",
    accentColor: "#38BDF8",
    problem:
      "Public transport in high-density metropolitan areas suffers from GPS telemetry noise in urban canyons, unsynchronized inter-modal transfers (bus to metro to walking), and severe bottleneck congestion that standard Dijkstra/A* shortest-path algorithms fail to balance dynamically.",
    solution:
      "Engineered QRoute (formerly Q-Transit Nexus & QRoute-Final), an integrated urban transit optimization framework. Unifies GTFS timetable parsing, real-time vehicle Kalman filtering for dead-reckoning during GPS dropouts, and a quantum-inspired simulated annealing cooling heuristic to calculate multi-modal commuter journeys with 31% less transfer wait latency.",
    techStack: [
      "Python 3.10+",
      "Quantum-Inspired Simulated Annealing",
      "Extended Kalman Filtering",
      "GTFS Specification",
      "NetworkX & Graph Theory",
      "GeoPandas & Spatial Stream Processing",
      "WebSockets"
    ],
    keyMetrics: [
      { label: "Algorithm", value: "Quantum-Inspired Annealing" },
      { label: "Wait Time Cut", value: "31% Lower Transfer Delay" },
      { label: "Filter Precision", value: "94.2% Accurate ETAs" },
      { label: "Network Capacity", value: "10,000+ Node Transit Graph" }
    ],
    highlights: [
      "Quantum-inspired simulated annealing heuristic exploring combinatorially vast multi-modal transit graphs without getting trapped in local congestion minima",
      "Extended Kalman filter pipeline smoothing noisy vehicle GPS feeds and predicting dead-reckoning positions in urban tunnels",
      "Multi-criteria Pareto optimization weighting travel time, monetary fare, transfer friction, and walking fatigue",
      "High-throughput WebSocket telemetry stream broadcasting millisecond-level schedule adjustments to client apps",
      "Unified open architecture replacing fragmented transit scripts into a production-grade routing microservice"
    ],
    links: {
      github: "https://github.com/Vaidik04/QRoute-Final"
    },
    codeSnippet: {
      filename: "QuantumAnnealingRouter.py",
      language: "python",
      code: `import math, random

class QuantumAnnealingRouter:
    def __init__(self, transit_graph, initial_temp=100.0, cooling_rate=0.97):
        self.graph = transit_graph
        self.temp = initial_temp
        self.cooling = cooling_rate

    def evaluate_energy(self, path):
        total_time, transfer_penalty, cost = 0, 0, 0
        for u, v in zip(path[:-1], path[1:]):
            edge = self.graph[u][v]
            total_time += edge['duration'] + edge.get('congestion_delay', 0)
            if edge.get('is_transfer', False):
                transfer_penalty += 8.0 # 8 min psychological transfer friction
        return total_time + transfer_penalty

    def find_optimal_route(self, origin, destination, max_iter=1500):
        current_path = self.graph.get_initial_heuristic(origin, destination)
        current_energy = self.evaluate_energy(current_path)
        best_path, best_energy = current_path, current_energy
        
        for _ in range(max_iter):
            neighbor = self.graph.perturb_path(current_path)
            neighbor_energy = self.evaluate_energy(neighbor)
            delta = neighbor_energy - current_energy
            
            # Simulated annealing acceptance probability with quantum tunneling heuristic
            if delta < 0 or random.random() < math.exp(-delta / max(self.temp, 1e-4)):
                current_path, current_energy = neighbor, neighbor_energy
                if current_energy < best_energy:
                    best_path, best_energy = current_path, current_energy
            self.temp *= self.cooling
            
        return best_path, best_energy`
    }
  },

  // =========================================================================
  // 10. VAIDIKTECH PLATFORM (GITHUB REPO: VAIDIKTECH)
  // =========================================================================
  {
    id: "vaidiktech",
    name: "VaidikTech.app",
    tagline: "Official Product Discovery, Help Centre & Support Web Platform",
    timeline: "Jul 2025 - Present",
    category: "commercial",
    badge: "Live Website",
    badgeType: "production",
    platform: "Next.js 16 (App Router) · React 19 · TypeScript 5 · Cloudflare Pages",
    icon: "/assets/vaidiktech_symbol.svg",
    heroImage: "/assets/vaidiktech_symbol.svg",
    accentColor: "#3DDC84",
    problem:
      "Offline-first Android apps for pawnbrokers, jewellers, and advocates still need a fast, searchable web home for pre-install verification, side-by-side comparison, step-by-step guides, and transparent privacy disclosures.",
    solution:
      "Built and deployed vaidiktech.app as a static-exported Next.js 16 + TypeScript platform on Cloudflare Pages. Features a single typed product registry powering dynamic app landing pages, an interactive Product Finder, comparison matrix (/compare), device-framed screenshot lightbox, instant client-side Help Centre search (/help), video/written tutorials, and Zod-validated support workflows.",
    techStack: [
      "Next.js 16 (App Router)",
      "React 19.3",
      "TypeScript 5",
      "Tailwind CSS v4",
      "Cloudflare Pages",
      "Zod 4",
      "Supabase & Resend"
    ],
    keyMetrics: [
      { label: "Live Domain", value: "vaidiktech.app" },
      { label: "Deployment", value: "Static Export on Cloudflare" },
      { label: "Products Covered", value: "Girvi, JewelBill, AdvoKosh" },
      { label: "Status", value: "Live in Production" }
    ],
    highlights: [
      "Client-side interactive Product Finder and side-by-side comparison matrix (/compare) across all 3 Android apps",
      "Device-framed screenshot viewer with lightbox, Schema.org JSON-LD structured data, and static sitemap/robots",
      "Instant client-side Help Centre search (/help) with verified step-by-step guides and privacy disclosures",
      "Zero-backend static out/ build with Zod-validated technical support and Resend email channels"
    ],
    links: {
      github: "https://github.com/Vaidik04/VaidikTech",
      demo: "https://vaidiktech.app"
    }
  },

  // =========================================================================
  // 11. VAIDIKRATNAM (VEDIC GEMOLOGY & LUXURY FINE JEWELRY)
  // =========================================================================
  {
    id: "vaidikratnam",
    name: "VaidikRatnam.com",
    tagline: "Natural Gemstones, BIS Gold Jewellery & Vedic Consultation Platform (Built for Father's Shop)",
    timeline: "Oct 2026 - Present",
    category: "commercial",
    badge: "Live Website · Family Business",
    badgeType: "production",
    platform: "Next.js 16 (App Router) · React 19.3 · LibSQL / Supabase · astronomy-engine",
    icon: "/assets/vaidiktech_symbol.svg",
    heroImage: "/assets/vaidiktech_symbol.svg",
    accentColor: "#F59E0B",
    problem:
      "My father's family-owned Indian jewellery and gemstone shop needed an authentic digital flagship for BIS-hallmarked gold jewellery, unheated natural Ratna gemstones, and transparent custom goldsmithing without fake ecommerce checkout promises or unverified astrological claims.",
    solution:
      "Engineered vaidikratnam.com end-to-end in Next.js 16 (Turbopack, Server Actions), React 19.3, TypeScript 5.9, and dual LibSQL/Supabase persistence with Row-Level Security. Pairs astronomy-engine + timezone-verified Vedic Kundali guidance with a structured quote, showroom appointment, and custom design brief workflow backed by non-guessable reference tokens (VR-CD-XXXX, VR-APT-XXXX) and a 5-role PBKDF2/HMAC admin studio.",
    techStack: [
      "Next.js 16 (App Router)",
      "React 19.3",
      "TypeScript 5.9",
      "Tailwind CSS v4",
      "LibSQL / Supabase RLS",
      "astronomy-engine",
      "Three.js / R3F",
      "Zod 4.6 & Vitest 5"
    ],
    keyMetrics: [
      { label: "Live Domain", value: "vaidikratnam.com" },
      { label: "Client", value: "Father's Jewellery Shop" },
      { label: "Auth & RBAC", value: "HMAC-SHA256 · 5 Roles" },
      { label: "Persistence", value: "LibSQL + Supabase RLS" }
    ],
    highlights: [
      "Built for my father's family jewellery & Ratna business with transparent net-weight verification and in-person showroom appointments",
      "Astronomy-engine + tz-lookup Vedic gemstone consultation with strict privacy isolation for user birth coordinates",
      "Non-guessable reference token workflows (VR-CD-XXXX, VR-ENQ-XXXX, VR-APT-XXXX, VR-Q-XXXX) with zero fake checkout buttons",
      "5-role PBKDF2 (100k iterations) + HMAC-SHA256 admin panel with magic-byte validated media ingestion and Vitest/Playwright checks"
    ],
    links: {
      github: "https://github.com/Vaidik04",
      demo: "https://vaidikratnam.com"
    }
  },

  // =========================================================================
  // 12. AI DISASTER RESPONSE & SOS MESH (D:\Python\Projects\Hackathon)
  // =========================================================================
  {
    id: "ai-disaster-sos",
    name: "AI Disaster Response & SOS Mesh",
    tagline: "Emergency P2P Mesh Network with On-Device NLP & YOLOv8",
    timeline: "Nov 2025",
    category: "ai",
    badge: "Hackathon Finalist",
    badgeType: "research",
    platform: "Python, Flask, Flutter & YOLOv8",
    icon: "/assets/vaidiktech_symbol.svg",
    heroImage: "/assets/vaidiktech_symbol.svg",
    accentColor: "#F43F5E",
    problem:
      "During catastrophic natural disasters, cellular infrastructure collapses, leaving victims trapped without communication channels while rescue teams possess no visibility into casualty clusters.",
    solution:
      "Designed an ad-hoc emergency communication system routing distress packets across multi-hop peer-to-peer Wi-Fi Direct and BLE connections, paired with on-device NLP urgency classification and YOLOv8 human detection in disaster imagery.",
    techStack: [
      "Python + Flask",
      "YOLOv8 Computer Vision",
      "NLP Sentiment & Distress Scoring",
      "BLE & Wi-Fi Direct Nearby Mesh",
      "WebSockets + Leaflet GPS Heatmaps"
    ],
    keyMetrics: [
      { label: "Vision Model", value: "YOLOv8 Human Detection" },
      { label: "NLP Triage", value: "Distress Keyword Classifier" },
      { label: "Infrastructure", value: "Zero Cellular Needed" },
      { label: "Dashboard", value: "Real-time GPS Heatmap" }
    ],
    highlights: [
      "Multi-hop store-and-forward mesh propagation carrying SOS beacons across disconnected survivor handsets",
      "NLP distress classifier detecting high-priority cries for help ('help', 'bacchao', 'fire', 'trapped')",
      "Embedded YOLOv8 vision pipeline detecting trapped humans in uploaded phone camera photos",
      "Live GPS heatmap coordination dashboard for first responders and rescue command centers"
    ],
    links: {
      github: "https://github.com/Vaidik04"
    }
  },

  // =========================================================================
  // 13. Q-OPTIMIZATION SUITE (QUANTUM ALGORITHMS & QAOA RESEARCH)
  // =========================================================================
  {
    id: "q-optimization-suite",
    name: "Quantum Combinatorial Optimization Suite",
    tagline: "QAOA, QUBO Hamiltonian Mapping & Adaptive D-QPSO Transit Solver",
    timeline: "Nov 2025 - Dec 2025",
    category: "systems",
    badge: "Quantum Research",
    badgeType: "research",
    platform: "Python 3.12+ · Qiskit / QAOA · QUBO · CVRPLIB Benchmarks · Pytest",
    icon: "/assets/vaidiktech_symbol.svg",
    heroImage: "/assets/vaidiktech_symbol.svg",
    accentColor: "#7C5CFF",
    problem:
      "Capacitated Vehicle Routing (CVRP) is NP-hard. Classical exact solvers scale exponentially with fleet size, failing to optimize dynamic urban transit fleets and delivery grids within operational real-time deadlines.",
    solution:
      "Architected a comprehensive quantum and quantum-inspired optimization research repository. Formulates vehicle routing into Quadratic Unconstrained Binary Optimization (QUBO) Ising Hamiltonians solved via Quantum Approximate Optimization Algorithm (QAOA) statevectors on simulated quantum backends. Complements quantum routines with an ultra-fast Adaptive Quantum-Behaved Particle Swarm Optimization (Adaptive D-QPSO) engine benchmarking against standard CVRPLIB instances (E-n22-k4) and Bhopal municipal transit grids.",
    techStack: [
      "Python 3.12+",
      "QAOA (Quantum Approximate Optimization)",
      "QUBO Hamiltonian Mapping",
      "Adaptive D-QPSO Engine",
      "CVRPLIB Standard Benchmarks",
      "GeoJSON Spatial Routes",
      "Pytest Test Suite"
    ],
    keyMetrics: [
      { label: "Optimization Model", value: "QUBO & QAOA Statevector" },
      { label: "Benchmark Instance", value: "CVRPLIB E-n22-k4 Verified" },
      { label: "Synthetic Generator", value: "Bhopal Urban Route Spatial Grid" },
      { label: "Test Rigor", value: "100% Pytest Unit & Integration" }
    ],
    highlights: [
      "Mathematical QUBO translation transforming vehicle capacity constraints into penalty Hamiltonians",
      "Adaptive D-QPSO algorithm dynamically modulating contraction-expansion coefficients for rapid convergence",
      "Automated ablation study experiments plotting convergence curves against classical genetic baselines",
      "Complete modular architecture with decoupled problem definition, encoding, fitness, and repair layers"
    ],
    links: {
      github: "https://github.com/Vaidik04"
    }
  },

  // =========================================================================
  // 14. ESP32 IOT CAM & MESH (EMBEDDED HARDWARE SURVEILLANCE & RELAY)
  // =========================================================================
  {
    id: "esp32-iot-cam-mesh",
    name: "ESP32-CAM IoT Surveillance & Relay Mesh",
    tagline: "Zero-Cloud Microcontroller MJPEG Video Streamer & Appliance Relay Hub",
    timeline: "Jan 2026 - Feb 2026",
    category: "systems",
    badge: "Hardware & IoT",
    badgeType: "opensource",
    platform: "Embedded C++ · ESP32 / Arduino · Wi-Fi HTTP Stream · Relay Hardware",
    icon: "/assets/vaidiktech_symbol.svg",
    heroImage: "/assets/vaidiktech_symbol.svg",
    accentColor: "#F43F5E",
    problem:
      "Consumer smart home cameras and IoT switches depend on closed cloud ecosystems that leak private video streams, charge monthly fees, and become unusable during WAN internet disruptions.",
    solution:
      "Programmed embedded C++ firmware for the ESP32 and ESP32-CAM microcontrollers using the Arduino framework. Directs the OV2640 camera sensor to stream raw MJPEG video over local Wi-Fi via an embedded HTTP server running on the chip's internal flash and PSRAM. Pairs with a multi-relay switching circuit controllable through local HTTP endpoints and classic Bluetooth serial commands, guaranteeing 100% private LAN surveillance and appliance automation.",
    techStack: [
      "Embedded C++",
      "ESP32 & ESP32-CAM",
      "Arduino Framework",
      "OV2640 Camera Sensor",
      "Local HTTP MJPEG Streamer",
      "Bluetooth Serial (SPP)",
      "4-Channel Relay Hardware"
    ],
    keyMetrics: [
      { label: "Video Latency", value: "<40ms Local LAN Stream" },
      { label: "Resolution", value: "SVGA / VGA Stream @ 25 FPS" },
      { label: "Cloud Dependency", value: "0% (Air-Gapped Private LAN)" },
      { label: "Hardware Control", value: "4-Channel 230V AC Relays" }
    ],
    highlights: [
      "Embedded HTTP server on ESP32 streaming live video without requiring an external proxy or server",
      "Configurable camera sensor registers (brightness, contrast, resolution, frame rate) via URL queries",
      "Direct hardware GPIO pin control switching high-voltage relays for domestic appliance automation",
      "Dual-mode communication supporting both Wi-Fi web dashboards and offline Bluetooth terminal commands"
    ],
    links: {
      github: "https://github.com/Vaidik04"
    }
  },

  // =========================================================================
  // 15. SKYCANVAS - AI AIR PAINTER (D:\Python\SkyCanvas)
  // =========================================================================
  {
    id: "skycanvas",
    name: "SkyCanvas – AI Air Painter",
    tagline: "Contactless Computer Vision Canvas via 21-Landmark Hand Tracking",
    timeline: "Feb 2026",
    category: "ai",
    badge: "Computer Vision 60 FPS",
    badgeType: "research",
    platform: "Python & Android · MediaPipe Hands & OpenCV",
    icon: "/assets/vaidiktech_symbol.svg",
    heroImage: "/assets/vaidiktech_symbol.svg",
    accentColor: "#06B6D4",
    problem:
      "Traditional digital drawing requires expensive stylus hardware or physical touchscreens, limiting creative interaction and accessibility in collaborative spaces and touchless interactive exhibits.",
    solution:
      "Built a real-time computer vision drawing interface that tracks 21 3D hand landmarks via standard webcam using Google MediaPipe and OpenCV. Enables drawing in mid-air with sub-pixel index finger precision, dual-finger color/tool selection, and exponential moving average stroke smoothing.",
    techStack: [
      "Python",
      "OpenCV",
      "Google MediaPipe",
      "NumPy",
      "Kinematic Smoothing Filters",
      "CameraX Integration"
    ],
    keyMetrics: [
      { label: "Tracking FPS", value: "60 FPS Real-time" },
      { label: "Hardware Needed", value: "Standard 720p Webcam" },
      { label: "Latency", value: "<16ms Gesture Response" },
      { label: "Hand Landmarks", value: "21 Keypoints Tracked" }
    ],
    highlights: [
      "21-point 3D hand landmark estimation tracking index finger tip trajectory with sub-pixel precision",
      "Gesture state machine: Two fingers up for tool/color selection, single index finger for drawing",
      "Exponential moving average filter eliminating hand tremor and producing silky canvas strokes",
      "Color palette selector, dynamic brush stroke sizing, and instant PNG export functionality"
    ],
    links: {
      github: "https://github.com/Vaidik04"
    }
  },

  // =========================================================================
  // 16. AI SUDOKU VISION (COMPUTER VISION & DEEP LEARNING)
  // =========================================================================
  {
    id: "ai-sudoku-vision",
    name: "AI Sudoku Vision & AR Solver",
    tagline: "Real-Time OpenCV Perspective Warp, CNN Digit Recognition & AR Overlay",
    timeline: "Jan 2023",
    category: "ai",
    badge: "Computer Vision & DL",
    badgeType: "research",
    platform: "Python 3.12+ · OpenCV 4.10 · PyTorch / CNN",
    icon: "/assets/vaidiktech_symbol.svg",
    heroImage: "/assets/vaidiktech_symbol.svg",
    accentColor: "#22D3EE",
    problem:
      "Solving printed newspaper or magazine Sudoku puzzles traditionally requires manual, error-prone data entry into solver apps. Existing image scanners fail under skewed camera angles, wrinkled paper surfaces, fluctuating ambient illumination, and varied font weights.",
    solution:
      "Engineered an end-to-end computer vision and deep learning system. Applies adaptive Gaussian thresholding, morphological dilation, and contour polygon approximation to identify the 4 outer corners of the puzzle grid in live webcam/camera streams. Computes a perspective transform homography matrix to unwarp the board into a normalized 450x450 coordinate space. A lightweight Convolutional Neural Network (CNN) + KNN classifier recognizes digits with 98.4% accuracy across 81 segmented cells. An optimized recursive backtracking solver resolves the puzzle in <15ms, and the solved numbers are inverse-warped and superimposed back into the original skewed camera frame in real time.",
    techStack: [
      "Python 3.12+",
      "OpenCV 4.10.0",
      "PyTorch 2.4+ / CNN",
      "Perspective Homography",
      "Constraint Backtracking",
      "NumPy & SciPy",
      "AR Projection"
    ],
    keyMetrics: [
      { label: "Warp Extraction", value: "<8ms Real-Time" },
      { label: "CNN Digit Accuracy", value: "98.4% On-Device" },
      { label: "Backtracking Solve", value: "<15ms Worst Case" },
      { label: "Augmented Reality", value: "Live Inverse Homography" }
    ],
    highlights: [
      "Sub-8ms 4-corner perspective unwarping utilizing OpenCV contour hierarchy and polygon approximation",
      "Custom-trained Convolutional Neural Network with data augmentation for robust digit classification",
      "Constraint-propagation recursive backtracking algorithm capable of solving 17-clue minimal grids",
      "Real-time Augmented Reality overlay projecting solved digits directly into skewed video frames",
      "Built-in fallback KNN feature extractor ensuring resilience across low-resource runtime environments"
    ],
    links: {
      github: "https://github.com/Vaidik04"
    },
    codeSnippet: {
      filename: "sudoku_vision_pipeline.py",
      language: "python",
      code: `import cv2
import numpy as np

def extract_and_solve_grid(frame, cnn_model, solver_engine):
    gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
    blur = cv2.GaussianBlur(gray, (5, 5), 0)
    thresh = cv2.adaptiveThreshold(blur, 255, cv2.ADAPTIVE_THRESH_GAUSSIAN_C,
                                  cv2.THRESH_BINARY_INV, 11, 2)
    contours, _ = cv2.findContours(thresh, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    largest = max(contours, key=cv2.contourArea, default=None)
    if largest is None or cv2.contourArea(largest) < 50000:
        return frame
    
    peri = cv2.arcLength(largest, True)
    approx = cv2.approxPolyDP(largest, 0.02 * peri, True)
    if len(approx) == 4:
        pts1 = np.float32([p[0] for p in approx])
        pts2 = np.float32([[0, 0], [450, 0], [450, 450], [0, 450]])
        matrix = cv2.getPerspectiveTransform(pts1, pts2)
        inv_matrix = cv2.getPerspectiveTransform(pts2, pts1)
        warped = cv2.warpPerspective(gray, matrix, (450, 450))
        
        # 81-cell digit recognition & backtracking solve
        board = extract_cells_and_classify(warped, cnn_model)
        if solver_engine.solve(board):
            solved_canvas = render_solved_digits(board)
            ar_overlay = cv2.warpPerspective(solved_canvas, inv_matrix, (frame.shape[1], frame.shape[0]))
            return cv2.addWeighted(frame, 1.0, ar_overlay, 0.85, 0)
    return frame`
    }
  },

  // =========================================================================
  // 17. HINDU PANCHANG ENGINE (ASTRONOMICAL EPHEMERIS ENGINE)
  // =========================================================================
  {
    id: "hindu-panchang-engine",
    name: "Vedic Panchang Ephemeris Engine",
    tagline: "Astronomical Topocentric Planetary Tracker & Precise Vedic Calendar Math",
    timeline: "Apr 2025",
    category: "systems",
    badge: "Astronomical Math",
    badgeType: "research",
    platform: "Python 3.12+ · PyEphem · Spherical Trigonometry · Tkinter",
    icon: "/assets/vaidiktech_symbol.svg",
    heroImage: "/assets/vaidiktech_symbol.svg",
    accentColor: "#F59E0B",
    problem:
      "Calculating authentic Hindu Panchang (Tithi, Nakshatra, Yoga, Karana, Rahu Kalam, Yamaganda) cannot be performed using Gregorian date math. It requires real-time spherical trigonometry tracking the exact topocentric angular separation between the Moon and Sun.",
    solution:
      "Engineered an astronomical computation engine in Python utilizing the PyEphem library. Takes geographic latitude, longitude, and elevation of Indian cities to compute exact solar/lunar ecliptic coordinates, resolving the 12-degree moon-sun elongation angles that define Tithi transitions. Calculates precise local sunrise, solar noon, and sunset, generating accurate Rahu Kalam and Choghadiya time intervals with an interactive GUI.",
    techStack: [
      "Python 3.12+",
      "PyEphem Astronomical Library",
      "Spherical Trigonometry",
      "Pytz Timezone Engine",
      "Tkinter Desktop UI",
      "Ephemeris Data Modeling"
    ],
    keyMetrics: [
      { label: "Coordinate Accuracy", value: "Topocentric Arcsecond Precision" },
      { label: "Tithi Calculation", value: "12° Elongation Angular Solver" },
      { label: "City Database", value: "All Major Indian Coordinates" },
      { label: "Solar Timing", value: "Elevation & Refraction Compensated" }
    ],
    highlights: [
      "Mathematical tracking of Sun and Moon ecliptic longitudes to calculate exact Tithi start and end epochs",
      "Atmospheric refraction compensation for exact mathematical sunrise and sunset timings",
      "Automatic calculation of the 27 Nakshatras (13°20' lunar spans) and 27 astrological Yogas",
      "Modular Python library easily integrable into backend microservices and mobile applications"
    ],
    links: {
      github: "https://github.com/Vaidik04"
    }
  },

  // =========================================================================
  // 18. MIXAMO 3D PIPELINE (AUTOMATED GRAPHICS & RENDERING)
  // =========================================================================
  {
    id: "mixamo-3d-pipeline",
    name: "Mixamo 3D Render Pipeline",
    tagline: "Headless Blender bpy Automation, Skeletal Retargeting & MoviePy Compositor",
    timeline: "Aug 2025",
    category: "tools",
    badge: "Graphics Engineering",
    badgeType: "opensource",
    platform: "Python 3.12+ · Blender bpy 4.2+ · MoviePy 2.0+ · FFmpeg",
    icon: "/assets/vaidiktech_symbol.svg",
    heroImage: "/assets/vaidiktech_symbol.svg",
    accentColor: "#F59E0B",
    problem:
      "Producing batches of stylized 3D dance and character animation videos manually inside GUI 3D packages is exceptionally labor-intensive—requiring repetitive armature binding, manual camera alignment, manual render queue management, and separate video editing suite compositing.",
    solution:
      "Architected a programmatic 3D animation and rendering pipeline using Python and Blender's headless C-Python interface (`bpy`). Ingests 3D character meshes, automatically transfers skeletal bone hierarchies from Mixamo motion capture rigs, executes headless GPU EEVEE/Cycles rendering with scripted cinematic camera orbits, and orchestrates MoviePy and FFmpeg to composite synchronized, tempo-matched audio tracks into ready-to-publish MP4 video files.",
    techStack: [
      "Python 3.12+",
      "Blender bpy 4.2+",
      "Mixamo Mocap Armatures",
      "MoviePy 2.0+",
      "FFmpeg Headless Muxing",
      "GPU EEVEE / Cycles Batching"
    ],
    keyMetrics: [
      { label: "Workflow Automation", value: "100% Headless CLI" },
      { label: "Pipeline Speedup", value: "10x vs Manual Studio" },
      { label: "Audio Sync Accuracy", value: "Frame-Perfect BPM Matching" },
      { label: "Output Format", value: "4K / 60 FPS Render Batch" }
    ],
    highlights: [
      "Automated skeletal bone binding and weight normalization across varied character mesh topologies",
      "Scripted camera tracking algorithms calculating optimal field of view and focal distance automatically",
      "Headless background GPU execution without GUI overhead, enabling continuous batch rendering",
      "Automated multi-track audio-video multiplexing with beat-synchronized camera cuts via MoviePy and FFmpeg"
    ],
    links: {
      github: "https://github.com/Vaidik04"
    }
  },

  // =========================================================================
  // 19. SOLAR ANALYTICS (GITHUB REPO: SOLAR)
  // =========================================================================
  {
    id: "solar-analytics",
    name: "Solar Analytics",
    tagline: "Photovoltaic Yield Modeling & Telemetry Engine",
    timeline: "Nov 2025",
    category: "tools",
    badge: "Public Python Repo",
    badgeType: "opensource",
    platform: "Python · NumPy & Pandas",
    icon: "/assets/vaidiktech_symbol.svg",
    heroImage: "/assets/vaidiktech_symbol.svg",
    accentColor: "#FBBF24",
    problem:
      "Solar array operators lack lightweight, accessible tools to simulate energy output based on solar irradiance variations, ambient panel temperatures, inverter conversion loss curves, and cloud shading events.",
    solution:
      "Created an analytical solar yield forecasting tool written in Python. Processes atmospheric irradiance time-series, models panel temperature degradation coefficients, simulates MPPT tracking efficiency, and provides clean visualization charts of daily energy production.",
    techStack: [
      "Python",
      "NumPy",
      "Pandas",
      "Matplotlib",
      "Photovoltaic Modeling",
      "Time-Series Analysis"
    ],
    keyMetrics: [
      { label: "Analysis Engine", value: "Vectorized NumPy" },
      { label: "Simulated Losses", value: "Thermal + Inverter" },
      { label: "Resolution", value: "Hourly Time-Series" },
      { label: "Repository", value: "GitHub Public" }
    ],
    highlights: [
      "Vectorized calculation of global tilted irradiance (GTI) across custom panel tilt and azimuth angles",
      "Temperature loss coefficient modeling based on ambient weather logs and wind cooling effects",
      "Inverter efficiency curves computing actual AC power output from theoretical DC generation",
      "Automated summary metrics: Capacity Utilization Factor (CUF) and Performance Ratio (PR)"
    ],
    links: {
      github: "https://github.com/Vaidik04/Solar"
    }
  },

  // =========================================================================
  // 20. RUBIK'S CUBE VISION (ALGORITHMIC OPTIMIZATION & 3D)
  // =========================================================================
  {
    id: "rubiks-cube-vision",
    name: "Rubik's Cube Vision & Optimal Solver",
    tagline: "HSV Computer Vision Scanner, Kociemba Algorithm & Interactive 3D Playback",
    timeline: "Jun 2022 - Jan 2023",
    category: "systems",
    badge: "Algorithmic Solver",
    badgeType: "research",
    platform: "Python 3.12+ · OpenCV 4.10 · Kociemba Algorithm · Pygame / OpenGL",
    icon: "/assets/vaidiktech_symbol.svg",
    heroImage: "/assets/vaidiktech_symbol.svg",
    accentColor: "#3DDC84",
    problem:
      "Learning to solve a Rubik's Cube or diagnosing tangled permutations requires memorizing dozens of complex CFOP algorithms. Digital solvers either demand tedious manual color button clicking or compute suboptimal 100+ move solutions.",
    solution:
      "Engineered an automated 6-face computer vision scanning system with OpenCV. Utilizes adaptive HSV color segmentation to isolate 54 individual facelets directly from camera frames, robust against room lighting shifts. Feeds the cube state into Kociemba's Two-Phase Algorithm to calculate God's Algorithm optimal solutions in under 20 moves in <35ms. Presents solutions through an interactive 60 FPS 3D OpenGL cube simulation that users can scrub, pause, and rotate.",
    techStack: [
      "Python 3.12+",
      "OpenCV 4.10.0",
      "Kociemba Two-Phase Algorithm",
      "OpenGL / Pygame 3D",
      "HSV Color Segmentation",
      "Discrete Group Theory"
    ],
    keyMetrics: [
      { label: "Solution Move Count", value: "<20 Moves (Optimal)" },
      { label: "Solve Computation", value: "<35ms Group Search" },
      { label: "Color Segmentation", value: "Adaptive Lighting Invariance" },
      { label: "3D Visualizer", value: "60 FPS Interactive OpenGL" }
    ],
    highlights: [
      "Automated facelet detection using dynamic HSV color clustering with Euclidean distance re-projection",
      "Kociemba Two-Phase Algorithm reducing search space from 4.3x10^19 states into coset subgroups",
      "Interactive 3D OpenGL viewport displaying step-by-step turn notations (U, R, F, D, L, B)",
      "Zero-dependency local execution running efficiently on standard laptops without external server calls"
    ],
    links: {
      github: "https://github.com/Vaidik04"
    }
  },

  // =========================================================================
  // 21. AGRILINK - COMMODITY MARKETPLACE
  // =========================================================================
  {
    id: "agrilink",
    name: "AgriLink",
    tagline: "Decentralized Agricultural Commodity Marketplace & Fair Price Discovery",
    timeline: "Nov 2025",
    category: "systems",
    badge: "Architecture Spec",
    badgeType: "research",
    platform: "Android & Microservices",
    icon: "/assets/vaidiktech_symbol.svg",
    heroImage: "/assets/vaidiktech_symbol.svg",
    accentColor: "#10B981",
    problem:
      "Smallholder farmers in rural regions are forced to sell produce through multi-tiered intermediaries who withhold mandi price transparency, resulting in up to 40% loss of farmer profit margins.",
    solution:
      "Architected a direct farmer-to-buyer marketplace prototype supporting SMS fallback for feature phones, mandi APMC price aggregation, and localized Hindi/Marathi voice-guided crop listings.",
    techStack: [
      "Kotlin",
      "Android Jetpack",
      "APMC Mandi APIs",
      "SMS Gateway Fallback",
      "Localized Voice Search"
    ],
    keyMetrics: [
      { label: "Intermediary Margin Cut", value: "~35% Saved" },
      { label: "Fallback", value: "Two-way SMS Channel" },
      { label: "Languages", value: "Hindi, Marathi, English" },
      { label: "Mandi Coverage", value: "All Major APMC Hubs" }
    ],
    highlights: [
      "Aggregates daily government APMC market rates across district mandis for price transparency",
      "Voice-guided crop listing enabling low-literacy farmers to register harvest batches easily",
      "Direct buyer bidding with escrow milestone confirmations preventing default payments",
      "Offline sync architecture saving draft listings during intermittent rural cellular reception"
    ],
    links: {
      github: "https://github.com/Vaidik04"
    }
  },

  // =========================================================================
  // 22. ALIGNN CAREERS (AI TALENT RADAR & ELIGIBILITY MATCHING)
  // =========================================================================
  {
    id: "alignn-careers",
    name: "Alignn Career Intelligence",
    tagline: "AI Resume Qualification Radar & Semantic Opportunity Matching Engine",
    timeline: "Nov 2025",
    category: "ai",
    badge: "AI Systems",
    badgeType: "production",
    platform: "Python 3.12+ · FastAPI 0.115+ · Next.js 14.2+ · PostgreSQL 16+ & SQLAlchemy",
    icon: "/assets/vaidiktech_symbol.svg",
    heroImage: "/assets/vaidiktech_symbol.svg",
    accentColor: "#3DDC84",
    problem:
      "Engineering graduates and job applicants face extreme noise on standard job portals, submitting hundreds of applications blindly without understanding objective eligibility criteria or skill alignment.",
    solution:
      "Created a full-stack career intelligence system powered by a high-throughput Python FastAPI backend and a Next.js 14 frontend. Implements mathematical qualification scoring across educational criteria, tech stack proficiency vectors, and requirement weights. Features an automated career radar seed crawler, dynamic profile-to-job matching, and real-time eligibility status alerts.",
    techStack: [
      "Python 3.12+",
      "FastAPI 0.115+",
      "Next.js 14.2+",
      "PostgreSQL 16+ & Alembic",
      "SQLAlchemy 2.0+",
      "Pydantic V2",
      "JWT Security & Bcrypt",
      "Tailwind CSS"
    ],
    keyMetrics: [
      { label: "Backend Latency", value: "<18ms P95 Response" },
      { label: "Validation", value: "Pydantic V2 Strict Schemas" },
      { label: "Database Migration", value: "Alembic Automated Versioning" },
      { label: "Matching Algorithm", value: "Multi-Factor Eligibility Scoring" }
    ],
    highlights: [
      "Decoupled microservice architecture separating qualification matching, notifications, and seeding",
      "Rigorous Pydantic V2 data validation and asynchronous SQLAlchemy ORM database querying",
      "Clean Next.js 14 applicant portal with interactive career radar maps and personalized action items",
      "Comprehensive test suite covering edge-case eligibility scenarios and JWT authorization tokens"
    ],
    links: {
      github: "https://github.com/Vaidik04"
    }
  },

  // =========================================================================
  // 23. E-COMMERCE PREDICTIVE ANALYTICS (D:\Python\Projects\E-Commerce-PredictiveAnalysis)
  // =========================================================================
  {
    id: "ecommerce-predictive",
    name: "E-Commerce Predictive Analytics",
    tagline: "Machine Learning Demand Forecasting & Customer Lifetime Valuation",
    timeline: "Oct 2025",
    category: "systems",
    badge: "ML Analytics Engine",
    badgeType: "production",
    platform: "Python · Scikit-Learn, Pandas & Flask",
    icon: "/assets/vaidiktech_symbol.svg",
    heroImage: "/assets/vaidiktech_symbol.svg",
    accentColor: "#EC4899",
    problem:
      "Retailers face unpredictable inventory stockouts and customer churn due to static, retrospective sales reports that fail to predict future purchasing patterns.",
    solution:
      "Built a modular machine learning pipeline analyzing customer transaction histories to forecast seasonal inventory demand, segment buyers using RFM (Recency, Frequency, Monetary) clustering, and predict churn probabilities before customers defect.",
    techStack: [
      "Python",
      "Scikit-Learn",
      "K-Means Clustering",
      "Random Forest Regressor",
      "Flask Microservice",
      "Pandas & NumPy"
    ],
    keyMetrics: [
      { label: "Forecasting Model", value: "Ensemble Random Forest" },
      { label: "Segmentation", value: "RFM + K-Means" },
      { label: "Churn Prediction", value: "Logistic ROC-AUC 0.88" },
      { label: "Architecture", value: "Modular ML Microservice" }
    ],
    highlights: [
      "Automated feature engineering extracting purchase velocity, seasonal decay, and average cart size",
      "RFM customer segmentation identifying high-value VIP buyers vs. price-sensitive discount seekers",
      "Early warning churn detection model empowering businesses to dispatch automated retention coupons",
      "Clean REST API integration endpoints for seamless dashboard embedding"
    ],
    links: {
      github: "https://github.com/Vaidik04"
    }
  },

  // =========================================================================
  // 24. GEMINI CHAT STREAM (GENERATIVE AI STREAMING WORKSPACE)
  // =========================================================================
  {
    id: "gemini-chat-stream",
    name: "Gemini Chat Stream",
    tagline: "Real-Time Server-Sent Events AI Chat Studio with Markdown Highlighting",
    timeline: "May 2023 - May 2025",
    category: "ai",
    badge: "Generative AI",
    badgeType: "production",
    platform: "Python 3.12+ · Google Gemini API · Tailwind CSS · Server-Sent Events",
    icon: "/assets/vaidiktech_symbol.svg",
    heroImage: "/assets/vaidiktech_symbol.svg",
    accentColor: "#3DDC84",
    problem:
      "Standard LLM API integrations that buffer entire responses before rendering create perceptible delays and poor UX for developers seeking rapid answers and formatted code snippets.",
    solution:
      "Created a generative AI chat client utilizing the Google Generative AI (Gemini) SDK. Implements token delta streaming via Server-Sent Events (SSE), dynamically rendering markdown paragraphs, lists, and syntax-highlighted code blocks with copy-to-clipboard functionality as tokens arrive. Designed with a dark luxury aesthetic powered by Tailwind CSS.",
    techStack: [
      "Python 3.12+",
      "Google Gemini Generative AI SDK",
      "Server-Sent Events (SSE)",
      "Tailwind CSS",
      "Markdown & Prism.js Highlighting",
      "Session Context Management"
    ],
    keyMetrics: [
      { label: "Streaming Latency", value: "<120ms First Token (TTFT)" },
      { label: "LLM Engine", value: "Google Gemini 1.5 Pro" },
      { label: "Rendering", value: "Real-Time Markdown Token Stream" },
      { label: "Design", value: "Tailwind Dark Luxury Aesthetic" }
    ],
    highlights: [
      "Server-Sent Events streaming yielding immediate visual feedback and zero perceived wait times",
      "Real-time incremental markdown parser rendering code fences with language detection and copy buttons",
      "Persistent conversation context window maintaining multi-turn dialogue history",
      "Clean responsive interface styled with custom glowing accents and developer keyboard shortcuts"
    ],
    links: {
      github: "https://github.com/Vaidik04"
    }
  },

  // =========================================================================
  // 25. FREE AI INVOICE & GST ASSISTANT (D:\Python\FreeAIInvoice)
  // =========================================================================
  {
    id: "free-ai-invoice",
    name: "Free AI Invoice & GST Assistant",
    tagline: "Smart Business Billing & Automated GST Calculation Utility",
    timeline: "Dec 2025 - Feb 2026",
    category: "commercial",
    badge: "Production Utility",
    badgeType: "production",
    platform: "Android & Kotlin",
    icon: "/assets/vaidiktech_symbol.svg",
    heroImage: "/assets/vaidiktech_symbol.svg",
    accentColor: "#6366F1",
    problem:
      "Independent freelancers and small kirana owners need to create professional GST-compliant PDF bills without paying costly monthly SaaS subscriptions.",
    solution:
      "Developed a free, lightweight mobile invoicing tool that formats tax invoices, automatically calculates CGST/SGST/IGST by HSN codes, and exports clean PDF receipts formatted for instant WhatsApp sharing.",
    techStack: [
      "Kotlin",
      "PDFBox Android",
      "Room Database",
      "Android Jetpack",
      "WhatsApp Direct API"
    ],
    keyMetrics: [
      { label: "Cost", value: "100% Free / No Ads" },
      { label: "GST Computation", value: "Auto Split CGST/SGST" },
      { label: "PDF Generation", value: "Sub-Second" },
      { label: "Operation", value: "100% Offline" }
    ],
    highlights: [
      "Instant PDF invoice compilation with custom business logo, UPI QR code, and signatures",
      "Built-in HSN code directory suggesting correct GST tax slabs (0%, 5%, 12%, 18%, 28%)",
      "Integrated client phonebook and repeat item catalog reducing invoice creation time to under 30 seconds",
      "Direct WhatsApp document dispatch with pre-filled payment request messages"
    ],
    links: {
      github: "https://github.com/Vaidik04"
    }
  },

  // =========================================================================
  // 26. TUITION SAAS (COACHING MANAGEMENT & FEE LEDGER)
  // =========================================================================
  {
    id: "tuition-saas",
    name: "Tuition Coaching SaaS",
    tagline: "Mobile-First Batch Attendance & Pending Fee Ledger for Indian Tutors",
    timeline: "Dec 2025",
    category: "commercial",
    badge: "SaaS Platform",
    badgeType: "production",
    platform: "Python 3.12+ · Flask · SQLite · Razorpay Integration",
    icon: "/assets/vaidiktech_symbol.svg",
    heroImage: "/assets/vaidiktech_symbol.svg",
    accentColor: "#10B981",
    problem:
      "Private coaching institutes and freelance home tutors across India manage student batches, daily attendance records, and monthly fee collections in physical paper notebooks, making it tedious to track payment arrears and communicate with parents.",
    solution:
      "Built a mobile-friendly web SaaS tailored for coaching tutors managing 10 to 200 students. Organizes classes by subject and grade, offers one-tap daily attendance recording, tracks monthly fee statuses (Paid, Pending, Overdue), generates automated attendance and revenue analytics, and integrates Razorpay for PRO plan subscription monetization.",
    techStack: [
      "Python 3.12+",
      "Flask Microframework",
      "SQLite & SQLAlchemy",
      "Razorpay Payment Gateway",
      "Responsive Mobile-First CSS",
      "Role-Based Authentication",
      "CSV & PDF Report Export"
    ],
    keyMetrics: [
      { label: "Target Segment", value: "10-200 Student Coaching Centers" },
      { label: "Attendance Speed", value: "Single-Tap Batch Marking" },
      { label: "Payments", value: "Razorpay Webhooks" },
      { label: "Deployment", value: "Lightweight Production Container" }
    ],
    highlights: [
      "Instant attendance logging with automatic monthly attendance percentage calculation per student",
      "Clear monthly financial ledger showing collected revenue versus pending fees across batches",
      "Subscription gateway integration supporting automated tiered account upgrades with Razorpay",
      "One-click report generation exporting class attendance rosters and fee summaries to CSV"
    ],
    links: {
      github: "https://github.com/Vaidik04"
    }
  },

  // =========================================================================
  // 27. NEURAL JARVIS CORE (DEEP LEARNING NLU & VOICE ENGINE)
  // =========================================================================
  {
    id: "neural-jarvis-core",
    name: "Neural Jarvis NLU Voice Engine",
    tagline: "PyTorch Feedforward Neural Intent Classifier & Speech Automation Pipeline",
    timeline: "Dec 2021 - Jul 2025",
    category: "ai",
    badge: "Deep Learning Core",
    badgeType: "research",
    platform: "Python 3.12+ · PyTorch 2.4+ · NLTK · SpeechRecognition & PyAudio",
    icon: "/assets/vaidiktech_symbol.svg",
    heroImage: "/assets/vaidiktech_symbol.svg",
    accentColor: "#22D3EE",
    problem:
      "Early voice assistant scripts relied on brittle if-else string matching or rigid regex expressions, failing when users phrased identical commands with colloquial variations, synonyms, or altered grammar.",
    solution:
      "Constructed a deep learning natural language understanding (NLU) core from scratch in PyTorch. Implements a multi-layer Feedforward Neural Network (`NeuralNetwork(nn.Module)`) with linear layers and ReLU activations trained on custom intent corpora. Integrates NLTK word tokenization and Porter stemming to generate normalized bag-of-words vectors, achieving robust intent classification (>97% confidence) before dispatching actions to text-to-speech and operating system automation handlers.",
    techStack: [
      "Python 3.12+",
      "PyTorch 2.4+ (nn.Module)",
      "NLTK Tokenization & Stemming",
      "Bag-of-Words Vectorizer",
      "SpeechRecognition",
      "PyAudio & pyttsx3",
      "Multithreaded Voice Loop"
    ],
    keyMetrics: [
      { label: "Neural Architecture", value: "Custom Feedforward PyTorch NN" },
      { label: "Inference Time", value: "<6ms Vector Classification" },
      { label: "Training Loss", value: "CrossEntropyLoss <0.001" },
      { label: "Voice Pipeline", value: "Continuous Hands-Free Loop" }
    ],
    highlights: [
      "Clean PyTorch model architecture serializing learned synaptic weights into portable `.pth` model checkpoints",
      "Custom NLP pre-processing pipeline featuring whitespace filtering, tokenization, and Porter stemming",
      "Zero-cloud inference running locally on consumer hardware without sending audio to third-party APIs",
      "Asynchronous audio capture avoiding UI thread blocking during continuous ambient listening"
    ],
    links: {
      github: "https://github.com/Vaidik04"
    }
  },

  // =========================================================================
  // 28. EMOTION MUSIC AI (AFFECTIVE COMPUTING & STREAMING)
  // =========================================================================
  {
    id: "emotion-music-ai",
    name: "Emotion Music AI",
    tagline: "Real-Time Facial Expression Recognition & Adaptive Spotify Mood Player",
    timeline: "Nov 2021 - Feb 2023",
    category: "ai",
    badge: "Affective AI Engine",
    badgeType: "research",
    platform: "Python 3.12+ · OpenCV 4.10 · TensorFlow / Keras · Spotify API",
    icon: "/assets/vaidiktech_symbol.svg",
    heroImage: "/assets/vaidiktech_symbol.svg",
    accentColor: "#7C5CFF",
    problem:
      "Modern music streaming services require continuous active interaction to select genres and playlists. When users undergo emotional fatigue, high-intensity focus, or stress, they have no passive, hands-free mechanism to calibrate background music according to their real-time psychological state.",
    solution:
      "Created an affective computing system combining edge computer vision with dynamic audio playlist generation. Ingests video from standard webcams, applies Haar Cascade face localization, and classifies facial micro-expressions into 7 discrete emotional states (Happiness, Sadness, Anger, Surprise, Fear, Disgust, Neutral) using a deep Convolutional Neural Network running at 60 FPS. Integrates with the Spotify Web API via Spotipy: querying user libraries and Spotify recommendation endpoints for track valence, acousticness, and danceability parameters to seamlessly auto-queue harmonious playlists without user intervention.",
    techStack: [
      "Python 3.12+",
      "OpenCV 4.10.0",
      "TensorFlow / Keras",
      "Deep CNN Emotion Model",
      "Spotipy / Spotify Web API",
      "PyQt5 / Tkinter GUI",
      "Affective Computing"
    ],
    keyMetrics: [
      { label: "Inference Speed", value: "60 FPS GPU Stream" },
      { label: "Emotion Categories", value: "7 Affective States" },
      { label: "Playlist Adaptation", value: "<350ms Dynamic Transition" },
      { label: "User Privacy", value: "Zero Cloud Video Streaming" }
    ],
    highlights: [
      "High-throughput real-time face detection and expression classification operating at 60 FPS",
      "Temporal moving-average filtering preventing erratic playlist changes from momentary blinks or yawns",
      "Seamless Spotify OAuth2 integration dynamically modulating acousticness and valence attributes",
      "Offline-first video pipeline ensuring webcam frames are processed locally without leaking biometric data",
      "Dark-themed desktop HUD visualizing live confidence vectors and audio waveform analytics"
    ],
    links: {
      github: "https://github.com/Vaidik04"
    }
  },

  // =========================================================================
  // 29. FOCUS - DEEP WORK & HABIT COMPANION (D:\Python\Projects\Focus)
  // =========================================================================
  {
    id: "focus-companion",
    name: "Focus - Deep Work Companion",
    tagline: "Pomodoro Engine, Desktop Blocker & Productivity Analytics",
    timeline: "Mar 2025 - Jul 2025",
    category: "tools",
    badge: "Open Source Utility",
    badgeType: "opensource",
    platform: "Python & Jetpack Compose · Desktop & Android",
    icon: "/assets/vaidiktech_symbol.svg",
    heroImage: "/assets/vaidiktech_symbol.svg",
    accentColor: "#6366F1",
    problem:
      "Developers and knowledge workers face constant digital fragmentation, social media distraction loops, and multitasking fatigue, preventing sustained deep work sessions.",
    solution:
      "Engineered Focus, a dual desktop-and-mobile deep work workstation. Features customized interval Pomodoro cycles, distraction domain blocking, habit formation streak tracking, offline binaural audio loops, and daily session productivity heatmaps.",
    techStack: [
      "Python (Focus Desktop)",
      "Kotlin & Jetpack Compose",
      "Hostfile Network Filter",
      "Matplotlib Session Analytics",
      "Foreground Audio Player Service"
    ],
    keyMetrics: [
      { label: "Distraction Level", value: "Zero Ads / Clean UI" },
      { label: "Desktop Blocker", value: "Domain Host Filtering" },
      { label: "Analytics", value: "Daily/Weekly Heatmaps" },
      { label: "Soundscapes", value: "Offline 48kHz Binaural" }
    ],
    highlights: [
      "Automated website and distraction blocker enforcing strict deep-work discipline during active sessions",
      "Habit formation engine tracking unbroken daily streaks with mathematical consistency metrics",
      "Rich analytics graphing peak productivity hours, average focus length, and task completion velocity",
      "Dual implementations: Python workstation for desktop coding and Jetpack Compose for mobile focus"
    ],
    links: {
      github: "https://github.com/Vaidik04"
    }
  },

  // =========================================================================
  // 30. CHRONO 2.0 (NATIVE ANDROID PERFORMANCE & COGNITIVE OS)
  // =========================================================================
  {
    id: "chrono-os",
    name: "CHRONO 2.0",
    tagline: "Cognitive Performance Operating System & Circadian Deep Work Advisor",
    timeline: "Mar 2022 - Aug 2022",
    category: "tools",
    badge: "Deep Work Engine",
    badgeType: "production",
    platform: "Native Android · Kotlin 2.0+ · Jetpack Compose M3 · Claude API & StateFlow",
    icon: "/assets/vaidiktech_symbol.svg",
    heroImage: "/assets/vaidiktech_symbol.svg",
    accentColor: "#7C5CFF",
    problem:
      "Modern knowledge workers and developers battle chronic cognitive fragmentation. Existing habit trackers and Pomodoro timers operate on static intervals that ignore biological circadian energy rhythms and provide zero intelligent feedback on deep work debt.",
    solution:
      "Constructed a native Android cognitive performance operating system in Kotlin and Jetpack Compose Material 3. Implements the TEMPO circadian algorithm that dynamically charts biological energy curves, calculates daily focus decay, and matches task complexity to peak cognitive windows. Integrates ARIA—an on-device and streaming Claude API AI career mentor for mock interview simulation and weekly cognitive analysis—alongside arcade cognitive sprints (DSA Blitz, Focus Sprint) and offline DataStore persistence.",
    techStack: [
      "Kotlin 2.0+ (K2)",
      "Jetpack Compose Material 3",
      "StateFlow & ViewModel",
      "Anthropic Claude API",
      "DataStore Preferences",
      "Navigation Compose",
      "Circadian TEMPO Math",
      "OkHttp Streaming"
    ],
    keyMetrics: [
      { label: "Adaptive Algorithm", value: "Circadian TEMPO Model" },
      { label: "AI Advisor", value: "ARIA Claude Streaming" },
      { label: "Gamified Sprints", value: "DSA Blitz & Focus Arcade" },
      { label: "Offline Fallback", value: "100% Local Persistence" }
    ],
    highlights: [
      "Dynamic TEMPO biological energy curve visualizer mapping focus tasks into optimal circadian windows",
      "ARIA AI mentor chat providing weekly productivity synthesis and timed technical mock interviews",
      "CHRONO Arcade suite featuring cognitive warm-ups: Fate Wheel, DSA Blitz, and Focus Sprint",
      "Living visual timeline and 30-day focus deficit heatmaps rendered in smooth Compose canvas graphics"
    ],
    links: {
      github: "https://github.com/Vaidik04"
    }
  },

  // =========================================================================
  // 31. JARVIS AI - VOICE ASSISTANT & DESKTOP AUTOMATION (D:\Python\Jarvis)
  // =========================================================================
  {
    id: "jarvis-ai",
    name: "Jarvis AI Assistant",
    tagline: "Desktop Voice Assistant, Task Automation & SQLite Memory System",
    timeline: "Nov 2021 - Feb 2026",
    category: "ai",
    badge: "Advanced Python Desktop",
    badgeType: "production",
    platform: "Python · PyQt5, SpeechRecognition & SQLite",
    icon: "/assets/vaidiktech_symbol.svg",
    heroImage: "/assets/vaidiktech_symbol.svg",
    accentColor: "#F59E0B",
    problem:
      "Developers and power users waste cumulative hours performing repetitive system tasks: navigating complex directory trees, dispatching recurring emails, querying local notes, managing system settings, and controlling desktop windows manually.",
    solution:
      "Engineered Jarvis, a comprehensive desktop automation and voice recognition assistant built in Python and PyQt5. Features continuous offline hotword detection, speech-to-text NLP intent parsing, system control, an automated email bot, daily alarm scheduling, persistent SQLite associative memory (jarvis_memory.db), and an Android companion client.",
    techStack: [
      "Python 3.10",
      "PyQt5 GUI",
      "SpeechRecognition",
      "SQLite (jarvis_memory.db)",
      "Automations & OS Subsystems",
      "Pyttsx3 Text-to-Speech",
      "Socket Inter-Process Communication"
    ],
    keyMetrics: [
      { label: "Architecture", value: "Modular PyQt5 + Core Daemon" },
      { label: "Memory Engine", value: "SQLite Persistent State" },
      { label: "Latency", value: "Sub-200ms Command Execution" },
      { label: "Automations", value: "Email, OS, Tasks, Alarms" }
    ],
    highlights: [
      "Custom PyQt5 cyberpunk HUD interface with animated waveform telemetry and status indicators",
      "Persistent conversation and entity memory stored inside local jarvis_memory.db database",
      "Hands-free voice recognition with wake-word detection, customizable sensitivity, and fallback text input",
      "Automated email dispatching, browser task automation, system diagnostics, and volume/display controls",
      "Cross-platform IPC architecture allowing synchronization with Android companion application"
    ],
    links: {
      github: "https://github.com/Vaidik04"
    }
  },

  // =========================================================================
  // 32. FOCUS OS (DESKTOP DISTRACTION BLOCKER & HABIT TRACKER)
  // =========================================================================
  {
    id: "focus-os-tracker",
    name: "Focus OS Desktop Companion",
    tagline: "Low-Level Host Redirection Website Blocker & Deep Work Habit System",
    timeline: "Jul 2025 - Aug 2025",
    category: "tools",
    badge: "Desktop Utility",
    badgeType: "production",
    platform: "Python 3.12+ · OS Hosts Socket Blocker · SQLite Analytics · Tkinter",
    icon: "/assets/vaidiktech_symbol.svg",
    heroImage: "/assets/vaidiktech_symbol.svg",
    accentColor: "#22D3EE",
    problem:
      "Browser extension ad blockers and site blockers are trivially bypassed by opening alternative browsers or private windows, failing to enforce strict deep work discipline for developers.",
    solution:
      "Built a desktop operating system utility in Python that manipulates the low-level operating system `hosts` file with administrator privileges. During active Pomodoro focus blocks, distracting social media and video domains are bound to `127.0.0.1`, terminating socket connections system-wide across all browsers and applications. Features task prioritization, habit streak counters, and weekly productivity analytics stored in SQLite.",
    techStack: [
      "Python 3.12+",
      "System Hosts File Manipulation",
      "Administrative Privilege Handling",
      "SQLite Habit Analytics",
      "Tkinter Desktop Interface",
      "Pomodoro Timer Engine"
    ],
    keyMetrics: [
      { label: "Block Level", value: "System-Wide OS Hosts Level" },
      { label: "Bypass Prevention", value: "All Browsers & Apps Blocked" },
      { label: "Storage", value: "Local SQLite Habit Streaks" },
      { label: "Timer Model", value: "Configurable Work/Rest Intervals" }
    ],
    highlights: [
      "Low-level DNS redirection binding blacklisted hostnames to loopback IP address during focus sessions",
      "Automated host file restoration upon timer completion guaranteeing no permanent network disruption",
      "Visual productivity analytics calculating daily focused minutes, task completions, and streak integrity",
      "Standalone desktop executable running with zero cloud telemetry or internet access required"
    ],
    links: {
      github: "https://github.com/Vaidik04"
    }
  },

  // =========================================================================
  // 33. STOCK TRACKER PRO (D:\Python\stock_tracker_complete.py)
  // =========================================================================
  {
    id: "stock-tracker-pro",
    name: "Stock Tracker Pro & Predictive Analytics",
    tagline: "Financial Time-Series Analytics & Technical Indicator Suite",
    timeline: "Mar 2022 - Jan 2023",
    category: "tools",
    badge: "Financial Engine",
    badgeType: "opensource",
    platform: "Python · Pandas, TA-Lib, Streamlit & Plotly",
    icon: "/assets/vaidiktech_symbol.svg",
    heroImage: "/assets/vaidiktech_symbol.svg",
    accentColor: "#10B981",
    problem:
      "Retail traders lack customizable algorithmic indicator suites that run locally without hefty monthly subscription fees charged by proprietary trading platforms.",
    solution:
      "Engineered a quantitative stock tracking engine calculating technical indicators (RSI, MACD, Bollinger Bands, EMA crossovers) over historical equity feeds with automated breakout alert triggers and interactive 60 FPS candlestick visualizations.",
    techStack: [
      "Python",
      "Pandas & NumPy",
      "TA-Lib",
      "Plotly Interactive Charts",
      "Streamlit Dashboard",
      "Yahoo Finance API"
    ],
    keyMetrics: [
      { label: "Technical Indicators", value: "15+ Mathematical Models" },
      { label: "Backtesting", value: "Historical Signal Engine" },
      { label: "Visualizations", value: "Interactive 60FPS Plotly" },
      { label: "Cost", value: "100% Free Open Source" }
    ],
    highlights: [
      "Vectorized calculation of momentum, volatility, and volume indicators across multi-year tick data",
      "Interactive candlestick charting with dynamic support/resistance level identification",
      "Automated strategy backtesting engine outputting Sharpe ratio, maximum drawdown, and win rate",
      "Real-time price threshold notifications and portfolio risk exposure breakdowns"
    ],
    links: {
      github: "https://github.com/Vaidik04"
    }
  },

  // =========================================================================
  // 34. DHOBALITE (COMMERCIAL ANDROID LAUNDRY WORKFLOW)
  // =========================================================================
  {
    id: "dhobalite",
    name: "DhobaLite",
    tagline: "On-Demand Laundry & Garment Operations Platform for Indian Dhobis",
    timeline: "Apr 2022 - Feb 2023",
    category: "commercial",
    badge: "Clean Architecture",
    badgeType: "production",
    platform: "Native Android · Kotlin 2.0+ · Jetpack Compose · Dagger Hilt & Firebase",
    icon: "/assets/vaidiktech_symbol.svg",
    heroImage: "/assets/vaidiktech_symbol.svg",
    accentColor: "#22D3EE",
    problem:
      "Traditional Indian neighborhood laundry and dry-cleaning services (dhobis) manage hundreds of garment bundles daily using loose paper slips and chalk markings on fabric. This leads to misplaced clothes, customer disputes over missing items, untracked payment dues, and no way to update customers on order progress.",
    solution:
      "Engineered an enterprise-grade Clean Architecture Android application designed specifically for Indian laundry businesses. Built with Dagger Hilt dependency injection, Room Database for offline queueing, and Cloud Firestore for multi-device sync. Features distinct role-based UX for shopkeepers (intake, barcode/QR tagging, price lists, dues ledgers, daily settlement reports) and customers (order tracking, pickup scheduling, digital billing, WhatsApp status notifications).",
    techStack: [
      "Kotlin 2.0+ (K2)",
      "Jetpack Compose M3",
      "Dagger Hilt DI",
      "Room SQLite 2.6+",
      "Cloud Firestore & FCM",
      "QR / Barcode Scanner",
      "Clean Architecture & MVI",
      "WhatsApp Cloud Intents"
    ],
    keyMetrics: [
      { label: "Architecture", value: "Clean Architecture + Hilt" },
      { label: "Offline Capability", value: "Room DB Local Sync" },
      { label: "Notification Channels", value: "FCM & Direct WhatsApp" },
      { label: "Garment Tracking", value: "QR Tagging Pipeline" }
    ],
    highlights: [
      "Separated domain use-cases for auth, order processing, shop operations, and customer notifications",
      "Automated QR code garment tagging linking individual clothing pieces to customer accounts",
      "Instant WhatsApp bill dispatch with itemized garment counts, delivery deadlines, and payment links",
      "Shopkeeper daily reconciliation dashboard tracking pending laundry batches and outstanding khata dues"
    ],
    links: {
      github: "https://github.com/Vaidik04"
    }
  },

  // =========================================================================
  // 35. VYAPAR KHATA (DIGITALKHATA)
  // =========================================================================
  {
    id: "digitalkhata",
    name: "Vyapar Khata (DigitalKhata)",
    tagline: "Lightweight Double-Entry Ledger for Indian MSME Retailers",
    timeline: "Jun 2021 - Dec 2021",
    category: "commercial",
    badge: "MSME Utility",
    badgeType: "production",
    platform: "Android · Kotlin & Room",
    icon: "/assets/vaidiktech_symbol.svg",
    heroImage: "/assets/vaidiktech_symbol.svg",
    accentColor: "#059669",
    problem:
      "Neighborhood retail stores (kirana, hardware, apparel) struggle with overdue customer credits (udhaar) that accumulate without systematic reminder tracking, leading to working capital shortfalls.",
    solution:
      "Built a streamlined digital credit/debit register designed around the fast-paced mental model of Indian shopkeepers. Stores transactions offline, tallies customer balances instantly, and drafts localized payment reminder messages.",
    techStack: [
      "Kotlin",
      "Room Database",
      "MVVM Architecture",
      "SMS & WhatsApp Intents",
      "Local Auto-Backup"
    ],
    keyMetrics: [
      { label: "Transaction Speed", value: "<3 Seconds to Log" },
      { label: "Reminders", value: "One-Tap WhatsApp & SMS" },
      { label: "Storage", value: "100% Offline SQLite" },
      { label: "Security", value: "PIN & Biometric Lock" }
    ],
    highlights: [
      "Simple two-column credit (Jama) and debit (Udhaar) interface familiar to traditional accountants",
      "Automated balance aggregation preventing disputes during monthly customer settlements",
      "Personalized WhatsApp payment reminders in Hindi, English, and regional Indian languages",
      "Local PIN and fingerprint biometric protection securing customer contact registers"
    ],
    links: {
      github: "https://github.com/Vaidik04"
    }
  },

  // =========================================================================
  // 36. DJANGO JEWELRY E-COMMERCE (FULL-STACK RETAIL COMMERCE)
  // =========================================================================
  {
    id: "django-jewelry-ecommerce",
    name: "Django Jewelry E-Commerce",
    tagline: "Full-Stack Precious Jewelry Catalog, Cart Checkout & Admin Stock Management",
    timeline: "Jun 2021 - Feb 2023",
    category: "commercial",
    badge: "Full-Stack Web",
    badgeType: "production",
    platform: "Python 3.12+ · Django 5.0+ · SQLite · Bootstrap 5 & Order Cart",
    icon: "/assets/vaidiktech_symbol.svg",
    heroImage: "/assets/vaidiktech_symbol.svg",
    accentColor: "#F59E0B",
    problem:
      "Independent jewelry boutiques struggle with high SaaS platform commission fees (Shopify, WooCommerce) and require customizable multi-category jewelry stores with bespoke checkout workflows.",
    solution:
      "Constructed a full-featured e-commerce web application utilizing Django and SQLite. Features segregated product category catalogs (Rings, Necklaces, Bracelets, Earrings), a dynamic session-based shopping cart, customer checkout pipeline, and a comprehensive Django Admin portal for product inventory, price adjustments, and customer order processing.",
    techStack: [
      "Python 3.12+",
      "Django 5.0+",
      "Django ORM & SQLite",
      "Session-Based Cart State",
      "Bootstrap 5 Responsive UI",
      "Role-Based Admin Dashboard"
    ],
    keyMetrics: [
      { label: "Architecture", value: "Django MVT Full-Stack" },
      { label: "Cart Management", value: "Real-Time Session Tracking" },
      { label: "Product Taxonomy", value: "Multi-Category Jewelry Catalog" },
      { label: "Zero Commission", value: "Self-Hosted Sovereign Store" }
    ],
    highlights: [
      "Robust relational database models with foreign key cascades connecting categories, products, and orders",
      "Custom session cart engine allowing instant item quantity modification and real-time total updates",
      "Secure user authentication with registration, password hashing, and customer order history views",
      "Modular Django app architecture separating store frontend, media uploads, and backend models"
    ],
    links: {
      github: "https://github.com/Vaidik04"
    }
  },

  // =========================================================================
  // 37. FLASK CHESS ENGINE (ALGORITHMIC CHESS & MINIMAX AI)
  // =========================================================================
  {
    id: "flask-chess-engine",
    name: "FlaskChess Engine",
    tagline: "Minimax Alpha-Beta Pruning Chess Engine & Web Canvas Game",
    timeline: "Oct 2021",
    category: "systems",
    badge: "Algorithmic Game Engine",
    badgeType: "opensource",
    platform: "Python 3.12+ · Flask · Minimax with Alpha-Beta Pruning · HTML5 Canvas",
    icon: "/assets/vaidiktech_symbol.svg",
    heroImage: "/assets/vaidiktech_symbol.svg",
    accentColor: "#A855F7",
    problem:
      "Building an algorithmic board game engine requires solving combinatorial move explosion while maintaining responsive browser gameplay without relying on heavy external third-party chess APIs.",
    solution:
      "Engineered a chess game and engine from scratch in Python. Features full legal move generation (including castling, en passant, and pawn promotion), piece-square heuristic evaluation tables, and a recursive minimax tree search enhanced with alpha-beta pruning to cut unnecessary branch evaluations. Exposes the engine via a Flask REST API connected to an HTML5 canvas interactive board.",
    techStack: [
      "Python 3.12+",
      "Flask REST API",
      "Minimax Algorithm",
      "Alpha-Beta Pruning",
      "Piece-Square Heuristic Tables",
      "HTML5 Canvas & JavaScript",
      "Game Theory & Tree Search"
    ],
    keyMetrics: [
      { label: "Algorithm", value: "Minimax + Alpha-Beta Pruning" },
      { label: "Search Optimization", value: "Piece-Square Positional Tables" },
      { label: "Rules Supported", value: "Castling, En Passant & Promotion" },
      { label: "Interface", value: "Zero-Dependency HTML5 Board" }
    ],
    highlights: [
      "Alpha-beta pruning reducing search space exponent by more than 50% without missing optimal moves",
      "Positional heuristics encouraging piece center control, king safety, and early pawn structure development",
      "Lightweight stateless REST API allowing instant engine move calculations over HTTP requests",
      "Interactive responsive chessboard with visual move indicators, captured piece tracking, and checkmate detection"
    ],
    links: {
      github: "https://github.com/Vaidik04"
    }
  },

  // =========================================================================
  // 38. THE HUMANS OF BHOPAL (COMMUNITY MEDIA & STORYTELLING)
  // =========================================================================
  {
    id: "humans-of-bhopal",
    name: "The Humans of Bhopal",
    tagline: "Community Documentary Media, Cultural Storytelling & Interview Workstation",
    timeline: "Oct 2021 - Apr 2024",
    category: "commercial",
    badge: "Digital Media",
    badgeType: "production",
    platform: "HTML5 · CSS3 · Modern JavaScript · PHP Contact Backend",
    icon: "/assets/vaidiktech_symbol.svg",
    heroImage: "/assets/vaidiktech_symbol.svg",
    accentColor: "#EC4899",
    problem:
      "Grassroots changemakers, local artisans, and entrepreneurs in Tier-2 Indian cities like Bhopal lack dedicated digital storytelling platforms to document their journeys and connect with community supporters.",
    solution:
      "Designed and deployed a responsive digital media platform celebrating the human narratives of Bhopal. Features long-form documentary profiles, high-resolution photo essay galleries, an interview appointment booking interface, and custom community connection workflows.",
    techStack: [
      "HTML5 & Semantic Markup",
      "CSS3 Flexbox & Grid",
      "Vanilla JavaScript",
      "PHP Form Processing",
      "Responsive Media Galleries",
      "Appointment Scheduling Flow"
    ],
    keyMetrics: [
      { label: "Audience Focus", value: "Bhopal Cultural Community" },
      { label: "Media Format", value: "Photo Essays & Long-Form Profiles" },
      { label: "Performance", value: "Zero-Framework 99/100 Lighthouse" },
      { label: "Engagement", value: "Direct Interview Booking Forms" }
    ],
    highlights: [
      "High-contrast editorial typography engineered for effortless reading across mobile viewports",
      "Lightweight zero-dependency frontend delivering sub-second load times on 3G/4G cellular connections",
      "Integrated appointment booking system allowing community members to submit story recommendations",
      "Curated historical and contemporary archives chronicling the unique cultural heritage of Bhopal"
    ],
    links: {
      github: "https://github.com/Vaidik04"
    }
  },

  // =========================================================================
  // 39. MONKEYTYPE STEALTH BOT (AUTONOMOUS DOM AUTOMATION)
  // =========================================================================
  {
    id: "monkeytype-stealth-bot",
    name: "MonkeyType Autonomous Typing Engine",
    tagline: "Selenium WebDriver DOM Scraping & Gaussian Latency Humanized Typing Bot",
    timeline: "Jan 2024 - Jul 2025",
    category: "tools",
    badge: "Browser Automation",
    badgeType: "opensource",
    platform: "Python 3.12+ · Selenium WebDriver · Humanized Keystroke Timing · DOM Parser",
    icon: "/assets/vaidiktech_symbol.svg",
    heroImage: "/assets/vaidiktech_symbol.svg",
    accentColor: "#3DDC84",
    problem:
      "Evaluating browser DOM mutation speeds and testing web input stress limits with naive bots triggers bot-detection thresholds due to constant, zero-variance keystroke intervals.",
    solution:
      "Engineered an automated browser typing engine using Python and Selenium WebDriver. Scrapes dynamic active text elements from the live DOM in real time, computes mathematical Gaussian normal distribution delays between individual keypresses, and injects realistic micro-hesitations and intentional typo-correction behaviors to mimic authentic human motor cadences at adjustable WPM rates.",
    techStack: [
      "Python 3.12+",
      "Selenium WebDriver",
      "Real-Time DOM Traversal",
      "Gaussian Statistical Latency",
      "Keyboard Hook Failsafes",
      "Autonomous Browser Automation"
    ],
    keyMetrics: [
      { label: "Typing Cadence", value: "Configurable 60 - 200+ WPM" },
      { label: "Latency Model", value: "Gaussian Normal Distribution" },
      { label: "Failsafe", value: "Instant Escape Key Interrupt" },
      { label: "Browser Support", value: "Chrome / Chromium Headless" }
    ],
    highlights: [
      "Real-time DOM inspection extracting upcoming word tokens directly from active browser viewports",
      "Gaussian distribution keystroke jitter eliminating mechanical uniform timing signatures",
      "Emergency keyboard hook monitoring allowing instant failsafe termination by pressing Escape",
      "Clean modular configuration for testing web application text entry stress limits"
    ],
    links: {
      github: "https://github.com/Vaidik04"
    }
  }
];
