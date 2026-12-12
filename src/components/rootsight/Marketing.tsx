import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { type ReactNode } from "react";
import { SITE_CONFIG } from "@/data/content";
import { team } from "@/data/founders";
import { evidence } from "@/data/evidence";
import { products, groups, footerResources, demoHref, type Product } from "@/data/marketing";
import { ParticleField } from "./ParticleField";
import { HeroTrace } from "./HeroTrace";
import { SiteNav } from "./SiteNav";
import { FlowMap } from "./FlowMap";
import { readWorkflow } from "@/data/readWorkflow";
import { ServiceArt } from "./ServiceArt";
import { Workflow } from "./Workflow";
import { MotionDetails } from "./MotionDetails";
export { FaqList } from "./FaqList";
import "./marketing.css";

export function SiteFrame({home=false,children}:{home?:boolean; children:ReactNode}) {
  return <div className="rs-site"><SiteNav home={home}/><main id="main" tabIndex={-1}>{children}</main>
    <footer id="footer" className="rs-foot">
      <div className="rs-foot-head"><h2>Let’s talk security.</h2><a className="rs-pill" href="/contact">Contact the team <ArrowRight size={16}/></a></div>
      <div className="rs-foot-nav">
        <div>
          <strong>Rootsight Cyber Technologies Pvt. Ltd.</strong>
          <address>{SITE_CONFIG.streetAddress}<br />{SITE_CONFIG.location}</address>
          <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a>
          <a href={`tel:${SITE_CONFIG.phone}`}>{SITE_CONFIG.phoneDisplay}</a>
          <a href="/rootsight.vcf" download>Save contact ↗</a>
        </div>
      {groups.map(g=><div key={g.name}><strong>{g.name}</strong>{g.links.map(l=><a key={l.href} href={l.href}>{l.title}</a>)}</div>)}</div>
      <ParticleField wordmark/>
      <div className="rs-foot-base">
        <span>© {new Date().getFullYear()} Rootsight</span>
        {footerResources.map(link => <a key={link.href} href={link.href}>{link.title}</a>)}
        <a href="#main">Back to top ↑</a>
      </div>
    </footer><MotionDetails/></div>;
}

export function Hero() {
  return <section className="rs-new-hero" id="hero">
    <HeroTrace/>
    <div className="rs-hero-copy">
    <h1>See beneath the surface.<br/><span>Trace the source.</span></h1>
    <div className="rs-hero-description"><p>Rootsight helps security teams and investigators <strong>follow the evidence.</strong> Trace where an app sends data, connect public records or track stolen funds across accounts.</p>
    <div className="rs-actions"><a href="/contact" className="rs-pill rs-outline">Contact us</a><a href={demoHref} className="rs-pill">Book a demo</a></div></div>
    <a className="rs-scroll-link" href="#products"><ArrowDown size={15} aria-hidden="true"/>Explore services</a>
  </div></section>;
}

export function Stats() {
  return <section className="rs-stats" aria-label="Rootsight at a glance">
    <dl>
      <div><dt>Analysis</dt><dd>Code inspection and sandbox testing</dd></div>
      <div><dt>Deployment</dt><dd>Private cloud, on premises or air-gapped</dd></div>
      <div><dt>Registration</dt><dd>Startup India (DPIIT) registered</dd></div>
    </dl>
  </section>;
}

export function ProductCards({items=products}: {items?:Product[]}) {
  return <div className="rs-product-grid">{items.map(p=><article className="rs-card" key={p.slug}>
    <span className="rs-tag">{p.name}</span><h3>{p.title}</h3><p>{p.intro}</p>
    <Workflow product={p}/><a className="rs-explore" href={"/products/"+p.slug} aria-label={"Explore "+p.name}><span className="rs-card-link">Explore workflow <ArrowRight size={15}/></span></a>
  </article>)}</div>;
}

export function SectionHead({title,description}: {title:string;description?:string}) {
  return <div className="rs-section-head" data-reveal><h2>{title}</h2>{description && <p>{description}</p>}</div>;
}

