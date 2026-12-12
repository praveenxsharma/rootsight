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
    slug: "shared-account", type: "Investigation note", title: "One account, two complaints",
    image: "rootsight-rings.webp", mode: "financial-intelligence", action: "Inspect records",
    paragraphs: [
      "In this fictional case, two payments reached one account 14 minutes apart.",
      "₹30,000 came in. ₹21,000 went out.",
      "An earlier balance could explain the outflow. Ownership remains unknown.",
    ],
  },
  {
    slug: "app-permissions", type: "Lab note", title: "Did the app send messages?",
    image: "tech-investigator-osint.jpg", mode: "malware", action: "Open the sample app",
    paragraphs: [
      "A sample loan app requests SMS access.",
      "The sandbox shows messages and contacts leaving the phone.",
      "Repeat the test after the fix.",
    ],
  },
  {
    slug: "trading-names", type: "Public records", title: "Two trading names, one mailbox",
    image: "tech-hero-desk.jpg", mode: "osint", action: "Compare the records",
    paragraphs: [
      "Two Northwind names share a mailbox. A shared office could explain it.",
      "The catalogue and company filing also share a registration number.",
      "That confirms one company. Who reads the mail remains unclear.",
    ],
  },
  {
    slug: "notice-period", type: "Document review", title: "The missing renewal date",
    image: "desk-studio-real.jpg", mode: "llm", action: "Check the cited passages",
    paragraphs: [
      "The sample contract requires 30 days’ written notice.",
      "Section 4 omits the renewal date, so the deadline is unknown.",
      "Ask the contract owner for that date.",
    ],
  },
  {
    slug: "retest", type: "Security review", title: "Which fix is still open?",
    image: "tech-datacenter-radar.jpg", mode: "vapt", action: "Review the retest",
    paragraphs: [
      "Files are now team-only. Invitations expire after seven days.",
      "Every member can still export files despite an owner-only policy.",
      "Assign the export issue and schedule another test.",
    ],
  },
];
