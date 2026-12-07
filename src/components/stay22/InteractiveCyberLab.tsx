"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldAlert,
  ShieldCheck,
  Search,
  Sparkles,
  Crosshair,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Globe,
  Lock,
  Layers,
  Play,
  FileCode2,
  Radio,
} from "lucide-react";
import { DataFlowGlobe3D, type GlobeDestination } from "./DataFlowGlobe3D";

type LabMode = "malware" | "osint" | "llm" | "vapt";

interface SampleApp {
  id: string;
  filename: string;
  platform: string;
  size: string;
  riskScore: number;
  verdict: "CRITICAL EXFILTRATION" | "HIGH RISK" | "VERIFIED CLEAN";
  verdictTone: "critical" | "warning" | "safe";
  summary: string;
  staticFindings: Array<{ tag: string; detail: string }>;
  dynamicFindings: Array<{ endpoint: string; location: string; payload: string }>;
  destinations: GlobeDestination[];
}

const SAMPLE_APPS: SampleApp[] = [
  {
    id: "quickloan",
    filename: "QuickLoan_v3.4.apk",
    platform: "Android APK",
    size: "14.2 MB",
    riskScore: 94,
    verdict: "CRITICAL EXFILTRATION",
    verdictTone: "critical",
    summary: "Hidden DEX payload harvests SMS OTPs and contacts, exfiltrating encrypted batches offshore.",
    staticFindings: [
      { tag: "PERM", detail: "Requests READ_SMS + BIND_ACCESSIBILITY_SERVICE outside loan scope" },
      { tag: "DEX", detail: "XOR-packed secondary loader hidden in /assets/font_cfg.bin" },
      { tag: "KEY", detail: "Hardcoded AES-256 key & raw IP endpoint inside libsync.so" },
    ],
    dynamicFindings: [
      { endpoint: "185.220.xx.41:8443", location: "Moscow, RU", payload: "SMS OTP + Contacts" },
      { endpoint: "api.trk-shadow[.]hk", location: "Hong Kong", payload: "IMEI + App List" },
      { endpoint: "sdk.ad-harvest[.]sg", location: "Singapore", payload: "Background GPS" },
    ],
    destinations: [
      { label: "185.220.xx.41", country: "Moscow", lat: 55.7558, lng: 37.6173, severity: "critical", dataType: "SMS OTP" },
      { label: "trk-shadow.hk", country: "Hong Kong", lat: 22.3193, lng: 114.1694, severity: "critical", dataType: "IMEI" },
      { label: "ad-harvest.sg", country: "Singapore", lat: 1.3521, lng: 103.8198, severity: "warning", dataType: "GPS" },
    ],
  },
  {
    id: "chatplus",
    filename: "ChatPlus_Mod.apk",
    platform: "Android APK",
    size: "28.6 MB",
    riskScore: 76,
    verdict: "HIGH RISK",
    verdictTone: "warning",
    summary: "Repackaged chat app embeds a rogue SDK silently mirroring clipboard buffers and session metadata.",
    staticFindings: [
      { tag: "SIGN", detail: "Self-signed debug certificate mismatch vs. official publisher" },
      { tag: "HOOK", detail: "Persistent ClipboardListener registered on BOOT_COMPLETED" },
      { tag: "SDK", detail: "Undocumented tracker library bundled in com.ext.metrics" },
    ],
    dynamicFindings: [
      { endpoint: "edge-sync[.]de", location: "Frankfurt, DE", payload: "Clipboard Buffer" },
      { endpoint: "metrics-relay[.]us", location: "Ashburn, US", payload: "Session Token" },
    ],
    destinations: [
      { label: "edge-sync.de", country: "Frankfurt", lat: 50.1109, lng: 8.6821, severity: "critical", dataType: "Clipboard" },
      { label: "metrics-relay.us", country: "Ashburn", lat: 39.0438, lng: -77.4875, severity: "warning", dataType: "Session" },
    ],
  },
  {
    id: "vaultpay",
    filename: "VaultPay_Official.ipa",
    platform: "iOS IPA",
    size: "19.8 MB",
    riskScore: 12,
    verdict: "VERIFIED CLEAN",
    verdictTone: "safe",
    summary: "Strict TLS cert pinning enforced. Zero hidden SDKs, 100% regional Indian API residency.",
    staticFindings: [
      { tag: "TLS", detail: "SHA-256 public key pinning verified across all production hosts" },
      { tag: "PERM", detail: "Minimal camera-only entitlement tied to QR scan flow" },
      { tag: "BIN", detail: "Clean Mach-O symbols, zero dynamic loaders or hardcoded secrets" },
    ],
    dynamicFindings: [
      { endpoint: "api.vaultpay.in", location: "Mumbai, IN", payload: "Encrypted Auth API" },
      { endpoint: "vault-dr.vaultpay.in", location: "Bengaluru, IN", payload: "Signed Ledger Sync" },
    ],
    destinations: [
      { label: "api.vaultpay.in", country: "Mumbai", lat: 19.076, lng: 72.8777, severity: "safe", dataType: "Auth API" },
      { label: "vault-dr.vaultpay.in", country: "Bengaluru", lat: 12.9716, lng: 77.5946, severity: "safe", dataType: "DR Sync" },
    ],
  },
];

