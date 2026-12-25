import { ArrowDown, ArrowUpRight } from "lucide-react";
import { SiteFrame } from "@/components/rootsight/Marketing";
import { RootsightContactSection } from "@/components/stay22/RootsightContactSection";
import { SignalPlate } from "@/components/redesign/SignalPlate";
import { Workshop } from "@/components/redesign/Workshop";
import {
  Practice,
  ReadingRoom,
  PeopleQuestions,
} from "@/components/redesign/ReadingRoom";
export default function HomePage() {
  return (
    <SiteFrame hasContactForm>
      <section className="dr-hero" id="hero">
        <div className="dr-hero-wrap">
          <div className="dr-hero-copy">
            <p className="dr-tag">
              <i /> Rootsight / Investigation systems
            </p>
            <h1>
              Follow the
              <br />
              <em>evidence.</em>
            </h1>
            <p className="dr-intro">
              Trace what leaves an app, compare public records and review
              sensitive documents on your own infrastructure.
            </p>
            <div className="dr-actions">
              <a className="dr-btn" href="#products">
                Explore workflows <ArrowDown size={17} />
              </a>
              <a className="dr-plain" href="/live-lab">
                Enter the live lab <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
          <SignalPlate />
        </div>
        <div className="dr-meta">
          <span>Rootsight Cyber Technologies</span>
          <span>Application security · Investigation · Private AI</span>
          <span>Jaipur, India</span>
        </div>
      </section>
      <Workshop />
      <nav
        id="solutions"
        className="dr-quick"
        aria-label="Interactive case files"
      >
        <span className="dr-tag">Case files</span>
        <a href="/walkthroughs#solutions">Compare sample workflows ↗</a>
        <a id="case-studies" href="/case-studies">
          Read case studies ↗
        </a>
        <a id="live-lab" href="/walkthroughs#live-lab">
          Follow the money trail ↗
        </a>
      </nav>
      <Practice />
      <ReadingRoom />
      <PeopleQuestions />
      <RootsightContactSection />
    </SiteFrame>
  );
}
