import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import { type ReactNode } from "react";
import { SITE_CONFIG } from "@/data/content";
import { team } from "@/data/founders";
import { labSamples } from "@/data/lab";
import { workflowSamples } from "@/data/workflowSamples";
import { products, groups, footerResources, type Product } from "@/data/marketing";
import { Investigator } from "./Investigator";

import { SiteNav } from "./SiteNav";
import { Spot } from "./Spot";
import { Architecture, ProductCover } from "./Platform";
import type { WorkflowMap } from "@/data/readWorkflow";
import { MotionDetails } from "./MotionDetails";
export { FaqList } from "./FaqList";
import "./marketing.css";
import "@fontsource/poppins/latin-700.css";
import "@fontsource/poppins/latin-800.css";
import "@fontsource/instrument-serif/latin-400.css";
import "./folio.css";

export function SiteFrame({children}:{children:ReactNode}) {
  return <div className="rs-site folio"><SiteNav/><main id="main" tabIndex={-1}>{children}</main>
    <footer className="folio-footer" id="footer">
      <a className="folio-wordmark" href="/">Rootsight</a>
      <div>
        <h2>Contacts</h2>
        <a href={"tel:"+SITE_CONFIG.phone}>{SITE_CONFIG.phoneDisplay}</a>
        <a href={"mailto:"+SITE_CONFIG.email}>{SITE_CONFIG.email}</a>
        <a href="/rootsight.vcf" download>Save contact ↗</a>
      </div>
      {groups.map(g=><div key={g.name}><h2>{g.name==="Product"?"Products":g.name}</h2>
        {g.links.map(l=><a key={l.href} href={l.href}>{l.title}</a>)}</div>)}
      <div><h2>Company details</h2>Rootsight Cyber Technologies Pvt. Ltd.
        <address>{SITE_CONFIG.streetAddress}, {SITE_CONFIG.location}</address>
      </div>
      <div><h2>Policies</h2>{footerResources.map(link=><a key={link.href} href={link.href}>{link.title}</a>)}</div>
      <span>© {new Date().getFullYear()} Rootsight</span>
      <a href="#main">Back to top ↑</a>
    </footer><MotionDetails/></div>;
}

export function Hero() {
  return <section className="folio-hero" id="hero">
    <div className="folio-stage">
      <div className="folio-head">
        <h1>We make <br/>Investigation <br/>autonomous</h1>
        <p>From app traffic<br/>to money trails</p>
      </div>
      <Investigator/>
      <a className="ink-button" href="#products">Explore products</a>
    </div>
    <a className="folio-scroll" href="#questions" aria-label="Scroll to investigation questions">
      <span>Scroll</span><span aria-hidden="true">Scroll</span>
    </a>
  </section>;
}

export function ProductCards({items=products}: {items?:Product[]}) {
  return <div className="rs-product-grid">{items.map(p=><article className="rs-card" key={p.slug}>
    <span className="rs-tag">{p.name}{p.mode === "financial-intelligence" && " · Concept"}</span><h3>{p.title}</h3><p>{p.intro}</p>
    <Spot mode={p.mode}/><a className="rs-explore" href={"/products/"+p.slug} aria-label={"Explore "+p.name}><span className="rs-card-link">Explore workflow <ArrowRight size={15}/></span></a>
  </article>)}</div>;
}

export function SectionHead({title,description}: {title:string;description?:string}) {
  return <div className="rs-section-head" data-reveal><h2>{title}</h2>{description && <p>{description}</p>}</div>;
}

export function PageIntro({label,title,description,mode}: {label:string;title:string;description:string;mode?:Product["mode"]}) {
  return <section className={"rs-page-intro"+(mode ? " with-image":"")}><div><a href="/" className="rs-breadcrumb">Rootsight</a><span className="rs-breadcrumb"> / {label}</span><h1>{title}</h1><p>{description}</p></div>
    {mode && <Spot mode={mode}/>}</section>;
}

export function Cases() {
  return (
    <ol className="rs-cases" role="list">
      {products.map(product => {
        const {reference,followUp} = workflowSamples[product.mode];
        const {findings} = labSamples[product.mode][0];
        return <li key={product.slug} data-reveal>
          <details>
            <summary className="rs-case">
              <span className="rs-case-practice"><span>{reference}</span>{product.name}</span>
              <h3>{product.caseTitle}</h3>
              <div className="rs-case-result"><p>{product.finding}</p></div>
              <Plus className="rs-case-link" size={24} aria-hidden="true"/>
            </summary>
            <div className="rs-case-file">
              <dl>{findings.map(finding=><div key={finding.label}>
                <dt>{finding.label}</dt><dd>{finding.detail}</dd>
              </div>)}</dl>
              <div>
                <h4>Next step</h4><p>{followUp}</p>
                <a className="rs-inline" href={"/products/"+product.slug}>View workflow <ArrowUpRight size={15}/></a>
                <a className="rs-inline" href={"/live-lab?mode="+product.mode}>Inspect in lab <ArrowUpRight size={15}/></a>
              </div>
            </div>
          </details>
        </li>;
      })}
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
          {showHighlights && <p>{member.description}</p>}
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
  return <>
    <ProductCover product={product}/>
    <Architecture map={map}/>
  </>;
}
