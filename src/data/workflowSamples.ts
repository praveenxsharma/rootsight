import type { Product } from "./marketing";

export const appInspection = {
  subject: "QuickLoan 3.4", outcome: "Hold release",
  branches: [
    { stage: "second", name: "Sandbox", records: ["Android", "Messages", "Contacts"], checks: ["Recorded", "Data sent"] },
    { stage: "first", name: "Code review", records: ["Manifest", "Permissions", "Libraries"], checks: ["Access found", "No clear need"] },
  ],
  phases: [
    { stage: "first", title: "Inspect the build", summary: "Check permissions and libraries.",
      question: "What does QuickLoan request?", answer: "The Android manifest requests SMS and contact access." },
    { stage: "traffic", title: "Follow the traffic", summary: "Match sandbox actions to transfers.",
      question: "What left the phone?", answer: "At 10:14:08, QuickLoan sent SMS and contacts to a Moscow server." },
    { stage: "report", title: "Review the release", summary: "Document each transfer and destination.",
      question: "Ready to release?", answer: "Hold release. Retest with the same estimate after the fix." },
  ],
} as const;

export const accountInspection = {
  subject: "Account M-07", outcome: "Bank request",
  branches: [
    { stage: "second", name: "Credits", records: ["Jaipur", "Ajmer", "M-07"], checks: ["2 matches", "₹30,000 in"] },
    { stage: "timeline", name: "Debit", records: ["09:34 IST", "₹21,000", "Ref. 9062"], checks: ["Time checked", "Unverified"] },
  ],
  phases: [
    { stage: "first", title: "Match transfers", summary: "Compare the references, amounts and times on both complaints.",
      question: "Where did the two payments land?", answer: "Both credits reached M-07. The statement matches the references ending in 7421 and 3856." },
    { stage: "timeline", title: "Trace the timeline", summary: "Separate the confirmed receipts from the later debit.",
      question: "Did the same funds leave?", answer: "₹21,000 left at 09:34. An earlier balance could also explain the debit." },
    { stage: "verify", title: "Record the next step", summary: "Flag the missing bank records before attributing the transfer.",
      question: "What should we request?", answer: "The full statement, opening balance and beneficiary details for the debit ending in 9062." },
  ],
} as const;

export const workflowSamples = {
  malware: {
    outcome: appInspection.outcome,
    reference: "QL–3.4",
    followUp: "Repeat the same estimate on the patched build. Check whether messages or contacts still leave the device.",
    columns: ["Destination", "Code finding", "Observed data", "Decision"],
  },
  osint: {
    outcome: "One registered company",
    reference: "NW-041",
    followUp: "Keep mailbox control unverified. The registration establishes a link between the trading names only.",
    columns: ["Record", "Source", "Evidence", "Assessment"],
  },
  llm: {
    outcome: "Confirm the renewal date",
    reference: "VA–024",
    followUp: "Request the signed start date before calculating the cancellation deadline.",
    columns: ["Term", "Source passage", "Extracted value", "Citation"],
  },
  vapt: {
    outcome: "Two fixed, one open",
    reference: "AC–03",
    followUp: "Keep exports open for review until a standard member can no longer export the file.",
    columns: ["Control", "Before · 2.8", "Retest · 2.8.1", "Status"],
  },
  "financial-intelligence": {
    outcome: "Request the full statement",
    reference: "M-07",
    followUp: "Check the opening balance and destination account before attributing the ₹21,000 payment.",
    columns: ["Entry", "Source", "Amount", "Time and direction"],
  },
} satisfies Record<Product["mode"], { outcome: string; reference: string; followUp: string; columns: [string, string, string, string] }>;
