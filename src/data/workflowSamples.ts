import type { Product } from "./marketing";

type Branch = {
  stage: string;
  name: string;
  records: string[];
  checks: [string, string];
};
type Phase = { stage: string; title: string; summary: string; question: string; answer: string };
type Sample = {
  subject: string;
  outcome: string;
  branches: [Branch, Branch];
  phases: [Phase, Phase, Phase];
  columns: [string, string, string, string];
};

// Each playback follows one decision in the first Live Lab example.
// The left branch carries supported evidence. The right one stops at an unresolved check.
export const workflowSamples: Record<Product["mode"], Sample> = {
  malware: {
    subject: "QuickLoan.apk", outcome: "Hold release",
    branches: [
      { stage: "second", name: "Sandbox", records: ["Android", "Messages", "Contacts"], checks: ["Recorded", "Data sent"] },
      { stage: "first", name: "Code review", records: ["Manifest", "Permissions", "Libraries"], checks: ["Access found", "No clear need"] },
    ],
    phases: [
      { stage: "first", title: "Inspect the build", summary: "Check the app’s permissions and bundled libraries against its stated purpose.",
        question: "Check QuickLoan for access to personal data.", answer: "The Android build requests access to messages and contacts." },
      { stage: "traffic", title: "Follow the traffic", summary: "Run the same build in isolation. Match each test action to the data that left the phone.",
        question: "What actually left the phone?", answer: "The sandbox recorded both messages and contacts going to a server in Moscow." },
      { stage: "report", title: "Review the release", summary: "Give the release team a record of each transfer, its destination and the evidence behind it.",
        question: "Can we release this build?", answer: "Hold for review. Neither transfer is needed to calculate a loan." },
    ],
    columns: ["Destination", "Code finding", "Observed data", "Decision"],
  },
  osint: {
    subject: "Northwind", outcome: "Cited dossier",
    branches: [
      { stage: "second", name: "Registry", records: ["Filing", "Catalogue", "NW-041"], checks: ["ID match", "Verified"] },
      { stage: "first", name: "Directory", records: ["Studio", "Editions", "Mailbox"], checks: ["Email shared", "Owner unclear"] },
    ],
    phases: [
      { stage: "first", title: "Collect public records", summary: "Keep dated posts from Telegram, Instagram and X alongside public filings and domain records.",
        question: "Compare Northwind Studio and Northwind Editions.", answer: "Both names list one mailbox. A shared address alone is weak evidence." },
      { stage: "verify", title: "Verify each link", summary: "Compare independent sources and dates before adding a relationship to the threat map.",
        question: "Is there a stronger link?", answer: "The catalogue and studio filing share registration number NW-041." },
      { stage: "report", title: "Build a dossier", summary: "Pair the map with a timeline, source references and a list of open questions.",
        question: "What can we conclude?", answer: "Both names point to one company. Control of the mailbox remains unresolved." },
    ],
    columns: ["Record", "Source", "Evidence", "Assessment"],
  },
  llm: {
    subject: "Agreement.pdf", outcome: "Review brief",
    branches: [
      { stage: "extract", name: "Terms", records: ["Section 4", "Page 6", "Notice"], checks: ["Cited", "30 days"] },
      { stage: "review", name: "Dates", records: ["Renewal", "Calendar", "Deadline"], checks: ["Terms checked", "Date missing"] },
    ],
    phases: [
      { stage: "extract", title: "Limit the sources", summary: "Give a private model the approved documents and a specific question to answer.",
        question: "Review this vendor agreement for renewal terms.", answer: "Section 4 says the contract renews automatically every year." },
      { stage: "review", title: "Trace the answer", summary: "Keep the exact page and section beside each claim so a reviewer can check the draft.",
        question: "When is notice due?", answer: "Page 6 requires 30 days’ notice. The calendar date is missing." },
      { stage: "verify", title: "Get human approval", summary: "Return unsupported claims for revision and send the cited brief to its owner.",
        question: "Who should decide?", answer: "Section 5 names the contract owner. Ask them to confirm the renewal date." },
    ],
    columns: ["Term", "Source passage", "Extracted value", "Citation"],
  },
  vapt: {
    subject: "Workspace", outcome: "Retest report",
    branches: [
      { stage: "closed", name: "Sharing", records: ["Files", "Invitations", "Teams"], checks: ["Team only", "Fix passed"] },
      { stage: "gaps", name: "Exports", records: ["Members", "Owners", "Policy"], checks: ["Rule checked", "Still open"] },
    ],
    phases: [
      { stage: "scope", title: "Agree on scope", summary: "Set the release boundary and expected access rules with the system owner.",
        question: "Review sharing in the sample workspace.", answer: "Files were visible outside the assigned team. Old invitations stayed active." },
      { stage: "retest", title: "Verify the changes", summary: "Compare the revised release with the same acceptance criteria used in the review.",
        question: "Which changes passed?", answer: "Files are now team-only. Invitations expire after seven days." },
      { stage: "report", title: "Track remaining risk", summary: "Separate verified fixes from items that still need an owner and a review date.",
        question: "Is anything still open?", answer: "Yes. Members can still export files under an owner-only policy." },
    ],
    columns: ["Control", "Before", "Retest", "Status"],
  },
  "financial-intelligence": {
    subject: "Account M-07", outcome: "Bank request",
    branches: [
      { stage: "second", name: "Receipts", records: ["District A", "District B", "M-07"], checks: ["2 matches", "₹30k in"] },
      { stage: "timeline", name: "Outflow", records: ["09:34", "₹21,000", "Statement"], checks: ["Time checked", "Unverified"] },
    ],
    phases: [
      { stage: "first", title: "Match transfers", summary: "The proposed workflow would match complaint references, dates and amounts with bank entries.",
        question: "Compare these two district complaints.", answer: "Payments of ₹18,000 and ₹12,000 reached account M-07 fourteen minutes apart." },
      { stage: "timeline", title: "Trace the timeline", summary: "Officers could compare incoming and outgoing payments while keeping gaps in the record visible.",
        question: "Did the same funds leave?", answer: "₹21,000 went out at 09:34. Earlier funds could also explain that payment." },
      { stage: "verify", title: "Record the next step", summary: "A case summary would preserve the officer’s reasoning and requests for missing records.",
        question: "What would settle that?", answer: "Request the opening balance and complete statement before attributing the outflow." },
    ],
    columns: ["Entry", "Source", "Amount", "Time and direction"],
  },
};
