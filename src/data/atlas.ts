export type AtlasTerritoryId =
  | "product"
  | "android"
  | "security"
  | "ai"
  | "distributed";

export interface AtlasTerritory {
  id: AtlasTerritoryId;
  name: string;
  accent: string;
  summary: string;
}

export interface AtlasNode {
  id: string;
  label: string;
  territory: AtlasTerritoryId;
  kind: "technology" | "product" | "architecture" | "evidence";
  x: number;
  y: number;
  description: string;
  practicalUse: string;
  relatedProjects: string[];
  decisionId?: string;
  evidenceId?: string;
  sourceFile?: string;
}

export interface AtlasEdge {
  from: string;
  to: string;
}

export interface AnatomyStep {
  id: string;
  title: string;
  userAction: string;
  appLogic: string;
  dataOp: string;
  visibleResult: string;
  screenshot: string;
  sourceFile: string;
  edgeCase: string;
}

export interface ProductAnatomy {
  id: "girvi" | "jewelbill" | "advokosh";
  name: string;
  appId: string;
  accent: string;
  icon: string;
  playUrl: string;
  steps: AnatomyStep[];
}

export type EvidenceStatus =
  | "Verified"
  | "Experimental"
  | "Simulated"
  | "Estimated"
  | "Unverified";

export interface EvidenceRecord {
  id: string;
  claim: string;
  category: string;
  description: string;
  source: string;
  methodology: string;
  appVersion: string;
  verificationDate: string;
  limitations: string;
  status: EvidenceStatus;
}

export interface DecisionExhibit {
  id: string;
  title: string;
  context: string;
  problem: string;
  approaches: { name: string; verdict: string }[];
  decision: string;
  implementation: string;
  testing: string;
  tradeOffs: string;
  limitations: string;
  filename: string;
  language: string;
  code: string;
  highlightLines: number[];
}

export interface ReleaseEntry {
  appId: string;
  appName: string;
  accent: string;
  version: string;
  date: string;
  summary: string;
  changes: string[];
  sourceRef: string;
  playUrl?: string;
}

export const ATLAS_TERRITORIES: AtlasTerritory[] = [
  {
    id: "product",
    name: "Product Engineering",
    accent: "#F0A35D",
    summary: "Shipped Google Play applications solving Indian retail, lending, and legal workflows.",
  },
  {
    id: "android",
    name: "Android Architecture",
    accent: "#39D0BD",
    summary: "Kotlin, Java 17, MVVM, ViewModel, Repository, and Room local persistence.",
  },
  {
    id: "security",
    name: "Data & Security",
    accent: "#79A9ED",
    summary: "64-bit integer paise arithmetic, SQLCipher AES-256, and StrongBox Keystore.",
  },
  {
    id: "ai",
    name: "Applied AI",
    accent: "#65CFE5",
    summary: "pgvector + FTS hybrid retrieval, citation checks, and on-device ML Kit OCR.",
  },
  {
    id: "distributed",
    name: "Distributed Systems",
    accent: "#D6B56E",
    summary: "NodeMeld Nearby P2P task graphs, Projectra event journals, and offline sync.",
  },
];

