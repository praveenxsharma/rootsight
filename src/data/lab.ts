import type { Product } from "./marketing";
import { sampleTrail } from "./evidence";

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

export const labSamples: Record<LabMode, LabSample[]> = {
  malware: [
    {
      name: "QuickLoan", caption: "Android · 14.2 MB",
      findings: [
        finding("Moscow", "Messages left the device.", "The loan app sent test messages and contacts to a server in Moscow. Neither was needed to calculate the sample loan.", "SMS and contacts access", "Text messages and contacts", "Hold release for review"),
        finding("Hong Kong", "A device profile was shared.", "A library sent the test phone’s identifier and installed app list to a second service during sign-in.", "Device analytics library", "Device ID and app list", "Review the library"),
        finding("Singapore", "Location updates continued.", "The test phone kept sending its position after the loan app moved into the background.", "Background location access", "Location coordinates", "Restrict background access"),
      ],
    },
    {
      name: "ChatPlus", caption: "Android · 28.6 MB",
      findings: [
        finding("Frankfurt", "Clipboard text was copied.", "Text copied in a different app appeared in a request from the modified chat client.", "Clipboard listener", "Test clipboard text", "Review the modified app"),
        finding("Ashburn", "Session data went elsewhere.", "A separate analytics service received session details from the sample account.", "Third-party metrics library", "Test session identifier", "Review sign-in data"),
      ],
    },
    {
      name: "VaultPay", caption: "iOS · 19.8 MB",
      findings: [
        finding("Mumbai", "Sign-in matched the policy.", "The sign-in flow contacted the service listed in the sample app’s documentation.", "Declared sign-in service", "Encrypted sign-in request", "Expected in this test"),
        finding("Bengaluru", "The ledger synced as expected.", "The second transfer matched the documented backup service. This observation covers only the sample run.", "Declared backup service", "Signed ledger update", "Expected in this test"),
      ],
    },
  ],
  osint: [
    { name:"Northwind Studio", caption:"Company records", findings:[
      finding("Website", "A domain appears in two records.", "The studio’s listing and its public catalogue both name the same website.", "Studio catalogue", "northwind.example", "Direct match"),
      finding("Directory", "Two names share an address.", "Northwind Studio and Northwind Editions both list the same enquiries mailbox. It could be managed by a shared office.", "Trade directory", "hello@northwind.example", "Ownership unconfirmed"),
      finding("Archive", "The name changed over time.", "An earlier edition of the catalogue uses the name Northwind Editions on the same domain.", "Archived catalogue", "Earlier trading name", "Check the filing date"),
      finding("Registry", "A filing confirms the link.", "The registration number in the catalogue matches the one on the studio filing.", "Company filing", "Registration NW-041", "Same registered entity"),
    ]},
    { name:"Meridian Press", caption:"Publication records", findings:[
      finding("Publisher", "The imprint names a publisher.", "The book’s title page lists Meridian Press as the publisher of the first edition.", "Title page", "Meridian Press", "Publisher identified"),
      finding("Catalogue", "Two titles share a catalogue ID.", "The title changed in the second printing, but the catalogue identifier stayed the same.", "Library catalogue", "Entry MP-27", "Editions linked"),
      finding("Archive", "An older listing survives.", "A previous listing credits a different distributor. Its date predates the new partnership.", "Archived imprint", "Original distributor", "Check the edition"),
      finding("Filing", "The distributor is separate.", "The distributor has its own registration. A business relationship alone does not establish shared ownership.", "Company filing", "Distinct registration IDs", "Keep entities separate"),
    ]},
  ],
  llm: [
    {name:"Vendor agreement", caption:"Contract review", findings:[
      finding("Renewal", "The agreement renews automatically.", "The draft summary flags the renewal as a date for the contract owner to check.", "This agreement renews every twelve months.", "Annual renewal", "Section 4 · page 6"),
      finding("Notice", "The notice period is 30 days.", "The notice requirement applies to cancellation before renewal. The sample includes no calendar date.", "Give written notice at least 30 days before renewal.", "30 days in advance", "Section 4 · page 6"),
      finding("Approval", "A reviewer must sign off.", "The draft assigns the renewal decision to the person named in the agreement.", "Renewals require approval from the contract owner.", "Contract owner", "Section 5 · page 7"),
    ]},
    {name:"Alert triage", caption:"Daily log", findings:[
      finding("Event", "Three entries describe one event.", "Each entry cites the same test session. The draft groups the records together.", "Session 081 appears in three alerts.", "One session", "Log · lines 1–3"),
      finding("Context", "The timing matches a test.", "The event falls within a scheduled service check. The reviewer still needs to confirm its origin.", "Maintenance window 08:00 to 09:00. Event at 08:27.", "Inside maintenance window", "Log · line 4"),
      finding("Review", "The decision stays open.", "The handoff preserves the outstanding review instead of silently closing the alert.", "Awaiting confirmation from the service owner.", "Awaiting review", "Log · line 5"),
    ]},
    {name:"Case summary", caption:"Analyst notes", findings:[
      finding("Intake", "The complaint came first.", "The first dated event becomes the beginning of the case timeline.", "The branch received the complaint at 09:12.", "09:12 · intake", "Note A"),
      finding("Link", "A second complaint overlaps.", "The summary links both records to the same reference, without inferring ownership.", "Both records name account M-07.", "Shared recipient", "Note B"),
      finding("Request", "One request is outstanding.", "The summary includes an open item for the next reviewer.", "The bank statement has been requested.", "Awaiting statement", "Note C"),
    ]},
  ],
  vapt: [
    {name:"Team workspace",caption:"Access review",findings:[
      finding("Shared files","Sharing is now restricted.","A sample file originally appeared outside its team. The retest shows that only the assigned team can open it.","All project teams","Assigned team only","Fix confirmed"),
      finding("Invitations","Old invitations expired.","Unused invitations from the test project are no longer active.","Open indefinitely","Expired after seven days","Fix confirmed"),
      finding("Exports","One policy still needs review.","The sample export remains available to all members even though the brief limits it to owners.","All members","All members","Follow-up required"),
    ]},
    {name:"Billing portal",caption:"Account review",findings:[
      finding("Invoices","Invoice access matches the brief.","The retest confirms that the sample invoice is visible only to its billing team.","All staff","Billing team","Fix confirmed"),
      finding("Receipts","Receipts stay with the account.","The delivery list now matches the account’s approved contacts.","Shared mailing list","Approved contacts","Fix confirmed"),
      finding("History","Changes are now recorded.","The retest captured who changed the sample billing address and when.","No change record","Change recorded","Fix confirmed"),
    ]},
  ],
  "financial-intelligence": [{
    name:"Account M-07",caption:"Two districts",findings:sampleTrail.map(([label, amount, time, detail], i) =>
      finding(label, ["The first payment arrives.", "A second district reports a loss.", "One account links both payments.", "A payment leaves M-07."][i],
        i === 3 ? "The three entries show a net change of ₹9,000. Other account activity and the opening balance are unknown." : detail,
        ["District A", "District B", "Combined receipts", "Bank statement"][i], amount,
        time + " · " + ["Incoming", "Incoming", "Subtotal", "Outgoing"][i])),
  }],
};
