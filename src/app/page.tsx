import { ArrowUpRight } from "lucide-react";
import { FaqList, Hero, SectionHead, SiteFrame } from "@/components/rootsight/Marketing";
import { Platform } from "@/components/rootsight/Platform";
import { RootsightContactSection } from "@/components/stay22/RootsightContactSection";
import { Opening } from "@/components/rootsight/Opening";
import { ResearchNotes } from "@/components/rootsight/ResearchNotes";
import { team } from "@/data/founders";

export default function HomePage() {
  return <SiteFrame>
    <Opening><Hero/></Opening>
    <Platform/>
    <section className="folio-people" id="team">
      <h2 id="why-rootsight">Who we are</h2>
      <p>Cybersecurity researchers and engineers in Jaipur.</p>
      <div>{team.map(member=><a key={member.id} href={"/company/team#"+member.id}>
        {member.photo && <img loading="lazy" src={member.photo} alt=""/>}
        <span>{member.name}</span>
      </a>)}</div>
      <a className="ink-button" href="/company/about">Why Rootsight</a>
    </section>
    <section id="research" className="rs-section rs-notes">
      <div className="rs-section-head">
        <h2>Research notes</h2>
        <a className="rs-inline" href="/research">All notes <ArrowUpRight size={16} aria-hidden="true"/></a>
      </div>
      <ResearchNotes/>
    </section>
    <section id="faq" className="rs-section rs-faq-layout"><SectionHead title="FAQ"/><FaqList/></section>
    <RootsightContactSection/>
  </SiteFrame>;
}