export const ATLAS_NODES: AtlasNode[] = [
  {
    id: "kotlin",
    label: "Kotlin & Java 17",
    territory: "android",
    kind: "technology",
    x: 170,
    y: 120,
    description: "Primary JVM languages powering Girvi (Kotlin 2.0), JewelBill (Java 17), and AdvoKosh.",
    practicalUse: "Type-safe value classes for Paise math, coroutines StateFlow, and direct Bluetooth SPP sockets.",
    relatedProjects: ["girvi", "jewelbill", "advokosh"],
    decisionId: "integer-paise",
    sourceFile: "MoneyMath.kt",
  },
  {
    id: "mvvm",
    label: "MVVM + Repository",
    territory: "android",
    kind: "architecture",
    x: 370,
    y: 120,
    description: "Unidirectional state flow separating Compose/XML views from Room data sources.",
    practicalUse: "Survives configuration changes and isolates business rules for deterministic unit testing.",
    relatedProjects: ["girvi", "jewelbill", "advokosh"],
    decisionId: "mvvm-room",
  },
  {
    id: "room",
    label: "Room + SQLite WAL",
    territory: "security",
    kind: "technology",
    x: 570,
    y: 120,
    description: "Transactional local SQLite persistence with Write-Ahead Logging and zero cloud dependency.",
    practicalUse: "Atomic ledger commits for Girvi loans, JewelBill GST invoices, and AdvoKosh case diaries.",
    relatedProjects: ["girvi", "jewelbill", "advokosh"],
    decisionId: "offline-first",
    evidenceId: "ev-paise",
  },
  {
    id: "paise",
    label: "64-Bit Integer Paise",
    territory: "security",
    kind: "architecture",
    x: 570,
    y: 250,
    description: "Fixed-point monetary representation in integer paise eliminating IEEE 754 float drift.",
    practicalUse: "Exact ₹1,99,900.00 across 10,000 additions and exact HSN 7113 1.5% CGST + 1.5% SGST splits.",
    relatedProjects: ["girvi", "jewelbill"],
    decisionId: "integer-paise",
    evidenceId: "ev-paise",
    sourceFile: "MoneyMath.kt",
  },
  {
    id: "sqlcipher",
    label: "SQLCipher + StrongBox",
    territory: "security",
    kind: "technology",
    x: 760,
    y: 170,
    description: "AES-256 database encryption keyed from hardware-backed Android Keystore.",
    practicalUse: "Protects sensitive advocate client records and trust ledgers inside AdvoKosh.",
    relatedProjects: ["advokosh"],
    decisionId: "encryption-vault",
    evidenceId: "ev-sqlcipher",
    sourceFile: "AdvoKoshSecurityVault.kt",
  },
  {
    id: "girvi-node",
    label: "Girvi (com.girvi.app)",
    territory: "product",
    kind: "product",
    x: 190,
    y: 290,
    description: "Published offline-first pawn & pledge management Android application.",
    practicalUse: "Manages customer pledges, compound interest, payments, and Nayi Bahi rollovers with zero INTERNET permission.",
    relatedProjects: ["girvi"],
    evidenceId: "ev-girvi-offline",
  },
  {
    id: "jewelbill-node",
    label: "JewelBill (com.jewellery.invoice)",
    territory: "product",
    kind: "product",
    x: 380,
    y: 290,
    description: "Published jewellery billing, inventory, karigar workshop, and thermal POS app.",
    practicalUse: "Computes HSN 7113 split GST, generates PDF invoices, and streams 58mm ESC/POS receipts.",
    relatedProjects: ["jewelbill"],
    evidenceId: "ev-thermal",
  },
  {
    id: "advokosh-node",
    label: "AdvoKosh (com.vakalat.app)",
    territory: "product",
    kind: "product",
    x: 570,
    y: 375,
    description: "Published advocate practice management suite with encrypted local case storage.",
    practicalUse: "Tracks court dates, client trust ledgers, limitation deadlines, and IPC-to-BNS statute mapping.",
    relatedProjects: ["advokosh"],
    evidenceId: "ev-sqlcipher",
  },
  {
    id: "projectra-node",
    label: "Projectra Memory Graph",
    territory: "ai",
    kind: "product",
    x: 760,
    y: 320,
    description: "Personal Developer OS uniting Next.js, FastAPI, pgvector + FTS hybrid search, and VS Code.",
    practicalUse: "Reconstructs multi-repo engineering state in seconds with citation-checked scoped AI.",
    relatedProjects: ["projectra"],
    evidenceId: "ev-projectra-rls",
    sourceFile: "services/ai/retriever.py",
  },
  {
    id: "nodemeld-node",
    label: "NodeMeld P2P Cluster",
    territory: "distributed",
    kind: "architecture",
    x: 370,
    y: 410,
    description: "Offline Nearby Connections P2P_CLUSTER + ECDH P-256 task execution & ML Kit OCR.",
    practicalUse: "Distributes batch OCR jobs across local Android devices using Kahn DAG scheduling.",
    relatedProjects: ["nodemeld"],
    evidenceId: "ev-nodemeld-sim",
  },
];

