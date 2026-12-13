import { Investigator } from "./Investigator";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/content";

const principles = [
  ["Trace the source", "Compare permissions with traffic.", "/solutions/unified-malware-analysis"],
  ["Show the limits", "One account. Owner unknown.", "/solutions/financial-trail"],
  ["Keep control", "Verify citations on your servers.", "/solutions/document-review"],
];

export function AboutPage() {
  return <div className="edition about">
    <section className="about-hero">
      <Investigator/>
      <div className="about-statement edition-enter">
        <p className="edition-label">Why Rootsight</p>
        <h1>Follow the<br/><em>evidence.</em></h1>
      </div>
      <a href="#approach"><ArrowDown size={17} aria-hidden="true"/> Our approach</a>
    </section>
    <section className="about-method" id="approach">
      <div data-reveal>
        <h2>How we work.</h2>
        <p>DPIIT registered · {SITE_CONFIG.streetAddress}, {SITE_CONFIG.location}.</p>
        <a className="rs-inline" href="/company/team">Meet our team <ArrowRight size={16}/></a>
      </div>
      <ol>
        {principles.map(([title, text, url], i) => <li key={url} data-reveal>
          <a href={url}><span className="edition-label">0{i + 1}</span>
            <div><h3>{title}</h3><p>{text}</p></div><ArrowUpRight size={21} strokeWidth={1.5}/>
          </a>
        </li>)}
      </ol>
    </section>
  </div>;
}
