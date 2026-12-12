import type { Product } from "./marketing";

type Note = {
  slug: string;
  type: string;
  title: string;
  image: string;
  paragraphs: string[];
  mode: Product["mode"];
  action: string;
};

export const notes: Note[] = [
  {
    slug: "shared-account", type: "Investigation note", title: "What a shared bank account can tell us",
    image: "rootsight-rings.webp", mode: "financial-intelligence", action: "Inspect the sample records",
    paragraphs: [
      "In the fictional Financial Intelligence case, two complaints name the same recipient 14 minutes apart.",
      "The account received ₹30,000 and sent ₹21,000. Some of that payment could have come from an earlier balance.",
      "Record the shared account. Leave ownership and the source of the outgoing funds open.",
    ],
  },
  {
    slug: "app-permissions", type: "Lab note", title: "When an app permission becomes evidence",
    image: "tech-investigator-osint.jpg", mode: "malware", action: "Open the sample app",
    paragraphs: [
      "The sample loan app requests access to text messages. Did any leave the device?",
      "In the sample run, the sandbox records messages and contacts going to an external server.",
      "After a fix, repeat the test and check for the same transfer.",
    ],
  },
  {
    slug: "trading-names", type: "Public records", title: "Two trading names, one mailbox",
    image: "tech-hero-desk.jpg", mode: "osint", action: "Compare the records",
    paragraphs: [
      "In our sample catalogue, Northwind Studio and Northwind Editions list the same email address. A shared office could explain that.",
      "A company filing supplies a stronger link. Its registration number matches the one printed in the catalogue.",
      "The names belong to one registered entity. Who reads the email remains an open question.",
    ],
  },
  {
    slug: "notice-period", type: "Document review", title: "A deadline the draft can’t give you",
    image: "desk-studio-real.jpg", mode: "llm", action: "Check the cited passages",
    paragraphs: [
      "A sample contract asks for written notice 30 days before renewal. A reviewer wants the last day to cancel.",
      "Section 4 gives the notice period but leaves out the renewal date. Any calendar deadline in the draft would be a guess.",
      "Keep the citation and ask the contract owner for the missing date.",
    ],
  },
  {
    slug: "retest", type: "Security review", title: "What stays open after a retest?",
    image: "tech-datacenter-radar.jpg", mode: "vapt", action: "Review the retest",
    paragraphs: [
      "The sample workspace now limits shared files to one team. Old invitations expire after seven days.",
      "One issue remains. Everyone in the workspace can still export files, even though only owners should have that permission.",
      "Close the first two findings and give the export issue an owner and a follow-up date.",
    ],
  },
];
