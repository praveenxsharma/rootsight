import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { SiteFrame } from "@/components/rootsight/Marketing";
import { RootsightContactSection } from "@/components/stay22/RootsightContactSection";
import { Workshop } from "@/components/redesign/Workshop";
import {
  Practice,
  ReadingRoom,
  PeopleQuestions,
} from "@/components/redesign/ReadingRoom";
export default function HomePage() {
  return (
    <SiteFrame hasContactForm>
      <section id="hero" className="fj-cover">
        <div className="fj-imprint">
          <span>Rootsight / Field journal</span>
          <span>Jaipur, India</span>
          <span>Cybersecurity &amp; automation</span>
        </div>
        <div className="fj-front">
          <div className="fj-lead">
            <p className="dr-tag">The investigative practice</p>
            <h1>
              Read the <em>evidence.</em>
            </h1>
            <p className="fj-deck">
              A field guide to investigating applications, public records and
              private documents. Start with a source. Keep the original in view.
            </p>
            <div className="dr-actions">
              <a className="dr-btn" href="#products">
                Browse the toolkit <ArrowDown size={16} />
              </a>
              <a className="dr-plain" href="/live-lab">
                Try the live lab <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
          <figure className="fj-cover-plate">
            <Image
              src="/images/rootsight-aperture.webp"
              alt="An architectural opening frames a landscape beyond."
              width={1860}
              height={845}
              sizes="(max-width: 390px) 375px, (max-width: 650px) 92vw, 58vw"
              quality={85}
              priority
            />
            <figcaption>
              <b>Plate 01</b>
              <span>A change in perspective.</span>
            </figcaption>
          </figure>
        </div>
        <nav className="fj-contents" aria-label="In this edition">
          <b>In this edition</b>
          <a href="#research">Field notes ↓</a>
          <a href="#products">Capabilities ↓</a>
          <a href="#team">People ↓</a>
        </nav>
      </section>
      <ReadingRoom />
      <Workshop />
      <nav
        id="solutions"
        className="dr-quick"
        aria-label="Interactive case files"
      >
        <span className="dr-tag">On the record</span>
        <a href="/walkthroughs#solutions">Compare sample workflows ↗</a>
        <a id="case-studies" href="/case-studies">
          Read case studies ↗
        </a>
        <a id="live-lab" href="/walkthroughs#live-lab">
          Follow the money trail ↗
        </a>
      </nav>
      <Practice />
      <PeopleQuestions />
      <RootsightContactSection />
    </SiteFrame>
  );
}
