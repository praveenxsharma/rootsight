import type { Product } from "./marketing";

type Scene = {
  start: number;
  label: string;
  kicker: string;
  title: string;
  text: string;
  line?: number;
  statement?: boolean;
};

type Story = { film: string; duration: number; heading: string; scenes: Scene[] };

// Scene boundaries follow the cuts in the corresponding local film, in seconds.
export const productStories: Record<Product["mode"], Story> = {
  malware: {
    film: "malware-analyzer", duration: 24, heading: "Follow the app data",
    scenes: [
      { start: 0, label: "App", kicker: "QuickLoan  /  Android 3.4", title: "A loan estimate",
        text: "Why does a loan quote need messages and contacts?" },
      { start: 6, label: "Traffic", kicker: "Sandbox  /  10:14:08", title: "Data leaves the phone",
        text: "QuickLoan sends both to a server in Moscow." },
      { start: 12, label: "Review", kicker: "Code review  /  Permissions", title: "Access confirmed",
        text: "The app requests both permissions without explaining why." },
      { start: 18, label: "Decision", kicker: "Release review  /  Pending", title: "Hold the release",
        text: "Ask the developer why, then retest." },
    ],
  },
  osint: {
    film: "osint-pipeline", duration: 24, heading: "Compare the public records",
    scenes: [
      { start: 0, label: "Directory", kicker: "Northwind  /  Trade directory", title: "Two trading names",
        text: "Northwind Studio and Northwind Editions share a mailbox." },
      { start: 6, label: "Archive", kicker: "Catalogue  /  June 2023", title: "An earlier edition",
        text: "Editions once used Studio’s current domain." },
      { start: 12, label: "Registry", kicker: "Company filing  /  March 2025", title: "NW-041",
        text: "The catalogue and Studio’s filing share this registration number." },
      { start: 18, label: "Finding", kicker: "Dossier  /  Verified link", title: "One company",
        text: "The registration links both names. Mailbox ownership remains unclear." },
    ],
  },
  llm: {
    film: "llm-automation", duration: 24, heading: "Check the source clauses",
    scenes: [
      { start: 0, label: "Contract", kicker: "Vendor agreement  /  VA-024", title: "When is notice due?",
        text: "Find the deadline to stop automatic renewal." },
      { start: 6, label: "Clause", kicker: "Section 4  /  Page 6", title: "30 days in advance",
        text: "The draft cites the annual renewal clause." },
      { start: 12, label: "Review", kicker: "Date check  /  Missing evidence", title: "No start date",
        text: "Without a start date, the exact deadline is unknown." },
      { start: 18, label: "Approval", kicker: "Section 5  /  Page 7", title: "Owner review",
        text: "Confirm the start date before approval." },
    ],
  },
  vapt: {
    film: "vapt-services", duration: 24, heading: "Compare both releases",
    scenes: [
      { start: 0, label: "Scope", kicker: "Team workspace  /  Build 2.8", title: "Who has access?",
        text: "Two teams test file access, invitations and exports." },
      { start: 6, label: "Files", kicker: "Retest  /  Build 2.8.1", title: "One team only",
        text: "The second team can no longer open the first team’s file." },
      { start: 12, label: "Invites", kicker: "Invitation policy  /  Day eight", title: "Invitation expired",
        text: "Unused invitations now expire after seven days." },
      { start: 18, label: "Exports", kicker: "Release review  /  One issue open", title: "Exports still open",
        text: "Members can still export files despite the owner-only policy." },
    ],
  },
  "financial-intelligence": {
    film: "financial-trail", duration: 36, heading: "Trace the transfers",
    scenes: [
      { label: "Jaipur", start: 0, line: 0, kicker: "Jaipur  /  09:12 IST", title: "₹18,000",
        text: "The receipt shows a payment reference ending in 7421." },
      { label: "Ajmer", start: 4, line: 1, kicker: "Ajmer  /  09:26 IST", title: "₹12,000",
        text: "The second payment reference ends in 3856." },
      { label: "First credit", start: 8, line: 0, statement: true, kicker: "Statement  /  M-07", title: "The first match",
        text: "The Jaipur receipt matches the credit by amount, time and reference." },
      { label: "Second credit", start: 12, line: 1, statement: true, kicker: "Statement  /  M-07", title: "A second match",
        text: "Ajmer’s payment reached M-07 fourteen minutes later." },
      { label: "Recipient", start: 15, line: 1, kicker: "Two credits  /  One account", title: "₹30,000 in",
        text: "Both credits reached M-07. Account ownership remains unknown." },
      { label: "Debit", start: 21, line: 2, statement: true, kicker: "Eight minutes later  /  09:34 IST", title: "₹21,000 out",
        text: "The recipient is missing for the debit ending in 9062." },
      { label: "Net change", start: 28, line: 2, kicker: "Three entries  /  Net change", title: "+₹9,000",
        text: "Without the opening balance, we can’t tell which funds moved." },
      { label: "Request", start: 33, line: 2, kicker: "Next step  /  Bank request", title: "Who received it?",
        text: "Request the full statement and recipient details." },
    ],
  },
};
