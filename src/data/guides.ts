import type { Product } from "./marketing";
import { sampleTrail } from "./evidence";

const [a, b, account, transfer] = sampleTrail;

type Guide = {
  volume: string;
  heading: [string, string];
  chapters: string[];
  sample: string;
  examples: Record<string, string>;
};

export const guides: Record<Product["mode"], Guide> = {
  malware: {
    volume: "02", heading: ["Where does", "app data go?"], sample: "QuickLoan",
    chapters: ["The test build", "Inside the sandbox", "Outbound traffic", "The release decision"],
    examples: {
      scope: "The team reviews a loan calculator before its Android release.",
      first: "The app requests access to messages and contacts. A loan estimate needs neither.",
      second: "The reviewer calculates a sample loan on a test phone with fictional contacts.",
      libraries: "An analytics library appears in the build. The team adds it to the review.",
      traffic: "Test messages and contacts reach an external service during the session.",
      review: "The team compares the observed transfers with the app’s stated purpose.",
      verify: "The capture confirms a transfer. The permission list alone could not show that.",
      report: "The release owner pauses rollout pending a fix and another sandbox run.",
    },
  },
  osint: {
    volume: "03", heading: ["Which records", "belong together?"], sample: "Northwind",
    chapters: ["The public record", "Two trading names", "Checking the link", "A cited dossier"],
    examples: {
      scope: "Did Northwind Studio previously publish as Northwind Editions?",
      first: "A public announcement mentions the studio. The analyst keeps its date and source.",
      second: "Two editions of a catalogue list the same domain under different names.",
      review: "A shared mailbox links the listings. It could also belong to a shared office.",
      verify: "The catalogue and the company filing both carry registration NW-041.",
      timeline: "The earlier catalogue lists Editions. The later one uses Studio.",
      gaps: "The records do not establish who manages the shared mailbox.",
      report: "The dossier cites the filing for the company match and leaves mailbox control open.",
    },
  },
  llm: {
    volume: "04", heading: ["What needs", "a human review?"], sample: "Vendor agreement",
    chapters: ["The review brief", "Relevant clauses", "A cited draft", "Final approval"],
    examples: {
      scope: "A contract owner wants to know when a supplier agreement renews.",
      first: "The owner approves the signed agreement for review and excludes earlier drafts.",
      extract: "Section 4 on page 6 describes annual renewal and a 30-day notice period.",
      alerts: "Two reminders refer to the same renewal. The draft groups them together.",
      second: "The draft flags written notice at least 30 days before renewal.",
      review: "The reviewer checks the clause. The agreement gives no calendar date.",
      verify: "Section 5 names the contract owner as the person who must sign off.",
      report: "The summary includes both clauses and asks the owner to confirm the date.",
    },
  },
  vapt: {
    volume: "05", heading: ["Is the release", "ready to ship?"], sample: "Team workspace",
    chapters: ["Release scope", "Review findings", "Fixes and retests", "Remaining risks", "The handoff"],
    examples: {
      scope: "The release team asks for a review of file sharing, invitations and exports.",
      first: "The brief limits project files to members of the assigned team.",
      second: "A sample file was visible to another team during the review.",
      verify: "The owner confirms that cross-team access conflicts with the sharing policy.",
      review: "The team prioritises restricting files and retiring old invitations.",
      retest: "The reviewer repeats the agreed checks on the updated workspace.",
      closed: "Files are now restricted to their team. Invitations expire after seven days.",
      gaps: "Export permissions still exceed the agreed scope. The owner schedules follow-up.",
      report: "The handoff separates two verified changes from the outstanding export issue.",
    },
  },
  "financial-intelligence": {
    volume: "01", heading: ["What connects", "two complaints?"], sample: "M-07",
    chapters: ["Two complaints", "A shared recipient", "The money trail", "An officer’s decision"],
    examples: {
      scope: `Complaint A records ${a[1]}. A second district reports a loss of ${b[1]}.`,
      bank: `Two credits appear on the statement for M-07 at ${a[2]} and ${b[2]}.`,
      first: `Each complaint matches one credit. Together they account for ${account[1]}.`,
      second: "Both payments reached M-07. Who controlled that account is still an open question.",
      timeline: `At ${transfer[2]}, ${transfer[1]} left M-07. Its opening balance is unknown.`,
      review: "Only eight minutes separate the second credit and the outgoing payment. The timing merits review.",
      verify: "The officer could ask the bank for the opening balance and the recipient of the outgoing transfer.",
      report: "The report would show a shared recipient and a net change of ₹9,000 across these three entries.",
    },
  },
};