interface OsintNode {
  id: string;
  label: string;
  category: string;
  x: number;
  y: number;
  confidence: string;
  findings: string[];
}

interface OsintSeed {
  id: string;
  query: string;
  label: string;
  nodes: OsintNode[];
}

const OSINT_SEEDS: OsintSeed[] = [
  {
    id: "handle",
    query: "@arjun_vortex99",
    label: "Username Seed",
    nodes: [
      {
        id: "social",
        label: "Linked Profiles",
        category: "Social Footprint",
        x: 20,
        y: 22,
        confidence: "98%",
        findings: [
          "Identical handle across GitHub, Telegram channel & 2 public forums",
          "Avatar perceptual hash matched secondary alias @vortex_dev_in",
          "Active posting cadence concentrated between 19:00 – 02:30 IST",
        ],
      },
      {
        id: "domain",
        label: "Domain & DNS",
        category: "Infrastructure",
        x: 80,
        y: 22,
        confidence: "94%",
        findings: [
          "Registrant email reused on fastpay-verify[.]xyz (42 days old)",
          "Shared nameserver cluster with 3 suspected clone domains",
          "SSL SAN log exposes staging host dev.fastpay-verify[.]xyz",
        ],
      },
      {
        id: "email",
        label: "Email & Exposure",
        category: "Breach Correlation",
        x: 82,
        y: 76,
        confidence: "91%",
        findings: [
          "Resolved recovery email a.vortex99@proton[.]me from commit headers",
          "Historical exposure matched to earlier public forum dump",
          "Gravatar hash linked to personal portfolio metadata",
        ],
      },
      {
        id: "assoc",
        label: "Entity Links",
        category: "Network Graph",
        x: 50,
        y: 86,
        confidence: "89%",
        findings: [
          "2 recurring co-admins on public Telegram escrow group",
          "Shared USDT deposit wallet cited in open scam tracker",
          "Cross-referenced merchant listing with matching prefix",
        ],
      },
      {
        id: "geo",
        label: "Geo Signals",
        category: "Location Trail",
        x: 18,
        y: 74,
        confidence: "87%",
        findings: [
          "Timezone & upload metadata aligns consistently to North India",
          "Regional ISP ASN observed in historical paste logs",
          "Compiled into court-ready structured PDF intelligence brief",
        ],
      },
    ],
  },
  {
    id: "domain-seed",
    query: "meridian-shell[.]io",
    label: "Domain Seed",
    nodes: [
      {
        id: "social",
        label: "Executive Trail",
        category: "Corporate OSINT",
        x: 20,
        y: 22,
        confidence: "96%",
        findings: [
          "3 leadership profiles use reused stock imagery flagged by reverse lookup",
          "Company bio copied verbatim from dissolved shell registry",
          "Zero verified employee footprint outside marketing handles",
        ],
      },
      {
        id: "domain",
        label: "Hosting Pivot",
        category: "Infrastructure",
        x: 80,
        y: 22,
        confidence: "99%",
        findings: [
          "Passive DNS resolves to shared VPS range 194.87.xx.0/24",
          "Favicon hash (mmh3) matched across 7 active phishing clones",
          "Missing DMARC/SPF with active outbound SMTP relay",
        ],
      },
      {
        id: "email",
        label: "WHOIS & Certs",
        category: "Registry Intel",
        x: 82,
        y: 76,
        confidence: "92%",
        findings: [
          "Certificate Transparency lists 14 wildcard subdomains this quarter",
          "Registrar privacy proxy linked to prior fraud cluster",
          "Archived snapshots show sudden site pivot 18 days ago",
        ],
      },
      {
        id: "assoc",
        label: "Payment Rail",
        category: "Financial Clues",
        x: 50,
        y: 86,
        confidence: "90%",
        findings: [
          "Checkout script forwards merchant ID to offshore aggregator",
          "2 linked crypto payout addresses clustered on public ledgers",
          "Support phone shared across 3 unrelated storefronts",
        ],
      },
      {
        id: "geo",
        label: "Jurisdiction",
        category: "Compliance",
        x: 18,
        y: 74,
        confidence: "95%",
        findings: [
          "Listed address matches virtual mail-drop shared by 400+ entities",
          "No active corporate registry filing in claimed jurisdiction",
          "Exportable as structured dossier for fraud & legal review",
        ],
      },
    ],
  },
];

