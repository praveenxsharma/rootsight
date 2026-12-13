export const products = [
  {
    slug: "malware-analyzer", name: "Malware Analyzer", mode: "malware" as const,
    field: "Application security", title: "Where does app data go?",
    intro: "Match app code to traffic captured in a sandbox.",
    records: ["Build","Action","Data sent","Decision"],
    caseTitle: "QuickLoan release review", finding: "QuickLoan sent messages and contacts during a loan estimate. Hold release pending review.",
  },
  {
    slug: "osint-pipeline", name: "OSINT Pipeline", mode: "osint" as const,
    field: "Investigation intelligence", title: "Which records match?",
    intro: "Link public profiles and domains to their original sources.",
    records: ["Directory","Archive","Registry","Assessment"],
    caseTitle: "Two trading names", finding: "Northwind Studio and Northwind Editions share registration NW-041. Mailbox control remains unknown.",
  },
  {
    slug: "llm-automation", name: "LLM Automation", mode: "llm" as const,
    field: "Private AI", title: "Review documents privately.",
    intro: "Run a local model to flag alerts and draft reports for review.",
    records: ["Agreement","Notice period","Source","Missing date"],
    caseTitle: "Renewal deadline", finding: "Section 4 requires 30 days’ notice. The contract owner needs to confirm the renewal date.",
  },
  {
    slug: "vapt-services", name: "VAPT Services", mode: "vapt" as const,
    field: "Security assurance", title: "Ready to release?",
    intro: "Combine manual testing with automated checks. Verify fixes before release.",
    records: ["Builds","File sharing","Invitations","Exports"],
    caseTitle: "Workspace access retest", finding: "Build 2.8.1 restricted file sharing and expired old invitations. Members could still export files.",
  },
  {
    slug: "financial-intelligence", name: "Financial Intelligence", mode: "financial-intelligence" as const,
    field: "Concept in development", title: "What connects two complaints?",
    intro: "This concept would match complaints to bank transfers and flag shared accounts.",
    records: ["Complaint A","Complaint B","Recipient","Transfer out"],
    caseTitle: "Cross-district money trail", finding: "Two payments reached M-07 within 14 minutes. The next transfer needs a full statement.",
  },
];
export type Product = (typeof products)[number];
export const audiences = [
  {slug: "security-teams", name: "Security teams", intro: "Trace app activity and prioritise fixes.", products: [0, 3]},
  {slug: "investigators", name: "Investigators", intro: "Check public records for shared identifiers.", products: [1, 0, 4]},
  {slug: "operations-teams", name: "Operations teams", intro: "Review documents and alerts privately.", products: [2, 3]},
];

export const solutions = [
  {
    slug: "threat-mapping", mode: "osint", name: "Threat Mapping and Information Dossier",
    summary: "Public posts from Telegram, Instagram, X and other sources.",
    intro: "Connect public posts on Telegram, Instagram and X to domain records.",
  },
  {
    slug: "unified-malware-analysis", mode: "malware", name: "Unified Malware Analysis Platform",
    summary: "App permissions and observed traffic in one report.",
    intro: "See which data left the device and where it went.",
  },
  {
    slug: "financial-trail", mode: "financial-intelligence", name: "Financial Trail",
    summary: "A concept for linking complaints through shared accounts.",
    intro: "A concept for tracing payments from separate complaints to one account.",
  },
  {
    slug: "document-review", mode: "llm", name: "Private Document Review",
    summary: "Draft summaries with citations for human review.",
    intro: "Check each draft against the original text before approval.",
  },
  {
    slug: "security-assessment", mode: "vapt", name: "Security Assessment",
    summary: "Verified issues, prioritised fixes and retest results.",
    intro: "Prioritise release risks, assign fixes and verify the results.",
  },
] as const;
export const questions = [
  ["Where does my app send data?", "Our sandbox report lists each destination and the data sent."],
  ["Can our data stay on-site?", "Yes. We support on-site, air-gapped and private cloud deployments."],
  ["Does the lab need real case files?", "No. All lab records are fictional."],
  ["What happens after a security test?", "We rank risks, recommend fixes and retest."],
];
export type MenuLink = {
  title: string;
  detail: string;
  href: string;
  caption: string;
  preview?: Product["mode"];
  illustration?: Product["mode"];
};

export const teamLinks = audiences.map(a => ({title: a.name, detail: a.intro, href: "/solutions/" + a.slug}));
export const groups: { name: string; links: MenuLink[] }[] = [
  {name: "Product", links: products.map(p => ({title: p.name, detail: p.intro, href: "/products/" + p.slug, caption: p.field, preview: p.mode}))},
  {name: "Solutions", links: solutions.map(s => ({title: s.name, detail: s.summary, href: "/solutions/" + s.slug, caption: "", illustration: s.mode}))},
  {name: "Resources", links: [
    {title: "Live lab", detail: "Try five sample cases.", href: "/live-lab", caption: "Interactive"},
    {title: "Case studies", detail: "Review field findings.", href: "/case-studies", caption: "Research"},
    {title: "Research notes", detail: "Lab notes and guides.", href: "/research", caption: "Library"},
    {title: "FAQ", detail: "Data, privacy and testing.", href: "/faq", caption: "Support"},
  ]},
  {name: "Company", links: [
    {title: "Why Rootsight", detail: "How we handle evidence.", href: "/company/about", caption: "Company"},
    {title: "Our team", detail: "Meet the team.", href: "/company/team", caption: "People"},
    {title: "Contact", detail: "Talk to a founder.", href: "/contact", caption: "Get in touch"},
  ]},
];
export const demoHref = "/contact?enquiry=demo";

export const footerResources = [
  { title: "Privacy policy", href: "/privacy", detail: "Ask how Rootsight handles your data." },
  { title: "Terms of engagement", href: "/terms", detail: "Request terms for your project." },
  { title: "Responsible disclosure", href: "/responsible-disclosure", detail: "Report a Rootsight security issue." },
];
