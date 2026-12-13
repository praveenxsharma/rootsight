import { ArrowRight, ArrowUpRight } from "lucide-react";
import { labSamples } from "@/data/lab";
import { products, type solutions } from "@/data/marketing";
import { SolutionCase } from "./SolutionCase";

const briefs = {
  malware: {
    team: "Release teams", question: "Can we release this app?",
    deliverable: "App data report", outcome: "Each transfer shows its destination and supporting evidence.",
    decision: "Hold QuickLoan 3.4 until a retest clears the transfer.",
  },
  osint: {
    team: "Investigators", question: "One company or two?",
    deliverable: "Information dossier", outcome: "A dated map marks confirmed and uncertain links.",
    decision: "The registration matches. Mailbox ownership remains unclear.",
  },
  llm: {
    team: "Operations teams", question: "Who approves renewal?",
    deliverable: "Cited review brief", outcome: "Each obligation includes a page reference and reviewer.",
    decision: "Ask the contract owner for the missing renewal date.",
  },
  vapt: {
    team: "Security teams", question: "Which fixes passed the retest?",
    deliverable: "Retest report", outcome: "Compare access before and after each fix.",
    decision: "Build 2.8.1 passed two checks. Keep exports open for review.",
  },
  "financial-intelligence": {
    team: "Financial investigators", question: "Who received both payments?",
    deliverable: "Proposed case summary", outcome: "A timeline would link complaints and flag missing records.",
    decision: "Request the opening balance before tracing the outgoing funds.",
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
      <SolutionCase mode={solution.mode} sample={labSamples[solution.mode][0]}/>
    </section>
    <section className="sc-result">
      <div><small>Question</small><h2>{brief.question}</h2></div>
      <div><small>Report</small><h3>{brief.deliverable}</h3><p>{brief.outcome}</p></div>
      <div><small>Sample decision</small><p>{brief.decision}</p>
        <a className="rs-inline" href={"/contact?service="+product.slug}>Discuss this case <ArrowUpRight size={16}/></a>
      </div>
    </section>
  </div>;
}