interface AutomationPreset {
  id: string;
  label: string;
  problem: string;
  manualTime: string;
  autoTime: string;
  stages: Array<{ title: string; detail: string }>;
}

const LLM_PRESETS: AutomationPreset[] = [
  {
    id: "soc-triage",
    label: "SOC Alert Triage",
    problem: "Manually triaging 400+ daily security alerts and writing incident summaries",
    manualTime: "6.5 hrs / day",
    autoTime: "18 sec",
    stages: [
      { title: "Ingest", detail: "Streams SIEM alerts, logs & IOC context via webhook" },
      { title: "Private LLM", detail: "Filters false positives & correlates root cause privately" },
      { title: "Tool Action", detail: "Enriches IOCs & updates Jira / Slack tickets automatically" },
      { title: "Verified Output", detail: "Delivers prioritized brief ready for analyst sign-off" },
    ],
  },
  {
    id: "pdf-extract",
    label: "Document & KYC Audits",
    problem: "Reviewing 200+ vendor PDFs, contracts, and compliance questionnaires weekly",
    manualTime: "14 hrs / week",
    autoTime: "42 sec",
    stages: [
      { title: "Ingest", detail: "Parses scanned PDFs, tables & multi-page attachments" },
      { title: "Private LLM", detail: "Flags missing policy controls & risk clauses" },
      { title: "Tool Action", detail: "Validates extracted fields against internal ERP schema" },
      { title: "Verified Output", detail: "Exports clean JSON, tracker sheet & executive brief" },
    ],
  },
  {
    id: "report-gen",
    label: "Case & Audit Reports",
    problem: "Turning raw forensic notes & logs into clean client-ready investigation reports",
    manualTime: "8 hrs / case",
    autoTime: "24 sec",
    stages: [
      { title: "Ingest", detail: "Reads raw evidence notes, screenshots & tool logs" },
      { title: "Private LLM", detail: "Builds chronological timeline & executive findings" },
      { title: "Tool Action", detail: "Cross-checks citations & attaches verifiable evidence IDs" },
      { title: "Verified Output", detail: "Generates polished branded PDF summary on demand" },
    ],
  },
];

