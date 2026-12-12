"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

type LabMode = "malware" | "osint" | "llm" | "vapt";

export function Stay22Products() {
  // Interactive micro-states inside each Bento card
  const [malwareMode, setMalwareMode] = useState<"dynamic" | "static">("dynamic");
  const [osintActive, setOsintActive] = useState<number>(0);
  const [llmAutomated, setLlmAutomated] = useState<boolean>(true);
  const [vaptSurface, setVaptSurface] = useState<"Web" | "Mobile" | "API" | "Cloud">("API");

  const openInLab = (mode: LabMode) => {
    window.dispatchEvent(new CustomEvent("rootsight:select-lab", { detail: { mode } }));
    const el = document.getElementById("live-lab");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const openInContact = (service: string, message: string) => {
    window.dispatchEvent(
      new CustomEvent("rootsight:prefill-contact", {
        detail: { service, message },
      })
    );
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const vaptDetails: Record<"Web" | "Mobile" | "API" | "Cloud", { issue: string; fix: string }> = {
    Web: { issue: "Auth bypass & business-logic chains", fix: "RBAC + CSP verified ✓" },
    Mobile: { issue: "Insecure storage & SSL pinning flaws", fix: "APK/IPA hardened ✓" },
    API: { issue: "Cross-tenant IDOR on /v2/invoices", fix: "Object ownership enforced ✓" },
    Cloud: { issue: "IAM privilege paths & open buckets", fix: "Least-privilege locked ✓" },
  };

  const osintNodes = [
    { label: "Handles", meta: "GitHub · Telegram", x: 18, y: 24 },
    { label: "Domains", meta: "WHOIS · SSL SAN", x: 82, y: 24 },
    { label: "Breaches", meta: "Email · Phone", x: 82, y: 78 },
    { label: "Associates", meta: "Linked Graph", x: 18, y: 78 },
  ];

  return (
    <section
      id="products"
      className="pt-28 pb-12 md:pt-28 md:pb-14 bg-[#f2e4d8] border-b border-[#262222]/10 relative z-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Clean Editorial Header (Fits cleanly below floating yellow navbar) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-2 mb-6">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#262222]/55">
              Services
            </span>
            <h2
              className="rs-scroll-heading font-heading text-3xl sm:text-5xl font-normal leading-[0.98] tracking-tight text-[#262222] mt-1"
              style={{ fontFamily: "'Exposure', Georgia, serif" }}
            >
              Cybersecurity &amp; applied AI
            </h2>
          </div>
        </div>

        {/* ================================================================
            ASYMMETRIC EDITORIAL BENTO GRID (Fits cleanly on one desktop screen)
            Inspired by MILL3/Stay22, Stripe, Linear & Wiz
            ================================================================ */}
        <div className="rs-depth-grid grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* ==============================================================
              CARD 1 (7 cols): MALWARE ANALYZER — Matte Obsidian Lead Card
              ============================================================== */}
          <motion.article
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35 }}
            className="rs-depth-surface lg:col-span-7 rounded-[26px] bg-[#201c1c] text-[#f2e4d8] p-6 sm:p-7 flex flex-col justify-between gap-5 relative overflow-hidden group border border-white/10 shadow-xl"
          >
            {/* Subtle top-right amber ambient light */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-20 w-64 h-64 rounded-full opacity-20 blur-3xl bg-[#ffb200] group-hover:opacity-30 transition-opacity duration-500"
            />

            {/* Header + Interactive Static/Dynamic Toggle */}
            <div className="relative z-10 flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-1.5 max-w-md">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#ffb200]">
                  Malware analyzer
                </span>
                <h3
                  className="font-heading text-2xl sm:text-3xl font-normal text-white leading-[1.06]"
                  style={{ fontFamily: "'Exposure', Georgia, serif" }}
                >
                  See where apps send data.
                </h3>
              </div>

              {/* Clean inline mode switch */}
              <div className="inline-flex p-0.5 rounded-full bg-white/5 border border-white/15 text-[11px] font-bold shrink-0">
                <button
                  type="button"
                  onClick={() => setMalwareMode("static")}
                  className={`px-3 py-1 rounded-full transition-colors cursor-pointer ${
                    malwareMode === "static"
                      ? "bg-[#ffb200] text-[#201c1c]"
                      : "text-white/65 hover:text-white"
                  }`}
                >
                  Static
                </button>
                <button
                  type="button"
                  onClick={() => setMalwareMode("dynamic")}
                  className={`px-3 py-1 rounded-full transition-colors cursor-pointer ${
                    malwareMode === "dynamic"
                      ? "bg-[#ffb200] text-[#201c1c]"
                      : "text-white/65 hover:text-white"
                  }`}
                >
                  Dynamic
                </button>
              </div>
            </div>

            {/* Stripe-Style Minimal Hairline Packet Flow Graphic (Native to card surface) */}
            <div className="relative z-10 py-3">
              <div className="relative grid grid-cols-12 items-center gap-2">
                {/* Source Node */}
                <div className="col-span-4 sm:col-span-3 px-3 py-2.5 rounded-2xl bg-white/[0.05] border border-white/15 text-left">
                  <div className="text-[9px] font-mono text-white/45 uppercase">Input Binary</div>
                  <div className="text-xs font-bold text-white truncate mt-0.5">
                    APK / IPA / EXE
                  </div>
                </div>

                {/* Animated Hairline SVG Branches */}
                <div className="col-span-3 sm:col-span-4 relative h-20">
                  <svg viewBox="0 0 180 80" className="w-full h-full overflow-visible" fill="none">
                    {[
                      { path: "M 0 40 C 60 40, 100 12, 180 12", color: malwareMode === "dynamic" ? "#ff4d4f" : "#ffb200", dur: "1.6s" },
                      { path: "M 0 40 L 180 40", color: "#ffb200", dur: "2.0s" },
                      { path: "M 0 40 C 60 40, 100 68, 180 68", color: "#10b981", dur: "2.3s" },
                    ].map((line, idx) => (
                      <g key={`${malwareMode}-${idx}`}>
                        <path
                          d={line.path}
                          stroke={line.color}
                          strokeWidth="1.5"
                          strokeOpacity="0.45"
                        />
                        <circle r="3" fill={line.color}>
                          <animateMotion dur={line.dur} repeatCount="indefinite" path={line.path} />
                        </circle>
                      </g>
                    ))}
                  </svg>
                </div>

                {/* Live Destination Outcomes */}
                <div className="col-span-5 space-y-1.5">
                  {(malwareMode === "dynamic"
                    ? [
                        { label: "Moscow · SMS OTP", tone: "text-[#ff8780] border-[#ff4d4f]/35 bg-[#ff4d4f]/10" },
                        { label: "Hong Kong · Device IMEI", tone: "text-[#ffb200] border-[#ffb200]/35 bg-[#ffb200]/10" },
                        { label: "Mumbai · Verified TLS", tone: "text-[#34d399] border-[#10b981]/35 bg-[#10b981]/10" },
                      ]
                    : [
                        { label: "READ_SMS + Accessibility", tone: "text-[#ff8780] border-[#ff4d4f]/35 bg-[#ff4d4f]/10" },
                        { label: "XOR-Packed DEX Loader", tone: "text-[#ffb200] border-[#ffb200]/35 bg-[#ffb200]/10" },
                        { label: "Pinned Certs Verified", tone: "text-[#34d399] border-[#10b981]/35 bg-[#10b981]/10" },
                      ]
                  ).map((row) => (
                    <div
                      key={row.label}
                      className={`px-2.5 py-1 rounded-lg border text-[10px] font-mono font-bold truncate ${row.tone}`}
                    >
                      {row.label}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Action Row */}
            <div className="relative z-10 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
              <span className="text-[11px] font-mono text-white/55">
                PDF risk report
              </span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => openInLab("malware")}
                  className="text-xs font-bold text-[#ffb200] hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>Open sandbox</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    openInContact(
                      "Malware Analyzer",
                      "We'd like a Malware Analyzer demo to inspect where our apps send data."
                    )
                  }
                  className="px-3.5 py-1.5 rounded-full bg-[#ffb200] text-[#201c1c] text-xs font-bold hover:bg-[#ffa000] transition-colors cursor-pointer"
                >
                  Book Demo
                </button>
              </div>
            </div>
          </motion.article>

          {/* ==============================================================
              CARD 2 (5 cols): OSINT PIPELINE — Signature Rootsight Amber
              ============================================================== */}
          <motion.article
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: 0.06 }}
            className="rs-depth-surface lg:col-span-5 rounded-[26px] bg-[#ffb200] text-[#201c1c] p-6 sm:p-7 flex flex-col justify-between gap-4 relative overflow-hidden shadow-xl"
          >
            <div className="space-y-1">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#201c1c]/65">
                OSINT pipeline
              </span>
              <h3
                className="font-heading text-2xl sm:text-3xl font-normal leading-[1.06]"
                style={{ fontFamily: "'Exposure', Georgia, serif" }}
              >
                Connect public evidence.
              </h3>
            </div>

            {/* Minimal Editorial Swiss-Ink Constellation Drawn Directly on Amber */}
            <div className="relative h-36 w-full my-1">
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-full pointer-events-none">
                {osintNodes.map((n, i) => (
                  <line
                    key={n.label}
                    x1="50"
                    y1="50"
                    x2={n.x}
                    y2={n.y}
                    stroke="#201c1c"
                    strokeOpacity={osintActive === i ? 0.85 : 0.28}
                    strokeWidth={osintActive === i ? 0.9 : 0.5}
                    strokeDasharray={osintActive === i ? "0" : "2 2"}
                  />
                ))}
              </svg>

              {/* Center Seed */}
              <div
                style={{ left: "50%", top: "50%" }}
                className="absolute -translate-x-1/2 -translate-y-1/2 px-3 py-1.5 rounded-full bg-[#201c1c] text-[#f2e4d8] font-mono text-[10px] font-bold shadow-md whitespace-nowrap"
              >
                1 SEED LEAD
              </div>

              {/* Interactive Surrounding Editorial Pills */}
              {osintNodes.map((n, i) => (
                <button
                  key={n.label}
                  type="button"
                  onMouseEnter={() => setOsintActive(i)}
                  onClick={() => setOsintActive(i)}
                  style={{ left: `${n.x}%`, top: `${n.y}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 px-2.5 py-1 rounded-xl border text-left transition-all cursor-pointer whitespace-nowrap ${
                    osintActive === i
                      ? "bg-[#201c1c] text-[#ffb200] border-[#201c1c] scale-105 shadow-md"
                      : "bg-[#faf4ec] text-[#201c1c] border-[#201c1c]/20 hover:border-[#201c1c]"
                  }`}
                >
                  <div className="text-[10px] font-bold leading-tight">{n.label}</div>
                  <div className="text-[8.5px] font-mono opacity-75">{n.meta}</div>
                </button>
              ))}
            </div>

            <div className="pt-3 border-t border-[#201c1c]/15 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => openInLab("osint")}
                className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#201c1c] text-[#f2e4d8] text-xs font-bold hover:bg-black transition-colors cursor-pointer"
              >
                <span>Open Graph</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.article>

          {/* ==============================================================
              CARD 3 (5 cols): LLM AUTOMATION — Warm Paper Editorial Card
              ============================================================== */}
          <motion.article
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: 0.12 }}
            className="rs-depth-surface lg:col-span-5 rounded-[26px] bg-[#faf4ec] text-[#201c1c] p-6 sm:p-7 flex flex-col justify-between gap-4 border border-[#262222]/12 shadow-lg"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#786ddc]">
                  Private AI
                </span>
                <h3
                  className="font-heading text-2xl sm:text-3xl font-normal leading-[1.06]"
                  style={{ fontFamily: "'Exposure', Georgia, serif" }}
                >
                  Automate triage.
                </h3>
              </div>
            </div>

            {/* Linear/Apple-Style Interactive Before ↔ After Tactile Switch */}
            <div className="p-3.5 rounded-2xl bg-[#f2e4d8]/75 border border-[#262222]/10 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#201c1c]/60">
                  {llmAutomated ? "With Rootsight LLM" : "Manual Process"}
                </span>
                <button
                  type="button"
                  onClick={() => setLlmAutomated((v) => !v)}
                  className={`relative w-12 h-6 rounded-full transition-colors cursor-pointer ${
                    llmAutomated ? "bg-[#201c1c]" : "bg-[#201c1c]/25"
                  }`}
                  aria-label="Toggle automation preview"
                >
                  <motion.span
                    layout
                    transition={{ type: "spring", stiffness: 450, damping: 28 }}
                    className={`absolute top-1 w-4 h-4 rounded-full ${
                      llmAutomated ? "right-1 bg-[#ffb200]" : "left-1 bg-white"
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-baseline justify-between gap-2">
                <motion.div
                  key={llmAutomated ? "auto" : "manual"}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="font-heading text-3xl sm:text-4xl text-[#201c1c] leading-none"
                  style={{ fontFamily: "'Exposure', Georgia, serif" }}
                >
                  {llmAutomated ? "14 seconds" : "6.5 hours"}
                </motion.div>
                <span
                  className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-bold ${
                    llmAutomated
                      ? "bg-[#10b981]/15 text-[#047857]"
                      : "bg-[#201c1c]/10 text-[#201c1c]/70"
                  }`}
                >
                  {llmAutomated ? "PRIVATE ON-PREM AI" : "MANUAL TRIAGE"}
                </span>
              </div>
            </div>

            <div className="pt-3 border-t border-[#262222]/10 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => openInLab("llm")}
                className="text-xs font-bold text-[#201c1c]/80 hover:text-[#201c1c] hover:underline cursor-pointer"
              >
                Try workflow
              </button>
              <button
                type="button"
                onClick={() =>
                  openInContact(
                    "LLM Automation",
                    "We have a repetitive workflow problem we want Rootsight to automate using private LLMs."
                  )
                }
                className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#201c1c] text-[#f2e4d8] text-xs font-bold hover:bg-[#ffb200] hover:text-[#201c1c] transition-colors cursor-pointer"
              >
                <span>Share Problem</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.article>

          {/* ==============================================================
              CARD 4 (7 cols): VAPT SERVICES — Charcoal Architectural Card
              ============================================================== */}
          <motion.article
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: 0.18 }}
            className="rs-depth-surface lg:col-span-7 rounded-[26px] bg-[#2a2626] text-[#f2e4d8] p-6 sm:p-7 flex flex-col justify-between gap-4 border border-white/10 shadow-xl"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-1 max-w-lg">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#ffb200]">
                  Security testing
                </span>
                <h3
                  className="font-heading text-2xl sm:text-3xl font-normal text-white leading-[1.06]"
                  style={{ fontFamily: "'Exposure', Georgia, serif" }}
                >
                  Find and retest flaws.
                </h3>
              </div>
            </div>

            {/* Wiz/Vercel-Style Interactive Attack Surface Selector */}
            <div className="space-y-2.5">
              <div className="grid grid-cols-4 gap-2">
                {(["Web", "Mobile", "API", "Cloud"] as const).map((surface) => {
                  const active = vaptSurface === surface;
                  return (
                    <button
                      key={surface}
                      type="button"
                      onMouseEnter={() => setVaptSurface(surface)}
                      onClick={() => setVaptSurface(surface)}
                      className={`py-2 px-3 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                        active
                          ? "bg-[#ffb200] text-[#201c1c] border-[#ffb200] shadow-md"
                          : "bg-white/[0.04] text-white/75 border-white/10 hover:border-white/30"
                      }`}
                    >
                      {surface}
                    </button>
                  );
                })}
              </div>

              <div className="px-4 py-3 rounded-2xl bg-[#1c1919] border border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div>
                  <span className="text-[10px] font-mono uppercase text-white/45 mr-2">
                    {vaptSurface} AUDIT:
                  </span>
                  <span className="text-white font-semibold">
                    {vaptDetails[vaptSurface].issue}
                  </span>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-[#10b981]/15 text-[#34d399] font-mono text-[10px] font-bold">
                  {vaptDetails[vaptSurface].fix}
                </span>
              </div>
            </div>

            <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
              <span className="text-[11px] font-mono text-white/55">
                OWASP • CERT-In • ISO 27001 • Re-testing included
              </span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => openInLab("vapt")}
                  className="text-xs font-bold text-[#ffb200] hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>See X-Ray</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    openInContact(
                      "VAPT Services",
                      `We'd like to scope a ${vaptSurface} VAPT audit with Rootsight.`
                    )
                  }
                  className="px-3.5 py-1.5 rounded-full bg-[#f2e4d8] text-[#201c1c] text-xs font-bold hover:bg-[#ffb200] transition-colors cursor-pointer"
                >
                  Scope VAPT
                </button>
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
