import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { type ReactNode } from "react";
import { SITE_CONFIG } from "@/data/content";
import { team } from "@/data/founders";
import { labSamples } from "@/data/lab";
import { workflowSamples } from "@/data/workflowSamples";
import { evidence } from "@/data/evidence";
import { products, solutions, groups, footerResources, demoHref, type Product } from "@/data/marketing";
import { ParticleField } from "./ParticleField";
import { HeroTrace } from "./HeroTrace";
import { SiteNav } from "./SiteNav";
import { FlowMap } from "./FlowMap";
import type { WorkflowMap } from "@/data/readWorkflow";
import { ServiceArt } from "./ServiceArt";
import { Workflow } from "./Workflow";
import { MotionDetails } from "./MotionDetails";
export { FaqList } from "./FaqList";
import "./marketing.css";

export function SiteFrame({darkHeader=false,children}:{darkHeader?:boolean; children:ReactNode}) {
  return <div className="rs-site"><SiteNav darkHeader={darkHeader}/><main id="main" tabIndex={-1}>{children}</main>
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
    <div className="rs-hero-description"><p>See where apps send data. Connect public records. <strong>Follow the evidence.</strong></p>
    <div className="rs-actions"><a href="/contact" className="rs-pill rs-outline">Contact us</a><a href={demoHref} className="rs-pill">Book a demo</a></div></div>
    <a className="rs-scroll-link" href="#products"><ArrowDown size={15} aria-hidden="true"/>Explore services</a>
  </div></section>;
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

export function ProductWorkflow({ product, map }: { product: Product; map: WorkflowMap }) {
  const example = solutions.find(item => item.mode === product.mode);
  const sample = labSamples[product.mode][0];
  const { columns, outcome } = workflowSamples[product.mode];
  return <>
    <FlowMap key={map.mode} map={map} field={product.field}/>
    <section id="sample-report" className="rs-section fm-report" aria-label="Sample report">
      <header>
        <div><small>Sample report &nbsp; / &nbsp; {sample.name}</small><h2>{outcome}</h2></div>
        <p>{product.intro}</p>
      </header>
      <div className="fm-columns" aria-hidden="true">{columns.map(label => <span key={label}>{label}</span>)}</div>
      {sample.findings.map(finding => <details key={finding.label}>
        <summary>
          {[finding.label, finding.source, finding.result, finding.note].map((value,i) =>
            <span key={i}><small>{columns[i]}</small>{value}</span>)}
        </summary>
        <p>{finding.detail}</p>
      </details>)}
      <div className="fm-application">
        <h3>{product.caseTitle}</h3><p>{product.finding}</p>
      </div>
      <div className="rs-actions">
        {example && <a className="rs-pill" href={"/solutions/"+example.slug}>Explore a sample case <ArrowRight size={15}/></a>}
        <a className="rs-pill rs-outline" href={"/contact?service="+product.slug}>Discuss this workflow</a>
      </div>
      {product.mode === "financial-intelligence" && <div className="rs-review-notes">
        <div><h3>Which records would it use?</h3>
          <p>Officers could compare NCRP complaints with local registers and scanned bank statements offline. Training records would stay separate from official cases.</p>
        </div>
        <div><h3>What would an officer review?</h3>
          <p>Linked complaints, transfer times and balances would explain each risk score. Officers could record bank requests and export a case PDF.</p>
        </div>
      </div>}
    </section>
  </>;
}
