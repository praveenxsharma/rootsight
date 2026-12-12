import type { Product } from "./marketing";

// One fictional case is shared by the homepage, report and full Financial Intelligence lab.
export const sampleTrail = [
  ["Complaint A", "₹18,000", "09:12", "The first complaint records a transfer to account M-07."],
  ["Complaint B", "₹12,000", "09:26", "A second district reports a transfer to the same account, fourteen minutes later."],
  ["Account M-07", "₹30,000", "09:26", "The two complaints share a recipient. Investigators can compare the original bank records before drawing conclusions."],
  ["Transfer out", "₹21,000", "09:34", "A transfer to another account leaves ₹9,000 from these complaints for an officer to review with the bank."],
] as const;

export const evidence: Record<Product["mode"], [string, string, string, string]> = {
  malware: ["Location requested", "Analytics library", "Location sent on launch", "Unlisted destination"],
  osint: ["Northwind Studio", "northwind.example", "Shared contact address", "Two sources linked"],
  llm: ["Vendor agreement", "Renewal due in 30 days", "Section 4, page 6", "Renewal flagged"],
  vapt: ["Team workspace", "Access rules reviewed", "Sharing restricted", "Fix confirmed"],
  "financial-intelligence": ["Two districts", "₹18,000 + ₹12,000", "Recipient M-07", "₹21,000 transferred out"],
};
