import { ArrowRight } from "lucide-react";
import { Cases, FaqList, Hero, SectionHead, SiteFrame, Stats, TeamList, WhySection } from "@/components/rootsight/Marketing";
import { WorkflowExplorer } from "@/components/rootsight/Workflow";
import { RootsightContactSection } from "@/components/stay22/RootsightContactSection";
import { Investigation } from "@/components/rootsight/Investigation";
import { ResearchNotes } from "@/components/rootsight/ResearchNotes";

export default function HomePage() {
  return <SiteFrame home><Hero/><Stats/>
    <section className="rs-section" id="products"><div id="solutions"/><SectionHead title="Security workflows."/><WorkflowExplorer/></section>
    <section id="why-rootsight" className="rs-section rs-tint"><WhySection/></section>
    <Investigation/>
    <section id="case-studies" className="rs-section"><SectionHead title="Case studies."/><Cases/></section>
    <section id="research" className="rs-section rs-notes"><SectionHead title="Research notes."/><ResearchNotes/></section>
    <section id="team" className="rs-section rs-tint"><SectionHead title="The people behind Rootsight."/><TeamList/><a className="rs-inline" href="/company/team">Meet the team <ArrowRight size={16} aria-hidden="true" /></a></section>
    <section id="faq" className="rs-section rs-faq-layout"><SectionHead title="Questions about working with us?"/><FaqList/></section>
    <RootsightContactSection/>
  </SiteFrame>;
}