export const ATLAS_EDGES: AtlasEdge[] = [
  { from: "kotlin", to: "mvvm" },
  { from: "mvvm", to: "room" },
  { from: "room", to: "paise" },
  { from: "room", to: "sqlcipher" },
  { from: "mvvm", to: "girvi-node" },
  { from: "mvvm", to: "jewelbill-node" },
  { from: "mvvm", to: "advokosh-node" },
  { from: "paise", to: "girvi-node" },
  { from: "paise", to: "jewelbill-node" },
  { from: "sqlcipher", to: "advokosh-node" },
  { from: "kotlin", to: "nodemeld-node" },
  { from: "room", to: "nodemeld-node" },
  { from: "sqlcipher", to: "projectra-node" },
];

export const PRODUCT_ANATOMIES: ProductAnatomy[] = [
  {
    id: "girvi",
    name: "Girvi (गिरवी)",
    appId: "com.girvi.app",
    accent: "#F0A35D",
    icon: "/assets/apps/girvi/logo.png",
    playUrl: "https://play.google.com/store/apps/details?id=com.girvi.app",
    steps: [
      {
        id: "girvi-1",
        title: "01 · Customer & Dashboard Overview",
        userAction: "Shopkeeper opens Girvi dashboard to inspect active pledges and due capital.",
        appLogic: "LedgerViewModel collects StateFlow streams from PledgeRepository.",
        dataOp: "Room DAO queries indexed SQLite WAL tables with zero network calls.",
        visibleResult: "Instant portfolio totals, Nayi Bahi status, and active loan counts render.",
        screenshot: "/assets/apps/girvi/01_dashboard.png",
        sourceFile: "LedgerViewModel.kt / PledgeDao.kt",
        edgeCase: "Handles 0-record fresh installs and multi-year Nayi Bahi archive filters.",
      },
      {
        id: "girvi-2",
        title: "02 · Compound Interest Calculation",
        userAction: "User enters loan principal, monthly rate, and pledge start/end dates.",
        appLogic: "Pure Kotlin fixed-point Paise arithmetic computes compound intervals deterministically.",
        dataOp: "Zero floating-point types; intermediate totals stay in 64-bit Long paise.",
        visibleResult: "Exact accrued interest and total payable display in ₹ without rounding drift.",
        screenshot: "/assets/apps/girvi/03_calculator_compound.png",
        sourceFile: "MoneyMath.kt",
        edgeCase: "Prevents Long overflow on multi-decade principals via Math.addExact.",
      },
      {
        id: "girvi-3",
        title: "03 · Payment & Ledger Persistence",
        userAction: "User records a partial repayment or full pledge settlement.",
        appLogic: "Repository wraps payment insertion and loan balance update in one transaction.",
        dataOp: "Atomic Room @Transaction commits to local WAL journal (< 4ms typical).",
        visibleResult: "Updated transaction list and business reports reflect exact remaining capital.",
        screenshot: "/assets/apps/girvi/06_reports.png",
        sourceFile: "TransactionRepository.kt",
        edgeCase: "Process kill mid-write rolls back cleanly via SQLite WAL.",
      },
    ],
  },
  {
    id: "jewelbill",
    name: "JewelBill",
    appId: "com.jewellery.invoice",
    accent: "#D6B56E",
    icon: "/assets/apps/jewelbill/logo.png",
    playUrl: "https://play.google.com/store/apps/details?id=com.jewellery.invoice",
    steps: [
      {
        id: "jb-1",
        title: "01 · Jewellery Item & Purity Entry",
        userAction: "Staff enters gross weight, net weight, purity (22K/24K), and making charges.",
        appLogic: "InvoiceViewModel validates weight bounds and converts rupees to integer paise.",
        dataOp: "Line items are staged in transactional invoice draft state.",
        visibleResult: "Live taxable subtotal updates without floating-point rounding jitter.",
        screenshot: "/assets/apps/jewelbill/02_create_invoice.png",
        sourceFile: "CreateInvoiceActivity.java",
        edgeCase: "Rejects negative net weights or making charges exceeding safety bounds.",
      },
      {
        id: "jb-2",
        title: "02 · HSN 7113 Split GST Breakdown",
        userAction: "User finalizes taxable jewellery invoice.",
        appLogic: "Half-up integer math computes 1.5% CGST + 1.5% SGST (3% total HSN 7113).",
        dataOp: "Stores strictly equal CGST and SGST paise columns in Room SQLite.",
        visibleResult: "Exact tax breakdown renders on the invoice preview ready for audit.",
        screenshot: "/assets/apps/jewelbill/04_view_invoice.png",
        sourceFile: "GstCalculator.java",
        edgeCase: "Guarantees CGST == SGST in paise even on odd-paise taxable amounts.",
      },
      {
        id: "jb-3",
        title: "03 · Inventory & Daybook Sync",
        userAction: "User confirms sale and inspects daily daybook / stock totals.",
        appLogic: "Atomic invoice commit decrements jewellery stock and appends daybook ledger.",
        dataOp: "Room SQLite transaction commits invoice + inventory delta together.",
        visibleResult: "PDF invoice ready for share/print and daybook totals updated immediately.",
        screenshot: "/assets/apps/jewelbill/05_daybook.png",
        sourceFile: "DaybookDao.java",
        edgeCase: "Works offline in basement showrooms with zero cloud dependency.",
      },
    ],
  },
  {
    id: "advokosh",
    name: "AdvoKosh (एडवोकोश)",
    appId: "com.vakalat.app",
    accent: "#79A9ED",
    icon: "/assets/apps/advokosh/logo.png",
    playUrl: "https://play.google.com/store/apps/details?id=com.vakalat.app",
    steps: [
      {
        id: "ak-1",
        title: "01 · Encrypted Practice Dashboard",
        userAction: "Advocate unlocks AdvoKosh to review hearings, tasks, and active cases.",
        appLogic: "SecurityVault retrieves hardware-backed MasterKey to open SQLCipher DB.",
        dataOp: "256-bit AES SQLCipher page decryption runs locally on device.",
        visibleResult: "Today's cause list, pending tasks, and client overview appear immediately.",
        screenshot: "/assets/apps/advokosh/01_dashboard.png",
        sourceFile: "AdvoKoshSecurityVault.kt",
        edgeCase: "Falls back gracefully when StrongBox HSM is absent on older hardware (uses TEE).",
      },
      {
        id: "ak-2",
        title: "02 · Case & Client Trust Ledger",
        userAction: "Advocate logs hearing notes, court dates, and client retainer fees.",
        appLogic: "CaseRepository persists encrypted case timeline and schedules WorkManager reminders.",
        dataOp: "Encrypted Room write + local WorkManager alarm scheduling.",
        visibleResult: "Court board calendar and client ledger update offline.",
        screenshot: "/assets/apps/advokosh/02_cases_screen.png",
        sourceFile: "CaseRepository.kt",
        edgeCase: "Preserves court alarms across device reboots via BOOT_COMPLETED receiver.",
      },
      {
        id: "ak-3",
        title: "03 · Offline IPC ↔ BNS Statute Converter",
        userAction: "Advocate searches legacy IPC / CrPC / IEA section numbers.",
        appLogic: "Local indexed lookup maps IPC/CrPC/IEA sections to BNS/BNSS/BSA equivalents.",
        dataOp: "Bundled offline SQLite/map index — zero network latency.",
        visibleResult: "Mapped BNS section, offence summary, and limitation period display instantly.",
        screenshot: "/assets/apps/advokosh/08_bns_converter.png",
        sourceFile: "StatuteMapper.kt",
        edgeCase: "Handles repealed/merged sections with clear statutory transition notes.",
      },
    ],
  },
];

