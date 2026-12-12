import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/content";

const principles = [
  ["Trace the source", "We run an app in isolation and compare the traffic we see with the permissions it requests.", "/solutions/unified-malware-analysis"],
  ["Show the limits", "A shared account can connect two complaints. Our sample shows which questions the records leave open.", "/solutions/financial-trail"],
  ["Keep control", "Review documents on your own infrastructure. A person checks the cited passages before a draft goes out.", "/solutions/document-review"],
];

export function AboutPage() {
  return <div className="edition about">
    <section className="about-hero">
      <img className="edition-scene" src="/images/rootsight-aperture.webp" alt="" fetchPriority="high"/>
      <div className="about-statement edition-enter">
        <p className="edition-label">Why Rootsight</p>
        <h1>Follow the<br/><em>evidence.</em></h1>
        <p>We help security teams trace where data goes and investigators check what the records prove.</p>
      </div>
      <a href="#approach"><ArrowDown size={17} aria-hidden="true"/> Our approach</a>
    </section>
    <section className="about-method" id="approach">
      <div data-reveal>
        <h2>How we work.</h2>
        <p>Rootsight Cyber Technologies is a Startup India (DPIIT) registered company based in {SITE_CONFIG.streetAddress}, {SITE_CONFIG.location}.</p>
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
