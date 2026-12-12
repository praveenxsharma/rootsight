export const products = [
  {
    slug: "malware-analyzer", name: "Malware Analyzer", mode: "malware" as const,
    field: "Application security", title: "See where your application sends data.",
    intro: "Inspect app code and trace outbound traffic in an isolated sandbox. Connect each observed destination to the evidence behind it.",
    records: ["Application manifest", "SDK inventory", "Network capture", "Destination report"],
    caseTitle: "Third-party app review", finding: "We found a third-party SDK sending user telemetry to an undocumented endpoint before release.",
  },
  {
    slug: "osint-pipeline", name: "OSINT Pipeline", mode: "osint" as const,
    field: "Investigation intelligence", title: "Follow the links between public records.",
    intro: "Bring public accounts, domains and records into one investigation. Follow relationships back to their sources and hand over a single report.",
    records: ["Public record", "Domain history", "Entity relationship", "Evidence timeline"],
    caseTitle: "Public records and linked accounts", finding: "The pipeline linked public accounts and domains into one investigation report.",
  },
  {
    slug: "llm-automation", name: "LLM Automation", mode: "llm" as const,
    field: "Private AI", title: "Give repetitive work a private workflow.",
    intro: "Connect document review, alert triage and reporting to a language model running in your own environment. Keep your team in control of the result.",
    records: ["Source document", "Triage notes", "Evidence citations", "Reviewed summary"],
    caseTitle: "Private workflow deployment", finding: "A private LLM workflow streamlined document review, alert triage, and reporting.",
  },
  {
    slug: "vapt-services", name: "VAPT Services", mode: "vapt" as const,
    field: "Security assurance", title: "Find the gaps before release.",
    intro: "Bring manual and automated security reviews together across applications and infrastructure. Prioritise verified findings, fix them and retest.",
    records: ["Scope of review", "Control assessment", "Remediation notes", "Retest report"],
    caseTitle: "Pre-launch security review", finding: "Manual testing uncovered linked security flaws. The team received fixes and a retest.",
  },
  {
    slug: "gandiv", name: "GANDIV", mode: "gandiv" as const,
    field: "Financial investigations", title: "Trace stolen funds across complaints.",
    intro: "GANDIV links fraud complaints and bank records to show where money moved, which accounts recur and what investigators should review first.",
    records: ["Complaint register", "Transfer history", "Shared accounts", "Investigator report"],
    caseTitle: "Cross-district money trail",
    finding: "GANDIV shows investigators when transfers from separate complaints reached the same account.",
  },
];
export type Product = (typeof products)[number];
export const audiences = [
  {slug: "security-teams", name: "Security teams", intro: "Trace application behaviour and prioritise verified security findings.", products: [0, 3]},
  {slug: "investigators", name: "Investigators", intro: "Correlate public records and review the evidence behind each connection.", products: [1, 0, 4]},
  {slug: "operations-teams", name: "Operations teams", intro: "Bring private AI into document-heavy workflows and security reporting.", products: [2, 3]},
];
export const questions = [
  ["Where does my app send data?", "We inspect the code, then run the app in an isolated environment. The report shows which servers it contacted and what it sent during the test."],
  ["Can our data stay on-site?", "Yes. We support on-premises and air-gapped deployments. You can also run a private deployment in your own cloud."],
  ["Can we try GANDIV without sharing case files?", "Yes. The public lab uses fictional complaints and transfers. For official work, GANDIV can run offline on your own servers, with training data kept separate."],
  ["What happens after a security test?", "You get verified findings, a risk rating for each issue, and recommended fixes. Once your team makes the changes, we retest them."],
];
export type MenuLink = {
  title: string;
  detail: string;
  href: string;
  caption: string;
  preview?: Product["mode"];
};

export const groups: { name: string; links: MenuLink[] }[] = [
  {name: "Product", links: products.map(p => ({title: p.name, detail: p.intro, href: "/products/" + p.slug, caption: p.field, preview: p.mode}))},
  {name: "Solutions", links: audiences.map(a => ({title: a.name, detail: a.intro, href: "/solutions/" + a.slug, caption: "Solutions"}))},
  {name: "Resources", links: [
    {title: "Live lab", detail: "Explore five workflows with sample data.", href: "/live-lab", caption: "Interactive"},
    {title: "Case studies", detail: "Read findings from the field.", href: "/case-studies", caption: "Research"},
    {title: "Research notes", detail: "Read lab observations and team guides.", href: "/research", caption: "Library"},
    {title: "FAQ", detail: "Answers on data, privacy and testing.", href: "/faq", caption: "Support"},
  ]},
  {name: "Company", links: [
    {title: "Why Rootsight", detail: "Our approach to evidence, automation and private deployment.", href: "/company/about", caption: "Company"},
    {title: "Our team", detail: "Meet the people behind Rootsight.", href: "/company/team", caption: "People"},
    {title: "Contact", detail: "Speak with a founder about your project.", href: "/contact", caption: "Get in touch"},
  ]},
];
export const demoHref = "/contact?enquiry=demo";

export const footerResources = [
  { title: "Privacy policy", href: "/privacy", detail: "Request the RootSight privacy policy or ask about how we handle your information." },
  { title: "Terms of engagement", href: "/terms", detail: "Request the terms that apply to a RootSight project or service." },
  { title: "Responsible disclosure", href: "/responsible-disclosure", detail: "Report a security issue affecting RootSight or its services." },
];