export const EVIDENCE_RECORDS: EvidenceRecord[] = [
  {
    id: "ev-paise",
    claim: "0 paise cumulative drift across 10,000 ₹19.99 additions",
    category: "Financial Arithmetic",
    description: "64-bit Long integer-paise math produces exact ₹1,99,900.00 whereas IEEE 754 float64 drifts.",
    source: "scripts/verify_sovereign_math.js + MoneyMath.kt",
    methodology: "Deterministic Node.js & JVM test suite summing 10,000 fixed-point entries.",
    appVersion: "Girvi / JewelBill Production",
    verificationDate: "2026-12-17",
    limitations: "Maximum single-ledger value bounded by 64-bit signed Long (~₹9.22 × 10^16).",
    status: "Verified",
  },
  {
    id: "ev-girvi-offline",
    claim: "Girvi operates 100% offline with zero INTERNET permission",
    category: "Offline Sovereignty",
    description: "AndroidManifest.xml omits android.permission.INTERNET; all persistence uses local Room SQLite.",
    source: "com.girvi.app AndroidManifest.xml & PledgeDao.kt",
    methodology: "Static manifest inspection and runtime airplane-mode verification.",
    appVersion: "com.girvi.app (Play Store)",
    verificationDate: "2026-12-08",
    limitations: "User-initiated backup sharing uses Android Storage Access Framework.",
    status: "Verified",
  },
  {
    id: "ev-sqlcipher",
    claim: "AdvoKosh encrypts local case databases with SQLCipher + Android Keystore",
    category: "Application Security",
    description: "AES-256 database encryption keyed from hardware-backed Android Keystore MasterKey.",
    source: "AdvoKoshSecurityVault.kt (com.vakalat.app)",
    methodology: "Code inspection of SupportFactory and MasterKeys configuration.",
    appVersion: "com.vakalat.app (Play Store)",
    verificationDate: "2026-12-08",
    limitations: "Hardware StrongBox availability depends on device OEM; falls back to TEE Keystore.",
    status: "Verified",
  },
  {
    id: "ev-thermal",
    claim: "JewelBill 58mm Bluetooth ESC/POS thermal receipt spool (~240ms)",
    category: "Hardware POS",
    description: "Direct Bluetooth SPP byte-stream print path without intermediate cloud PDF rendering.",
    source: "LiveProofSection.tsx + EscPosPrinter.java",
    methodology: "Browser timing simulation in portfolio; real-device latency varies by printer baud rate.",
    appVersion: "com.jewellery.invoice",
    verificationDate: "2026-12-08",
    limitations: "Portfolio interactive timer is simulated in-browser; physical printer latency depends on BT hardware.",
    status: "Simulated",
  },
  {
    id: "ev-projectra-rls",
    claim: "Projectra enforces multi-tenant isolation via Postgres RLS + WorkspaceContext",
    category: "Systems & Security",
    description: "Database Row-Level Security policies paired with server-side WorkspaceContext checks.",
    source: "D:\\Projectra\\database\\policies + services/api",
    methodology: "Architecture & pytest RLS policy test suite inspection.",
    appVersion: "Projectra v1.0",
    verificationDate: "2026-12-12",
    limitations: "Runs in local/Docker FastAPI + PostgreSQL 16 environment.",
    status: "Verified",
  },
  {
    id: "ev-nodemeld-sim",
    claim: "NodeMeld P2P task distribution & Kahn DAG scheduling",
    category: "Distributed Systems",
    description: "Nearby Connections P2P_CLUSTER + ECDH P-256 sockets with lease-safe task retries.",
    source: "NodeMeld repository + Constraint Lab simulator",
    methodology: "Discrete-event browser simulation for peer latency & task distribution.",
    appVersion: "NodeMeld Release APK",
    verificationDate: "2026-12-08",
    limitations: "Browser Constraint Lab models peer count and latency in simulation.",
    status: "Simulated",
  },
];

