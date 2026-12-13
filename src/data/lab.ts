import type { Product } from "./marketing";
import { sampleTrail, trailEntries } from "./evidence";

export type LabMode = Product["mode"];
export type Finding = {
  label: string;
  title: string;
  detail: string;
  source: string;
  result: string;
  note: string;
};
export type LabSample = {
  name: string;
  caption: string;
  findings: Finding[];
};

function finding(label: string, title: string, detail: string, source: string, result: string, note: string): Finding {
  return { label, title, detail, source, result, note };
}

export const labTypes = {
  malware: ["Sample app", "Data flow", "Code review", "Observed data"],
  osint: ["Record set", "Source links", "Source", "Connection"],
  llm: ["Document", "Document review", "Source text", "Extracted value"],
  vapt: ["Workspace", "Retest", "Before", "After"],
  "financial-intelligence": ["Case file", "Money trail", "Source", "Movement"],
} as const;

const trailSources = [
  ...trailEntries.slice(0, 2).map(entry => entry.district + " · " + entry.ref),
  "Combined receipts",
  "Bank · " + trailEntries[2].ref,
];

export const labSamples: Record<LabMode, LabSample[]> = {
  malware: [
    {
      name: "QuickLoan", caption: "Android · v3.4 · 14.2 MB",
      findings: [
        finding("Moscow", "Messages left the device.", "At 10:14:08, QuickLoan sent messages and contacts to Moscow during a loan estimate.", "SMS and contacts access", "Text messages and contacts", "Hold release for review"),
        finding("Hong Kong", "A device profile was shared.", "At 10:13:52, the sign-in library shared the device ID and app list.", "Device analytics library", "Device ID and app list", "Review the library"),
        finding("Singapore", "Location updates continued.", "At 10:16:11, QuickLoan was still sending coordinates after two minutes in the background.", "Background location access", "Location coordinates", "Restrict background access"),
      ],
    },
    {
      name: "ChatPlus", caption: "Android · 28.6 MB",
      findings: [
        finding("Frankfurt", "Clipboard text was copied.", "The chat app sent text copied from another app.", "Clipboard listener", "Test clipboard text", "Review the modified app"),
        finding("Ashburn", "Session data went elsewhere.", "An analytics service received the test session ID.", "Third-party metrics library", "Test session identifier", "Review sign-in data"),
      ],
    },
    {
      name: "VaultPay", caption: "iOS · 19.8 MB",
      findings: [
        finding("Mumbai", "Sign-in matched the policy.", "VaultPay contacted its documented sign-in service.", "Declared sign-in service", "Encrypted sign-in request", "Expected in this test"),
        finding("Bengaluru", "The ledger synced as expected.", "This test matched the documented backup service.", "Declared backup service", "Signed ledger update", "Expected in this test"),
      ],
    },
  ],
  osint: [
    { name:"Northwind Studio", caption:"Company records", findings:[
      finding("Website", "A domain appears in two records.", "The March 2025 catalogue and studio listing both cite northwind.example.", "Studio catalogue", "northwind.example", "Direct match"),
      finding("Directory", "Two names share an address.", "Both names list hello@northwind.example. A shared office could explain the match.", "Trade directory", "hello@northwind.example", "Ownership unconfirmed"),
      finding("Archive", "The name changed over time.", "A June 2023 catalogue lists Northwind Editions on the same domain.", "Archived catalogue", "Earlier trading name", "Check the filing date"),
      finding("Registry", "A filing confirms the link.", "Registration NW-041 appears in the catalogue and the Studio filing.", "Company filing", "Registration NW-041", "Same registered entity"),
    ]},
    { name:"Meridian Press", caption:"Publication records", findings:[
      finding("Publisher", "The imprint names a publisher.", "The first edition credits Meridian Press.", "Title page", "Meridian Press", "Publisher identified"),
      finding("Catalogue", "Two titles share a catalogue ID.", "The second printing kept the ID despite a title change.", "Library catalogue", "Entry MP-27", "Editions linked"),
      finding("Archive", "An older listing survives.", "An earlier edition credits a different distributor.", "Archived imprint", "Original distributor", "Check the edition"),
      finding("Filing", "The distributor is separate.", "Separate registrations leave common ownership unproven.", "Company filing", "Distinct registration IDs", "Keep entities separate"),
    ]},
  ],
  llm: [
    {name:"Vendor agreement", caption:"Contract review", findings:[
      finding("Renewal", "The agreement renews automatically.", "Section 4 renews the agreement annually. The signed start date is missing.", "This agreement renews every twelve months.", "Annual renewal", "Section 4 · page 6"),
      finding("Notice", "The notice period is 30 days.", "The missing renewal date prevents a calendar deadline for written notice.", "Give written notice at least 30 days before renewal.", "30 days in advance", "Section 4 · page 6"),
      finding("Approval", "A reviewer must sign off.", "The contract owner must verify the start date before approving renewal.", "Renewals require approval from the contract owner.", "Contract owner", "Section 5 · page 7"),
    ]},
    {name:"Alert triage", caption:"Daily log", findings:[
      finding("Event", "Three entries describe one event.", "The draft groups alerts by session ID.", "Session 081 appears in three alerts.", "One session", "Log · lines 1–3"),
      finding("Context", "The timing matches a test.", "Confirm whether scheduled maintenance explains the event.", "Maintenance window 08:00 to 09:00. Event at 08:27.", "Inside maintenance window", "Log · line 4"),
      finding("Review", "The decision stays open.", "The service owner still needs to confirm the event.", "Awaiting confirmation from the service owner.", "Awaiting review", "Log · line 5"),
    ]},
    {name:"Case summary", caption:"Analyst notes", findings:[
      finding("Intake", "The complaint came first.", "The timeline starts when the branch received the complaint.", "The branch received the complaint at 09:12.", "09:12 · intake", "Note A"),
      finding("Link", "A second complaint overlaps.", "Both records name M-07. Ownership remains unknown.", "Both records name account M-07.", "Shared recipient", "Note B"),
      finding("Request", "One request is outstanding.", "The reviewer still needs the bank statement.", "The bank statement has been requested.", "Awaiting statement", "Note C"),
    ]},
  ],
  vapt: [
    {name:"Team workspace",caption:"2.8 → 2.8.1",findings:[
      finding("Shared files","Sharing is now restricted.","In 2.8.1, a second team lost access to the same project file.","All project teams","Assigned team only","Fix confirmed"),
      finding("Invitations","Old invitations expired.","An unused invitation still worked on day eight in 2.8. The retest rejected it.","Open indefinitely","Expired after seven days","Fix confirmed"),
      finding("Exports","One policy still needs review.","A standard member exported the same file in both builds. Policy reserves exports for owners.","All members","All members","Follow-up required"),
    ]},
    {name:"Billing portal",caption:"Account review",findings:[
      finding("Invoices","Invoice access matches the brief.","Only the billing team could view the invoice.","All staff","Billing team","Fix confirmed"),
      finding("Receipts","Receipts stay with the account.","Only approved contacts now receive receipts.","Shared mailing list","Approved contacts","Fix confirmed"),
      finding("History","Changes are now recorded.","The log shows who changed the billing address and when.","No change record","Change recorded","Fix confirmed"),
    ]},
  ],
  "financial-intelligence": [{
    name:"Account M-07",caption:"Two districts",findings:sampleTrail.map(([label, amount, time, detail], i) =>
      finding(label, ["The first payment arrives.", "A second district reports a loss.", "One account links both payments.", "A payment leaves M-07."][i],
        i === 3 ? "Net change was ₹9,000 across three entries. The opening balance is unknown." : detail,
        trailSources[i], amount,
        time + " · " + ["Incoming", "Incoming", "Subtotal", "Outgoing"][i])),
  }],
};
