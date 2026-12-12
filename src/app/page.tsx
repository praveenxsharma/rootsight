import { ArrowRight } from "lucide-react";
import { FaqList, Hero, SectionHead, SiteFrame, TeamList } from "@/components/rootsight/Marketing";
import { WorkflowExplorer } from "@/components/rootsight/Workflow";
import { RootsightContactSection } from "@/components/stay22/RootsightContactSection";
import { Investigation } from "@/components/rootsight/Investigation";
import { ResearchNotes } from "@/components/rootsight/ResearchNotes";
import { ProjectGlobe } from "@/components/rootsight/ProjectGlobe";
import { ProductIndex } from "@/components/rootsight/ProductIndex";
import "@/components/rootsight/home.css";

export default function HomePage() {
  return <SiteFrame darkHeader>
    <div className="rs-opening"><Hero/><ProductIndex/></div>
    <WorkflowExplorer/>
    <section id="why-rootsight" className="rs-world">
      <ProjectGlobe/>
      <div className="rs-world-panel" data-reveal>
        <div>Why Rootsight</div>
        <h2>From a signal<br/>to its source.</h2>
        <p>Compare what the code says with what the app does. Keep the evidence on your own servers.</p>
        <a className="rs-inline" href="/company/about">Our approach <ArrowRight size={16}/></a>
      </div>
    </section>
    <Investigation/>
    <section id="research" className="rs-section rs-notes">
      <div className="rs-section-head" data-reveal>
        <h2>Research notes.</h2>
        <a className="rs-inline" href="/research">Browse all notes <ArrowRight size={16} aria-hidden="true"/></a>
      </div>
      <ResearchNotes/>
    </section>
    <section id="team" className="rs-section rs-tint"><SectionHead title="Our team."/><TeamList/><a className="rs-inline" href="/company/team">Meet the team <ArrowRight size={16} aria-hidden="true" /></a></section>
    <section id="faq" className="rs-section rs-faq-layout"><SectionHead title="Common questions."/><FaqList/></section>
    <RootsightContactSection/>
  </SiteFrame>;
}