export const DECISION_EXHIBITS: DecisionExhibit[] = [
  {
    id: "offline-first",
    title: "Why Offline-First Local Persistence?",
    context: "Girvi & JewelBill run in basement shops, rural towns, and courtrooms with unreliable connectivity.",
    problem: "Cloud-only SaaS stalls on 2G/3G drops, leaks sensitive trade records, and charges recurring fees.",
    approaches: [
      { name: "Cloud REST + Cache", verdict: "Rejected: stalls writes during multi-hour outages and risks split-brain conflicts." },
      { name: "Offline-First Room WAL", verdict: "Selected: zero-latency local ACID commits with explicit encrypted backup." },
    ],
    decision: "Store all authoritative ledger state locally in Room SQLite WAL with zero mandatory cloud dependency.",
    implementation: "Room @Transaction DAOs paired with Android Storage Access Framework encrypted backups.",
    testing: "Verified transaction atomicity and airplane-mode operation across all 3 Play Store apps.",
    tradeOffs: "Requires explicit backup/restore UX instead of automatic silent multi-device cloud sync.",
    limitations: "Single-device primary ownership unless user restores a backup archive.",
    filename: "PledgeDao.kt",
    language: "kotlin",
    code: `@Dao
interface PledgeDao {
    @Query("SELECT * FROM pledges WHERE active = 1 ORDER BY updatedAt DESC")
    fun streamActive(): Flow<List<PledgeEntity>>

    @Transaction
    suspend fun recordPaymentAtomic(pledgeId: Long, payment: PaymentEntity) {
        insertPayment(payment)
        decrementOutstandingPaise(pledgeId, payment.amountPaise)
    }
}`,
    highlightLines: [6, 7, 8, 9],
  },
  {
    id: "integer-paise",
    title: "Why 64-Bit Integer Paise Instead of Double/Float?",
    context: "High-frequency retail billing and multi-year compound interest calculations.",
    problem: "IEEE 754 binary floating point cannot represent 0.10 or 19.99 exactly, causing silent rupee/paise drift.",
    approaches: [
      { name: "Double / Float64", verdict: "Rejected: accumulates fractional drift across repeated additions." },
      { name: "BigDecimal everywhere", verdict: "Heavy allocations on hot calculation loops." },
      { name: "@JvmInline Long Paise", verdict: "Selected: zero-allocation 64-bit integer exactness." },
    ],
    decision: "Represent all currency amounts as integer paise (₹1 = 100 paise) in 64-bit Long.",
    implementation: "Value class Paise(val amount: Long) with Math.addExact and half-up GST rounding.",
    testing: "Verified by scripts/verify_sovereign_math.js (7/7 assertions passing).",
    tradeOffs: "Must convert rupees × 100 at UI input boundaries.",
    limitations: "Sub-paise intermediate rates require explicit numerator/denominator scaling.",
    filename: "MoneyMath.kt",
    language: "kotlin",
    code: `@JvmInline
value class Paise(val amount: Long) {
    fun computeJewelleryGst(): Pair<Paise, Paise> {
        val halfRateNumerator = 15L // 1.5% = 15 / 1000
        val denominator = 1000L
        val halfGst = (amount * halfRateNumerator + (denominator / 2)) / denominator
        return Pair(Paise(halfGst), Paise(halfGst))
    }
}`,
    highlightLines: [4, 5, 6, 7],
  },
  {
    id: "encryption-vault",
    title: "How AdvoKosh Secures Case Diaries at Rest",
    context: "Advocates store confidential client pleadings, evidence, and fee ledgers on mobile.",
    problem: "Plaintext SQLite files in app storage can be extracted on rooted devices or misconfigured backups.",
    approaches: [
      { name: "Plaintext Room + App Lock PIN", verdict: "Rejected: UI lock alone does not encrypt underlying SQLite pages." },
      { name: "SQLCipher + Android Keystore", verdict: "Selected: full-database AES-256 encryption keyed from hardware." },
    ],
    decision: "Derive and store database passphrases via Android Keystore MasterKey feeding SQLCipher SupportFactory.",
    implementation: "AdvoKoshSecurityVault initializes AES256_GCM MasterKey and attaches SQLCipher hook.",
    testing: "Verified encrypted database file header is unreadable without Keystore key.",
    tradeOffs: "Slightly slower cold DB open (~20–40ms KDF setup) in exchange for at-rest confidentiality.",
    limitations: "Keystore keys cannot be migrated across devices without explicit user backup export.",
    filename: "AdvoKoshSecurityVault.kt",
    language: "kotlin",
    code: `package com.vakalat.app.security

object SecurityVault {
    fun createSupportFactory(context: Context): SupportFactory {
        val masterKeyAlias = MasterKeys.getOrCreate(MasterKeys.AES256_GCM_SPEC)
        val passPhraseBytes = KeyStoreManager.getOrCreateDatabasePassphrase(context, masterKeyAlias)
        return SupportFactory(passPhraseBytes)
    }
}`,
    highlightLines: [5, 6, 7],
  },
];