export function PageIntro({label,title,description,mode}: {label:string;title:string;description:string;mode?:Product["mode"]}) {
  return <section className={"rs-page-intro"+(mode ? " with-image":"")}><div><a href="/" className="rs-breadcrumb">Rootsight</a><span className="rs-breadcrumb"> / {label}</span><h1>{title}</h1><p>{description}</p></div>
    {mode && <ServiceArt mode={mode}/>}</section>;
}

export function Cases() {
  return (
    <ol className="rs-cases" role="list">
      {products.map((product, index) => (
        <li key={product.slug} data-reveal>
          <a href={"/products/" + product.slug} className="rs-case">
            <span className="rs-case-practice">
              <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              {product.name}
            </span>
            <h3>{product.caseTitle}</h3>
            <div className="rs-case-result">
              <p>{product.finding}</p>
              <span className="rs-case-sample"><span>Sample</span>{evidence[product.mode][1]} <ArrowRight size={13}/> {evidence[product.mode][2]}</span>
            </div>
            <span className="rs-case-link">
              <span className="sr-only">View workflow</span>
              <ArrowUpRight size={23} strokeWidth={1.5} aria-hidden="true"/>
            </span>
          </a>
        </li>
      ))}
    </ol>
  );
}

export function TeamList({ showHighlights = false }: { showHighlights?: boolean }) {
  return (
    <div className="rs-team-list" data-expanded={showHighlights}>
      {team.map(member => (
        <article key={member.id} id={member.id}>
          {member.photo
            ? <img className="rs-initials" width="80" height="80" loading="lazy" src={member.photo} alt={member.name} />
            : <span className="rs-initials" aria-hidden="true">{member.initials}</span>}
          <div><h3>{member.name}</h3><p>{member.role}</p></div>
          <p>{member.description}</p>
          <a aria-label={`${member.name} on LinkedIn`} href={member.linkedin}>
            LinkedIn <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          {showHighlights && member.highlights && (
            <div className="rs-team-highlights" aria-label={`${member.name}’s experience and projects`}>
              {member.highlights.map(highlight => (
                <div key={highlight.title}>
                  <h4>{highlight.title}</h4>
                  <p>{highlight.description}</p>
                  <a href={highlight.source}>{highlight.sourceLabel} <ArrowUpRight size={13} aria-hidden="true" /></a>
                </div>
              ))}
            </div>
          )}
        </article>
      ))}
    </div>
  );
}

export function WhySection() {
  return <div className="rs-editorial"><div className="rs-editorial-media"><img loading="lazy" src="/images/rootsight-workstation.jpg" alt="A laptop and an external drive on a minimal workstation"/></div><div className="rs-editorial-copy"><span className="rs-tag">Why Rootsight</span><h2>From a signal to its source.</h2><p>Our analysts inspect application code, compare it with observed behaviour and document the evidence. Private cloud, on-premises and air-gapped deployments keep sensitive work in your environment.</p><a className="rs-inline" href="/company/team">Meet the team <ArrowRight size={16}/></a></div></div>;
}

export async function Related({ product }: { product: Product }) {
  const map = await readWorkflow(product);
  return <section className="rs-section" id="workflow">
    <SectionHead title="Inside the workflow" description={product.mode === "gandiv"
      ? "GANDIV combines National Cyber Crime Reporting Portal (NCRP) records with complaint registers and scanned bank statements. Officers can work offline on their own servers and keep training records separate from official cases."
      : undefined} />
    <FlowMap map={map} />
    {product.mode === "gandiv" && <div className="rs-review-notes">
      <div><h3>What makes a case urgent?</h3>
        <p>GANDIV explains each account’s risk score on a scale of 0 to 100. Officers can check the linked complaints, transfer times and remaining balance before deciding whether to request a bank hold.</p>
      </div>
      <div><h3>What can an officer share?</h3>
        <p>Officers can export a PDF for an account or complaint and track requests to banks. The case assistant hides names and phone numbers before sending questions to the model.</p>
      </div>
    </div>}
    <div className="rs-actions">
      <a className="rs-pill" href={"/live-lab?mode="+product.mode}>Open sample lab <ArrowRight size={15}/></a>
      <a className="rs-pill rs-outline" href={"/contact?service="+product.slug}>Discuss this workflow</a>
    </div>
  </section>;
}
