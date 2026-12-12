import { ArrowRight, ArrowUpRight } from "lucide-react";
import { labSamples } from "@/data/lab";
import { products, type solutions } from "@/data/marketing";
import { SolutionCase } from "./SolutionCase";

const briefs = {
  malware: {
    team: "Release teams", question: "Can we release this app?",
    deliverable: "App data report", outcome: "Each transfer is paired with its destination and the evidence from the test run.",
    decision: "Hold the sample release until the team can explain or remove the transfer of messages and contacts.",
  },
  osint: {
    team: "Investigators", question: "Do two trading names point to one company?",
    deliverable: "Information dossier", outcome: "A dated relationship map separates verified links from those that need another source.",
    decision: "Link the two names using the matching company registration. Leave control of the shared mailbox unresolved.",
  },
  llm: {
    team: "Operations teams", question: "Who needs to approve the renewal?",
    deliverable: "Cited review brief", outcome: "A short draft pairs each obligation with a page reference and names the person who needs to review it.",
    decision: "Send the renewal to the contract owner. Confirm the renewal date before calculating the notice deadline.",
  },
  vapt: {
    team: "Security teams", question: "Which fixes passed the retest?",
    deliverable: "Retest report", outcome: "A before-and-after record shows what changed, what passed and which issues still need an owner.",
    decision: "Close the file sharing and invitation findings. Keep the export issue open for the next review.",
  },
  "financial-intelligence": {
    team: "Financial investigators", question: "Where did the two payments meet?",
    deliverable: "Proposed case summary", outcome: "A timeline would connect each transfer to its complaint and flag missing records for an officer.",
    decision: "Review both complaints together. Ask the bank for the opening balance before attributing the outgoing payment.",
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
          <a href={"/live-lab?mode="+solution.mode} className="rs-pill">Explore in lab <ArrowUpRight size={16}/></a>
          <a href={"/products/"+product.slug} className="sc-guide">See the workflow <ArrowRight size={16}/></a>
        </div>
      </div>
      <SolutionCase mode={solution.mode} sample={labSamples[solution.mode][0]}/>
    </section>
    <section className="sc-result">
      <div><small>Case question</small><h2>{brief.question}</h2></div>
      <div><small>What the team receives</small><h3>{brief.deliverable}</h3><p>{brief.outcome}</p></div>
      <div><small>Sample decision</small><p>{brief.decision}</p>
        <a className="rs-inline" href={"/contact?service="+product.slug}>Discuss your case <ArrowUpRight size={16}/></a>
      </div>
    </section>
  </div>;
}
