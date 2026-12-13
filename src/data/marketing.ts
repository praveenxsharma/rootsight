export const products = [
  {
    slug: "malware-analyzer", name: "Malware Analyzer", mode: "malware" as const,
    field: "Application security", title: "Where does app data go?",
    intro: "Match app code to network traffic.",
    records: ["Build","Action","Data sent","Decision"],
    caseTitle: "QuickLoan release review", finding: "QuickLoan sent messages and contacts during a loan estimate.",
  },
  {
    slug: "osint-pipeline", name: "OSINT Pipeline", mode: "osint" as const,
    field: "Investigation intelligence", title: "Which records match?",
    intro: "Connect profiles, domains and sources.",
    records: ["Directory","Archive","Registry","Assessment"],
    caseTitle: "Two trading names", finding: "Two names share registration NW-041.",
  },
  {
    slug: "llm-automation", name: "LLM Automation", mode: "llm" as const,
    field: "Private AI", title: "When is notice due?",
    intro: "Review documents and alerts privately.",
    records: ["Agreement","Notice period","Source","Missing date"],
    caseTitle: "Renewal deadline", finding: "30 days’ notice. Renewal date missing.",
  },
  {
    slug: "vapt-services", name: "VAPT Services", mode: "vapt" as const,
    field: "Security assurance", title: "Ready to release?",
    intro: "Test for risks and verify fixes.",
    records: ["Builds","File sharing","Invitations","Exports"],
    caseTitle: "Workspace access retest", finding: "Two fixes verified. Exports still open.",
  },
  {
    slug: "financial-intelligence", name: "Financial Intelligence", mode: "financial-intelligence" as const,
    field: "Concept in development", title: "What connects two complaints?",
    intro: "Trace payments across complaints.",
    records: ["Jaipur","Ajmer","Recipient","Transfer out"],
    caseTitle: "Cross-district money trail", finding: "Two credits reached M-07 in 14 minutes.",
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
    summary: "Public posts from Telegram, Instagram and X.",
    intro: "Link Telegram, Instagram and X posts to domains.",
  },
  {
    slug: "unified-malware-analysis", mode: "malware", name: "Unified Malware Analysis Platform",
    summary: "Permissions and network traffic.",
    intro: "See what left the device and where it went.",
  },
  {
    slug: "financial-trail", mode: "financial-intelligence", name: "Financial Trail",
    summary: "Find shared accounts across complaints.",
    intro: "A concept for tracing payments to a shared account.",
  },
  {
    slug: "document-review", mode: "llm", name: "Private Document Review",
    summary: "Summaries with source citations.",
    intro: "Verify each summary against its source.",
  },
  {
    slug: "security-assessment", mode: "vapt", name: "Security Assessment",
    summary: "Findings, fixes and retests.",
    intro: "Prioritise risks and verify fixes.",
  },
] as const;
export const questions = [
  ["Can I trace app traffic?", "The sandbox lists destinations and data sent."],
  ["Can our data stay on-site?", "Yes. Choose on-site, air-gapped or private cloud."],
  ["Does the lab need my data?", "No. All lab records are fictional."],
  ["What follows a security test?", "We rank risks, recommend fixes and retest."],
];
export type MenuLink = {
  title: string;
  detail: string;
  href: string;
  preview?: Product["mode"];
  illustration?: Product["mode"];
};

export const teamLinks = audiences.map(a => ({title: a.name, detail: a.intro, href: "/solutions/" + a.slug}));
export const groups: { name: string; links: MenuLink[] }[] = [
  {name: "Product", links: products.map(p => ({title: p.name, detail: p.intro, href: "/products/" + p.slug, preview: p.mode}))},
  {name: "Solutions", links: solutions.map(s => ({title: s.name, detail: s.summary, href: "/solutions/" + s.slug, illustration: s.mode}))},
  {name: "Resources", links: [
    {title: "Live lab", detail: "Try five sample cases.", href: "/live-lab"},
    {title: "Case studies", detail: "Review field findings.", href: "/case-studies"},
    {title: "Research notes", detail: "Lab notes and guides.", href: "/research"},
    {title: "FAQ", detail: "Data, privacy and testing.", href: "/faq"},
  ]},
  {name: "Company", links: [
    {title: "Why Rootsight", detail: "How we handle evidence.", href: "/company/about"},
    {title: "Our team", detail: "Meet the team.", href: "/company/team"},
    {title: "Contact", detail: "Talk to a founder.", href: "/contact"},
  ]},
];


export const footerResources = [
  { title: "Privacy policy", href: "/privacy", detail: "Ask how Rootsight handles your data." },
  { title: "Terms of engagement", href: "/terms", detail: "Request terms for your project." },
  { title: "Responsible disclosure", href: "/responsible-disclosure", detail: "Report a Rootsight security issue." },
];
