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
        text: "A tester opens QuickLoan to check a rate. Why does the app need messages and contacts?" },
      { start: 6, label: "Traffic", kicker: "Sandbox  /  10:14:08", title: "Data leaves the phone",
        text: "The test captures a transfer of messages and contacts to a server in Moscow." },
      { start: 12, label: "Review", kicker: "Code review  /  Permissions", title: "Access confirmed",
        text: "The build requests both permissions. The team finds no reason to use either for a quote." },
      { start: 18, label: "Decision", kicker: "Release review  /  Pending", title: "Hold the release",
        text: "Ask the developer to explain the transfer. Repeat the test before approving the build." },
    ],
  },
  osint: {
    film: "osint-pipeline", duration: 24, heading: "Compare the public records",
    scenes: [
      { start: 0, label: "Directory", kicker: "Northwind  /  Trade directory", title: "Two trading names",
        text: "Northwind Studio and Northwind Editions share a mailbox. Are they the same company?" },
      { start: 6, label: "Archive", kicker: "Catalogue  /  June 2023", title: "An earlier edition",
        text: "An archived catalogue lists Northwind Editions on the domain that Studio uses today." },
      { start: 12, label: "Registry", kicker: "Company filing  /  March 2025", title: "NW-041",
        text: "The same registration number appears in the old catalogue and the Studio filing." },
      { start: 18, label: "Finding", kicker: "Dossier  /  Verified link", title: "One company",
        text: "The registration connects the two names. Who controls the shared mailbox remains unclear." },
    ],
  },
  llm: {
    film: "llm-automation", duration: 24, heading: "Check the source clauses",
    scenes: [
      { start: 0, label: "Contract", kicker: "Vendor agreement  /  VA-024", title: "When is notice due?",
        text: "A contract owner asks a private model to find the deadline for stopping renewal." },
      { start: 6, label: "Clause", kicker: "Section 4  /  Page 6", title: "30 days in advance",
        text: "The agreement renews every year. The draft links the notice period to the exact clause." },
      { start: 12, label: "Review", kicker: "Date check  /  Missing evidence", title: "No start date",
        text: "The signed start date is missing. The model leaves the calendar deadline open." },
      { start: 18, label: "Approval", kicker: "Section 5  /  Page 7", title: "Owner review",
        text: "The contract owner needs to confirm the start date before approving the renewal." },
    ],
  },
  vapt: {
    film: "vapt-services", duration: 24, heading: "Compare both releases",
    scenes: [
      { start: 0, label: "Scope", kicker: "Team workspace  /  Build 2.8", title: "Who has access?",
        text: "A release review covers shared files, invitations and exports across two project teams." },
      { start: 6, label: "Files", kicker: "Retest  /  Build 2.8.1", title: "One team only",
        text: "The second team can no longer open a file assigned to the first. The fix holds." },
      { start: 12, label: "Invites", kicker: "Invitation policy  /  Day eight", title: "Invitation expired",
        text: "The new build rejects an unused invitation after seven days. The old build accepted it." },
      { start: 18, label: "Exports", kicker: "Release review  /  One issue open", title: "Exports still open",
        text: "Standard members can still export files. The policy reserves that action for owners." },
    ],
  },
  "financial-intelligence": {
    film: "financial-trail", duration: 36, heading: "Trace the transfers",
    scenes: [
      { label: "Jaipur", start: 0, line: 0, kicker: "Jaipur  /  09:12 IST", title: "₹18,000",
        text: "A resident reports a payment. The reference on the receipt ends in 7421." },
      { label: "Ajmer", start: 4, line: 1, kicker: "Ajmer  /  09:26 IST", title: "₹12,000",
        text: "Another district, another complaint. This payment reference ends in 3856." },
      { label: "First credit", start: 8, line: 0, statement: true, kicker: "Statement  /  M-07", title: "The first match",
        text: "The amount, time and reference on the Jaipur receipt match a credit to M-07." },
      { label: "Second credit", start: 12, line: 1, statement: true, kicker: "Statement  /  M-07", title: "A second match",
        text: "The Ajmer payment appears on the same statement, fourteen minutes later." },
      { label: "Recipient", start: 15, line: 1, kicker: "Two credits  /  One account", title: "₹30,000 in",
        text: "Both payments reached M-07. Who controlled the account is still unknown." },
      { label: "Debit", start: 21, line: 2, statement: true, kicker: "Eight minutes later  /  09:34 IST", title: "₹21,000 out",
        text: "The debit reference ends in 9062. The statement extract omits the next recipient." },
      { label: "Net change", start: 28, line: 2, kicker: "Three entries  /  Net change", title: "+₹9,000",
        text: "The opening balance is missing. Earlier funds could also have covered the debit." },
      { label: "Request", start: 33, line: 2, kicker: "Next step  /  Bank request", title: "Who received it?",
        text: "Request the full statement and beneficiary details for the transfer ending in 9062." },
    ],
  },
};
