import { ArrowRight, ArrowUpRight } from "lucide-react";
import "./solution-case.css";
import { products, type solutions } from "@/data/marketing";
import { ProductPreview } from "./ProductPreview";

const briefs = {
  malware: {
    team: "Release teams", question: "Ready to release?",
    deliverable: "App data report", outcome: "Transfers, destinations and evidence.",
    decision: "Hold QuickLoan 3.4 pending retest.",
  },
  osint: {
    team: "Investigators", question: "One company or two?",
    deliverable: "Information dossier", outcome: "Confirmed and uncertain links.",
    decision: "One registration. Mailbox owner unknown.",
  },
  llm: {
    team: "Operations teams", question: "Who approves renewal?",
    deliverable: "Cited review brief", outcome: "Obligations, pages and reviewers.",
    decision: "Confirm the renewal date.",
  },
  vapt: {
    team: "Security teams", question: "Which fixes passed the retest?",
    deliverable: "Retest report", outcome: "Access before and after fixes.",
    decision: "Two fixes passed. Review exports.",
  },
  "financial-intelligence": {
    team: "Financial investigators", question: "Who received both payments?",
    deliverable: "Proposed case summary", outcome: "Transfer timeline and missing records.",
    decision: "Request the opening balance.",
  },
};

export function Solution({solution}: {solution: (typeof solutions)[number]}) {
  const product = products.find(p => p.mode === solution.mode)!;
  const brief = briefs[solution.mode];
  return <div className="sc">
    <section className="sc-layout">
      <div className="sc-intro">
        <div className="sc-kicker">Solutions <span>/</span> {brief.team}</div>
        <h1>{solution.name}</h1>
        <p>{solution.intro}</p>
        <div className="rs-actions">
          <a href={"/live-lab?mode="+solution.mode} className="rs-pill">Open lab <ArrowUpRight size={16}/></a>
          <a href={"/products/"+product.slug} className="sc-guide">{solution.mode === "financial-intelligence" ? "Follow the money" : "View workflow"} <ArrowRight size={16}/></a>
        </div>
      </div>
      <ProductPreview mode={solution.mode}/>
    </section>
    <section className="sc-result">
      <div><small>Question</small><h2>{brief.question}</h2></div>
      <div><small>Report</small><h3>{brief.deliverable}</h3><p>{brief.outcome}</p></div>
      <div><small>Sample decision</small><p>{brief.decision}</p>
        <a className="rs-inline" href={"/contact?service="+product.slug}>Discuss case <ArrowUpRight size={16}/></a>
      </div>
    </section>
  </div>;
}
