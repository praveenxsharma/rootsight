import type { Product } from "./marketing";

// One fictional case is shared by the homepage, report and full Financial Intelligence lab.
export const sampleTrail = [
  ["Complaint A", "₹18,000", "09:12", "The first transfer reached M-07."],
  ["Complaint B", "₹12,000", "09:26", "A second payment reached M-07 14 minutes later."],
  ["Account M-07", "₹30,000", "09:26", "Both complaints name M-07. Check the bank records."],
  ["Transfer out", "₹21,000", "09:34", "Net change across three transfers was ₹9,000. The opening balance is unknown."],
] as const;

// Fictional statement lines. sampleTrail[2] is a subtotal, never a credit.
export const trailEntries = [
  { record: sampleTrail[0], district: "Jaipur", ref: "•••• 7421" },
  { record: sampleTrail[1], district: "Ajmer", ref: "•••• 3856" },
  { record: sampleTrail[3], district: "", ref: "•••• 9062" },
] as const;

export const evidence: Record<Product["mode"], [string, string, string, string]> = {
  malware: ["QuickLoan 3.4", "Loan estimate", "SMS and contacts", "Hold release"],
  osint: ["Shared mailbox", "Northwind Editions", "NW-041", "One company"],
  llm: ["Vendor agreement", "30 days", "Section 4, page 6", "Renewal date"],
  vapt: ["2.8 → 2.8.1", "Team only", "Expire in 7 days", "Still unrestricted"],
  "financial-intelligence": ["₹18,000 · 09:12", "₹12,000 · 09:26", "M-07", "₹21,000 · 09:34"],
};