export const RELEASE_LINEAGE: ReleaseEntry[] = [
  {
    appId: "girvi",
    appName: "Girvi (गिरवी)",
    accent: "#F0A35D",
    version: "Production Release",
    date: "Apr 2025 - Present",
    summary: "Published on Google Play (com.girvi.app) for Indian pawn & girvi ledgers.",
    changes: [
      "Zero network permissions (no android.permission.INTERNET)",
      "64-bit integer paise simple & compound interest engines",
      "Nayi Bahi annual rollover and CameraX collateral photo records",
    ],
    sourceRef: "com.girvi.app",
    playUrl: "https://play.google.com/store/apps/details?id=com.girvi.app",
  },
  {
    appId: "jewelbill",
    appName: "JewelBill",
    accent: "#D6B56E",
    version: "Production Release",
    date: "Aug 2025 - Present",
    summary: "Published on Google Play (com.jewellery.invoice) for jewellery retail & workshop POS.",
    changes: [
      "HSN 7113 3% split GST (1.5% CGST + 1.5% SGST) half-up paise math",
      "Bluetooth SPP ESC/POS 58mm receipt & PDF tax invoice export",
      "Karigar workshop, refinery melting, repair orders, and daybook modules",
    ],
    sourceRef: "com.jewellery.invoice",
    playUrl: "https://play.google.com/store/apps/details?id=com.jewellery.invoice",
  },
  {
    appId: "advokosh",
    appName: "AdvoKosh (एडवोकोश)",
    accent: "#79A9ED",
    version: "Production Release",
    date: "Nov 2025 - Present",
    summary: "Published on Google Play (com.vakalat.app) for advocate chambers & legal practice.",
    changes: [
      "SQLCipher AES-256 database encryption via Android Keystore",
      "Offline IPC <-> BNS, CrPC <-> BNSS, and IEA <-> BSA converter",
      "WorkManager court alarms, limitation calculator, and client trust ledger",
    ],
    sourceRef: "com.vakalat.app",
    playUrl: "https://play.google.com/store/apps/details?id=com.vakalat.app",
  },
  {
    appId: "projectra",
    appName: "Projectra",
    accent: "#39D0BD",
    version: "v1.0",
    date: "2026 - Present",
    summary: "Personal Developer Operating System monorepo (Next.js + FastAPI + pgvector + VS Code).",
    changes: [
      "4-layer memory graph & deterministic Resume Project state reconstruction",
      "Read-only GitHub App HMAC webhook ingestion & Celery/Redis workers",
      "PostgreSQL 16 Row-Level Security (RLS) + VS Code companion extension",
    ],
    sourceRef: "github.com/Vaidik04/Projectra",
  },
];