export function InteractiveCyberLab() {
  const [activeMode, setActiveMode] = useState<LabMode>("malware");
  const [selectedApp, setSelectedApp] = useState<SampleApp>(SAMPLE_APPS[0]);
  const [isScanningApp, setIsScanningApp] = useState(false);
  const [malwareLayer, setMalwareLayer] = useState<"both" | "static" | "dynamic">("both");

  const [selectedSeed, setSelectedSeed] = useState<OsintSeed>(OSINT_SEEDS[0]);
  const [selectedNodeId, setSelectedNodeId] = useState<string>("social");

  const [selectedPreset, setSelectedPreset] = useState<AutomationPreset>(LLM_PRESETS[0]);
  const [customProblem, setCustomProblem] = useState<string>("");
  const [activeProblemText, setActiveProblemText] = useState<string>(LLM_PRESETS[0].problem);
  const [llmStep, setLlmStep] = useState<number>(3);

  const [vaptView, setVaptView] = useState<"scanner" | "manual" | "remediated">("manual");

  useEffect(() => {
    const onSelectLab = (event: Event) => {
      const custom = event as CustomEvent<{ mode?: LabMode }>;
      if (custom.detail?.mode) {
        setActiveMode(custom.detail.mode);
      }
    };
    window.addEventListener("rootsight:select-lab", onSelectLab);
    return () => window.removeEventListener("rootsight:select-lab", onSelectLab);
  }, []);

  const handleSelectApp = (app: SampleApp) => {
    setSelectedApp(app);
    setIsScanningApp(true);
    window.setTimeout(() => setIsScanningApp(false), 850);
  };

  const handleSelectSeed = (seed: OsintSeed) => {
    setSelectedSeed(seed);
    setSelectedNodeId(seed.nodes[0].id);
  };

  const runLlmAnimation = (problemText: string) => {
    setActiveProblemText(problemText);
    setLlmStep(0);
  };

  useEffect(() => {
    if (activeMode !== "llm") return;
    if (llmStep >= 3) return;
    const t = window.setTimeout(() => setLlmStep((s) => s + 1), 380);
    return () => window.clearTimeout(t);
  }, [llmStep, activeMode]);

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = customProblem.trim();
    if (!cleaned) return;
    runLlmAnimation(cleaned);
  };

  const prefillContactAndScroll = (service: string, message: string) => {
    window.dispatchEvent(
      new CustomEvent("rootsight:prefill-contact", {
        detail: { service, message },
      })
    );
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const activeOsintNode =
    selectedSeed.nodes.find((n) => n.id === selectedNodeId) || selectedSeed.nodes[0];

  return (
    <section
      id="live-lab"
      className="pt-24 pb-12 md:pt-24 md:pb-14 bg-[#201c1c] text-[#f2e4d8] border-b border-white/10 relative z-20 overflow-hidden scroll-mt-0"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage: "radial-gradient(#f2e4d8 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      <div className="rs-lab-scan" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 relative z-10">
        {/* Compact Single-Row Header */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-5">
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <h2
              className="rs-scroll-heading font-heading text-3xl sm:text-4xl lg:text-[2.65rem] font-normal leading-none tracking-tight text-white"
              style={{ fontFamily: "'Exposure', Georgia, serif" }}
            >
              Interactive lab
            </h2>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-mono uppercase tracking-wider text-[#ffb200]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ffb200] animate-pulse" />
              Sample data
            </span>
          </div>

          {/* Compact 4-Tab Pill Switcher */}
          <div className="inline-flex flex-wrap gap-1.5 p-1 rounded-2xl bg-white/[0.04] border border-white/10 self-start lg:self-auto">
            {[
              { id: "malware" as LabMode, label: "Malware Lab", icon: ShieldAlert },
              { id: "osint" as LabMode, label: "OSINT Graph", icon: Search },
              { id: "llm" as LabMode, label: "LLM Automation", icon: Sparkles },
              { id: "vapt" as LabMode, label: "VAPT X-Ray", icon: Crosshair },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = activeMode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveMode(tab.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                    active
                      ? "bg-[#ffb200] text-[#201c1c] shadow-sm"
                      : "text-[#f2e4d8]/75 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Compact Single-Screen Interactive Console */}
        <div className="rounded-[26px] bg-[#161313] border border-white/10 p-4 sm:p-5 lg:p-6 shadow-2xl">
          <AnimatePresence mode="wait">
            {/* ============================================================
                TAB 1: MALWARE ANALYZER + REAL 3D CONTINENTAL EARTH GLOBE
                ============================================================ */}
            {activeMode === "malware" && (
              <motion.div
                key="malware"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="grid lg:grid-cols-12 gap-5 items-stretch"
              >
                {/* Left 7 cols */}
                <div className="lg:col-span-7 flex flex-col justify-between gap-3.5">
                  {/* Sample App Picker */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider">
                      <span className="text-[#f2e4d8]/55">01 / Select app binary</span>
                      <span className="text-[#ffb200]">
                        {isScanningApp ? "SCANNING STATIC + DYNAMIC..." : "VERDICT READY"}
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      {SAMPLE_APPS.map((app) => {
                        const selected = app.id === selectedApp.id;
                        return (
                          <button
                            key={app.id}
                            type="button"
                            onClick={() => handleSelectApp(app)}
                            className={`p-2.5 sm:p-3 rounded-xl border text-left transition-all cursor-pointer ${
                              selected
                                ? "bg-[#ffb200]/15 border-[#ffb200] text-white"
                                : "bg-white/[0.03] border-white/10 text-[#f2e4d8]/75 hover:border-white/25"
                            }`}
                          >
                            <div className="flex items-center justify-between gap-1 mb-0.5">
                              <span className="text-[9px] font-mono uppercase opacity-65 truncate">
                                {app.platform}
                              </span>
                              <span
                                className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                                  app.verdictTone === "critical"
                                    ? "bg-[#ff4d4f]"
                                    : app.verdictTone === "warning"
                                    ? "bg-[#ffb200]"
                                    : "bg-[#10b981]"
                                }`}
                              />
                            </div>
                            <div className="font-bold text-xs truncate">{app.filename}</div>
                            <div className="text-[10px] opacity-55">{app.size}</div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Compact Risk Verdict Strip */}
                  <div className="px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-between gap-4">
                    <div className="space-y-0.5 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase ${
                            selectedApp.verdictTone === "critical"
                              ? "bg-[#ff4d4f]/20 text-[#ff8780]"
                              : selectedApp.verdictTone === "warning"
                              ? "bg-[#ffb200]/20 text-[#ffb200]"
                              : "bg-[#10b981]/20 text-[#34d399]"
                          }`}
                        >
                          {selectedApp.verdict}
                        </span>
                        <span className="text-[11px] font-mono text-white/50 truncate">
                          {selectedApp.filename}
                        </span>
                      </div>
                      <p className="text-xs text-[#f2e4d8]/80 leading-snug line-clamp-2">
                        {selectedApp.summary}
                      </p>
                    </div>

                    <div className="text-right shrink-0 pl-2 border-l border-white/10">
                      <div className="text-[9px] font-mono uppercase text-white/45">Risk</div>
                      <div
                        className={`font-heading text-2xl sm:text-3xl leading-none ${
                          selectedApp.verdictTone === "critical"
                            ? "text-[#ff8780]"
                            : selectedApp.verdictTone === "warning"
                            ? "text-[#ffb200]"
                            : "text-[#34d399]"
                        }`}
                        style={{ fontFamily: "'Exposure', Georgia, serif" }}
                      >
                        {selectedApp.riskScore}
                        <span className="text-xs text-white/40">/100</span>
                      </div>
                    </div>
                  </div>

                  {/* Compact Inspection Breakdown */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-[#f2e4d8]/55">
                        02 / Inspection Breakdown
                      </span>
                      <div className="inline-flex rounded-full bg-white/5 p-0.5 border border-white/10 text-[10px] font-bold">
                        {(["both", "static", "dynamic"] as const).map((layer) => (
                          <button
                            key={layer}
                            type="button"
                            onClick={() => setMalwareLayer(layer)}
                            className={`px-2.5 py-0.5 rounded-full capitalize transition-colors cursor-pointer ${
                              malwareLayer === layer
                                ? "bg-[#f2e4d8] text-[#201c1c]"
                                : "text-white/65 hover:text-white"
                            }`}
                          >
                            {layer === "both" ? "Static + Dynamic" : `${layer}`}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-2.5">
                      {(malwareLayer === "both" || malwareLayer === "static") && (
                        <div className={`p-3 rounded-xl bg-white/[0.025] border border-white/10 space-y-1.5 ${malwareLayer === "static" ? "sm:col-span-2" : ""}`}>
                          <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#ffb200]">
                            <FileCode2 className="w-3.5 h-3.5" />
                            <span>Static Analysis</span>
                          </div>
                          {selectedApp.staticFindings.map((f, i) => (
                            <div key={i} className="text-[11px] leading-snug text-[#f2e4d8]/80 border-t border-white/5 pt-1.5 first:border-0 first:pt-0">
                              <span className="font-mono text-[9px] uppercase text-white/45 mr-1.5">
                                [{f.tag}]
                              </span>
                              {f.detail}
                            </div>
                          ))}
                        </div>
                      )}

                      {(malwareLayer === "both" || malwareLayer === "dynamic") && (
                        <div className={`p-3 rounded-xl bg-white/[0.025] border border-white/10 space-y-1.5 ${malwareLayer === "dynamic" ? "sm:col-span-2" : ""}`}>
                          <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#ffb200]">
                            <Radio className="w-3.5 h-3.5" />
                            <span>Dynamic (Where Data Goes)</span>
                          </div>
                          {selectedApp.dynamicFindings.map((d, i) => (
                            <div key={i} className="text-[11px] leading-snug border-t border-white/5 pt-1.5 first:border-0 first:pt-0">
                              <div className="flex items-center justify-between gap-2">
                                <span className="font-mono text-white font-semibold truncate">
                                  {d.endpoint}
                                </span>
                                <span className="text-[9px] font-mono text-white/45 shrink-0">
                                  {d.location}
                                </span>
                              </div>
                              <div className="text-[10px] text-[#f2e4d8]/65">
                                Payload: <span className="text-[#f2e4d8]/90">{d.payload}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-0.5">
                    <span className="text-[11px] text-white/55">
                      Scan your own APK, IPA, or enterprise app.
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        prefillContactAndScroll(
                          "Malware Analyzer",
                          "We'd like a live Static + Dynamic Malware Analyzer demo to inspect where our apps send data."
                        )
                      }
                      className="stay22-btn-yellow inline-flex items-center gap-1.5 text-xs py-2 px-4 cursor-pointer"
                    >
                      <span>Test With Your App</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Right 5 cols: Balanced Full-Frame 3D Earth Globe */}
                <div className="lg:col-span-5 rounded-[20px] bg-[#0f0d0d] border border-white/10 overflow-hidden h-[360px] sm:h-[400px] lg:h-[430px]">
                  <DataFlowGlobe3D
                    destinations={selectedApp.destinations}
                    scanning={isScanningApp}
                  />
                </div>
              </motion.div>
            )}

            {/* ============================================================
                TAB 2: OSINT PIPELINE INTERACTIVE ENTITY GRAPH
                ============================================================ */}
            {activeMode === "osint" && (
              <motion.div
                key="osint"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="grid lg:grid-cols-12 gap-5 items-stretch"
              >
                <div className="lg:col-span-7 flex flex-col gap-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#f2e4d8]/55">
                      Select an investigative seed &amp; click any node
                    </span>
                    <div className="flex gap-2">
                      {OSINT_SEEDS.map((seed) => {
                        const active = seed.id === selectedSeed.id;
                        return (
                          <button
                            key={seed.id}
                            type="button"
                            onClick={() => handleSelectSeed(seed)}
                            className={`px-3 py-1 rounded-full text-[11px] font-mono transition-all cursor-pointer border ${
                              active
                                ? "bg-[#ffb200] text-[#201c1c] border-[#ffb200] font-bold"
                                : "bg-white/5 text-white/75 border-white/10 hover:border-white/30"
                            }`}
                          >
                            {seed.query}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="relative w-full h-[330px] sm:h-[365px] rounded-[20px] bg-[#0f0d0d] border border-white/10 overflow-hidden">
                    <svg
                      viewBox="0 0 100 100"
                      preserveAspectRatio="none"
                      className="absolute inset-0 w-full h-full pointer-events-none"
                    >
                      {selectedSeed.nodes.map((node) => {
                        const isSelected = node.id === activeOsintNode.id;
                        return (
                          <motion.line
                            key={`${selectedSeed.id}-${node.id}`}
                            x1="50"
                            y1="50"
                            x2={node.x}
                            y2={node.y}
                            stroke={isSelected ? "#ffb200" : "rgba(242,228,216,0.22)"}
                            strokeWidth={isSelected ? "0.65" : "0.35"}
                            strokeDasharray={isSelected ? "0" : "1.5 1.5"}
                            initial={{ pathLength: 0, opacity: 0 }}
                            animate={{ pathLength: 1, opacity: 1 }}
                            transition={{ duration: 0.45 }}
                          />
                        );
                      })}
                    </svg>

                    <div
                      className="absolute -translate-x-1/2 -translate-y-1/2 z-10 px-3.5 py-2 rounded-xl bg-[#ffb200] text-[#201c1c] shadow-xl text-center"
                      style={{ left: "50%", top: "50%" }}
                    >
                      <div className="text-[9px] font-mono uppercase opacity-75">
                        {selectedSeed.label}
                      </div>
                      <div className="text-xs font-extrabold font-mono whitespace-nowrap">
                        {selectedSeed.query}
                      </div>
                    </div>

                    {selectedSeed.nodes.map((node, idx) => {
                      const isSelected = node.id === activeOsintNode.id;
                      return (
                        <motion.button
                          key={`${selectedSeed.id}-${node.id}`}
                          type="button"
                          onClick={() => setSelectedNodeId(node.id)}
                          initial={{ scale: 0.75, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ delay: idx * 0.05, type: "spring", stiffness: 260, damping: 20 }}
                          className={`absolute -translate-x-1/2 -translate-y-1/2 z-10 px-2.5 py-1.5 rounded-xl border text-left transition-all cursor-pointer ${
                            isSelected
                              ? "bg-[#f2e4d8] text-[#201c1c] border-[#ffb200] shadow-lg scale-105"
                              : "bg-[#1c1818] text-[#f2e4d8] border-white/15 hover:border-[#ffb200]/70"
                          }`}
                          style={{ left: `${node.x}%`, top: `${node.y}%` }}
                        >
                          <div className="text-[11px] font-bold whitespace-nowrap">{node.label}</div>
                          <div className={`text-[9px] font-mono ${isSelected ? "text-[#201c1c]/70" : "text-[#ffb200]"}`}>
                            {node.confidence} match
                          </div>
                        </motion.button>
                      );
                    })}
                  </div>
                </div>

                <div className="lg:col-span-5 rounded-[20px] bg-white/[0.03] border border-white/10 p-5 flex flex-col justify-between gap-4">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-white/10 pb-3">
                      <div>
                        <span className="text-[10px] font-mono uppercase tracking-widest text-[#ffb200]">
                          {activeOsintNode.category}
                        </span>
                        <h3
                          className="font-heading text-2xl text-white mt-0.5"
                          style={{ fontFamily: "'Exposure', Georgia, serif" }}
                        >
                          {activeOsintNode.label}
                        </h3>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#10b981]/15 text-[#34d399] text-[10px] font-mono font-bold">
                        {activeOsintNode.confidence} MATCH
                      </span>
                    </div>

                    <div className="space-y-2.5">
                      {activeOsintNode.findings.map((finding, idx) => (
                        <div
                          key={idx}
                          className="p-3 rounded-xl bg-[#0f0d0d] border border-white/10 flex items-start gap-2 text-xs text-[#f2e4d8]/85 leading-snug"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#ffb200] shrink-0 mt-0.5" />
                          <span>{finding}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-3">
                    <span className="text-[11px] text-white/55">Automated multi-source OSINT.</span>
                    <button
                      type="button"
                      onClick={() =>
                        prefillContactAndScroll(
                          "OSINT Pipeline",
                          "We want to see a live walkthrough of the Rootsight OSINT Investigation Pipeline."
                        )
                      }
                      className="stay22-btn-yellow inline-flex items-center gap-1.5 text-xs py-2 px-4 cursor-pointer"
                    >
                      <span>Request Access</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* ============================================================
                TAB 3: CUSTOM LLM AUTOMATION ("GIVE US YOUR PROBLEM")
                ============================================================ */}
            {activeMode === "llm" && (
              <motion.div
                key="llm"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="space-y-5"
              >
                <div className="grid lg:grid-cols-12 gap-4 items-center">
                  <div className="lg:col-span-6 flex flex-wrap gap-2">
                    {LLM_PRESETS.map((preset) => {
                      const active =
                        selectedPreset.id === preset.id &&
                        activeProblemText === preset.problem;
                      return (
                        <button
                          key={preset.id}
                          type="button"
                          onClick={() => {
                            setSelectedPreset(preset);
                            setCustomProblem("");
                            runLlmAnimation(preset.problem);
                          }}
                          className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                            active
                              ? "bg-[#ffb200] text-[#201c1c] border-[#ffb200]"
                              : "bg-white/5 text-white/80 border-white/10 hover:border-white/30"
                          }`}
                        >
                          {preset.label}
                        </button>
                      );
                    })}
                  </div>

                  <form onSubmit={handleCustomSubmit} className="lg:col-span-6 flex gap-2">
                    <input
                      type="text"
                      value={customProblem}
                      onChange={(e) => setCustomProblem(e.target.value)}
                      placeholder="Type your own workflow problem to simulate..."
                      className="flex-1 bg-[#0f0d0d] border border-white/15 rounded-full px-4 py-2.5 text-xs text-white placeholder:text-white/40 focus:outline-none focus:border-[#ffb200]"
                    />
                    <button
                      type="submit"
                      className="stay22-btn-yellow inline-flex items-center gap-1.5 text-xs py-2 px-4 shrink-0 cursor-pointer"
                    >
                      <Play className="w-3 h-3 fill-current" />
                      <span>Simulate</span>
                    </button>
                  </form>
                </div>

                <div className="px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <div className="text-xs text-[#f2e4d8]/90">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#ffb200] mr-2">
                      PROBLEM:
                    </span>
                    <span className="font-medium">&ldquo;{activeProblemText}&rdquo;</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs font-mono shrink-0">
                    <span className="text-white/50 line-through">{selectedPreset.manualTime}</span>
                    <span className="text-[#34d399] font-bold">→ {selectedPreset.autoTime}</span>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                  {selectedPreset.stages.map((stage, idx) => {
                    const reached = llmStep >= idx;
                    return (
                      <motion.div
                        key={`${activeProblemText}-${idx}`}
                        initial={{ opacity: 0.35, y: 6 }}
                        animate={{ opacity: reached ? 1 : 0.35, y: reached ? 0 : 6 }}
                        transition={{ duration: 0.28 }}
                        className={`p-4 rounded-2xl border transition-colors ${
                          reached
                            ? "bg-[#0f0d0d] border-[#ffb200]/50"
                            : "bg-white/[0.02] border-white/10"
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-[10px] font-mono text-[#ffb200]">0{idx + 1}</span>
                          <span className={`w-1.5 h-1.5 rounded-full ${reached ? "bg-[#34d399]" : "bg-white/20"}`} />
                        </div>
                        <div className="font-bold text-sm text-white mb-1">{stage.title}</div>
                        <p className="text-xs text-[#f2e4d8]/75 leading-snug">{stage.detail}</p>
                      </motion.div>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/10">
                  <div className="flex items-center gap-2 text-xs text-white/65">
                    <Lock className="w-3.5 h-3.5 text-[#ffb200]" />
                    <span>Deploys on private cloud or on-prem — zero data training leakage.</span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      prefillContactAndScroll(
                        "LLM Automation",
                        `We want Rootsight to automate this workflow using LLMs: "${activeProblemText}"`
                      )
                    }
                    className="stay22-btn-yellow inline-flex items-center gap-1.5 text-xs py-2 px-4 cursor-pointer"
                  >
                    <span>Automate This For Us</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* ============================================================
                TAB 4: VAPT ATTACK-PATH X-RAY
                ============================================================ */}
            {activeMode === "vapt" && (
              <motion.div
                key="vapt"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="space-y-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#f2e4d8]/55">
                    Compare generic scanners vs. Rootsight Manual VAPT
                  </span>

                  <div className="inline-flex rounded-full bg-white/5 p-1 border border-white/10 text-xs font-bold">
                    <button
                      type="button"
                      onClick={() => setVaptView("scanner")}
                      className={`px-3.5 py-1 rounded-full transition-colors cursor-pointer ${
                        vaptView === "scanner"
                          ? "bg-white text-[#201c1c]"
                          : "text-white/70 hover:text-white"
                      }`}
                    >
                      Auto Scanner
                    </button>
                    <button
                      type="button"
                      onClick={() => setVaptView("manual")}
                      className={`px-3.5 py-1 rounded-full transition-colors cursor-pointer ${
                        vaptView === "manual"
                          ? "bg-[#ff4d4f] text-white"
                          : "text-white/70 hover:text-white"
                      }`}
                    >
                      Manual VAPT
                    </button>
                    <button
                      type="button"
                      onClick={() => setVaptView("remediated")}
                      className={`px-3.5 py-1 rounded-full transition-colors cursor-pointer ${
                        vaptView === "remediated"
                          ? "bg-[#10b981] text-[#110f0f]"
                          : "text-white/70 hover:text-white"
                      }`}
                    >
                      Remediated
                    </button>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                  {[
                    {
                      icon: Globe,
                      layer: "01 • Client",
                      title: "Web & Mobile App",
                      scanner: "SSL grade A • No XSS",
                      manual: "Exposed staging API & weak cert check",
                      remediated: "Strict TLS pinning & hardened client",
                    },
                    {
                      icon: Layers,
                      layer: "02 • Gateway",
                      title: "REST / GraphQL",
                      scanner: "Rate limit present • OK",
                      manual: "IDOR on /v2/invoices leaks tenant IDs",
                      remediated: "Object-level ownership enforced",
                    },
                    {
                      icon: Cpu,
                      layer: "03 • Auth",
                      title: "JWT & Roles",
                      scanner: "Login endpoint 200 OK",
                      manual: "Role claim tamper → Admin escalation",
                      remediated: "Server-side RBAC + asymmetric JWT",
                    },
                    {
                      icon: ShieldCheck,
                      layer: "04 • Store",
                      title: "Core Database",
                      scanner: "Port 5432 firewalled",
                      manual: "Chained full customer PII read path",
                      remediated: "Zero exploit path • Re-test certified",
                    },
                  ].map((node, idx) => {
                    const Icon = node.icon;
                    const borderTone =
                      vaptView === "manual"
                        ? "border-[#ff4d4f]/60 bg-[#ff4d4f]/[0.06]"
                        : vaptView === "remediated"
                        ? "border-[#10b981]/50 bg-[#10b981]/[0.06]"
                        : "border-white/10 bg-[#0f0d0d]";
                    const badgeTone =
                      vaptView === "manual"
                        ? "text-[#ff8780]"
                        : vaptView === "remediated"
                        ? "text-[#34d399]"
                        : "text-white/55";
                    const text =
                      vaptView === "manual"
                        ? node.manual
                        : vaptView === "remediated"
                        ? node.remediated
                        : node.scanner;

                    return (
                      <motion.div
                        key={idx}
                        layout
                        className={`p-4 rounded-2xl border transition-colors ${borderTone}`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-[10px] font-mono uppercase text-white/55">
                            {node.layer}
                          </span>
                          <Icon className={`w-4 h-4 ${badgeTone}`} />
                        </div>
                        <div className="font-bold text-sm text-white mb-1.5">{node.title}</div>
                        <p className={`text-xs leading-snug font-medium ${badgeTone}`}>{text}</p>
                      </motion.div>
                    );
                  })}
                </div>

                <div className="p-4 rounded-xl bg-[#0f0d0d] border border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <div className="space-y-0.5 max-w-2xl">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-[#ffb200]">
                      {vaptView === "scanner"
                        ? "Automated Scanner: 0 Criticals (False Confidence)"
                        : vaptView === "manual"
                        ? "Rootsight Manual VAPT: 3 Chained Critical Flaws Caught"
                        : "Post-Fix Re-Test: Attack Path Eliminated & Certified"}
                    </div>
                    <p className="text-xs text-[#f2e4d8]/80">
                      {vaptView === "scanner"
                        ? "Automated scanners test isolated endpoints and miss multi-step business-logic chains."
                        : vaptView === "manual"
                        ? "Our researchers chain real-world attacker tactics across Web, Mobile, API & Cloud with exact developer fixes."
                        : "Includes patch verification re-testing and compliance certification (OWASP / CERT-In / ISO)."}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      prefillContactAndScroll(
                        "VAPT Services",
                        "We'd like to scope a manual + automated VAPT audit for our web, mobile, API, or cloud stack."
                      )
                    }
                    className="stay22-btn-yellow inline-flex items-center gap-1.5 text-xs py-2 px-4 cursor-pointer shrink-0"
                  >
                    <span>Schedule VAPT Scoping</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
