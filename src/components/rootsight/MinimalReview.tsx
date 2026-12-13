import type { ReactNode } from "react";
import Image from "next/image";
import { ArrowDownRight, ArrowRight, ArrowUpRight, ChevronDown, FileText } from "lucide-react";
import { RootsightLogo } from "@/components/RootsightLogo";
import { SITE_CONFIG } from "@/data/content";
import { team } from "@/data/founders";
import { labSamples } from "@/data/lab";
import { footerResources, products, solutions } from "@/data/marketing";
import type { WorkflowMap } from "@/data/readWorkflow";
import { appInspection, workflowSamples } from "@/data/workflowSamples";
import "./minimal-review.css";

const descriptions = {
  malware: "Find what data an app sends and where it goes.",
  osint: "Link public profiles and domains to their sources.",
  llm: "Review alerts and draft reports with a local model.",
  vapt: "Find security weaknesses and verify fixes.",
  "financial-intelligence": "Match fraud complaints to bank transfers and shared accounts.",
} as const;

const malware = products.find(product => product.mode === "malware")!;
const sample = labSamples.malware[0];

function ReviewFrame({ children }: { children: ReactNode }) {
  return <div className="review-site">
    <a className="review-skip" href="#main">Skip to content</a>
    <header className="review-header">
      <div className="review-wrap review-header-row">
        <a href="/" className="review-brand">
          <RootsightLogo size={31} color="currentColor" accentEye={false}/>Rootsight
        </a>
        <nav aria-label="Main navigation">
          <a href="/#products">Products</a>
          <details className="review-menu">
            <summary>Solutions <ChevronDown size={13} aria-hidden="true"/></summary>
            <ul>{solutions.map(solution => <li key={solution.slug}>
              <a href={"/solutions/" + solution.slug}>{solution.name}</a>
            </li>)}</ul>
          </details>
          <a href="/company/about">Company</a>
          <a href="/contact" className="review-contact-link">Contact <ArrowUpRight size={15} aria-hidden="true"/></a>
        </nav>
      </div>
    </header>
    <main id="main" tabIndex={-1}>{children}</main>
    <footer className="review-footer">
      <div className="review-wrap">
        <div className="review-footer-main">
          <div>
            <strong>Rootsight Cyber Technologies Pvt. Ltd.</strong>
            <address>{SITE_CONFIG.streetAddress}, {SITE_CONFIG.location}</address>
          </div>
          <div className="review-footer-links">
            <a href={"mailto:" + SITE_CONFIG.email}>{SITE_CONFIG.email}</a>
            <a href={"tel:" + SITE_CONFIG.phone}>{SITE_CONFIG.phoneDisplay}</a>
            <a href="/contact">Contact form <ArrowUpRight size={14} aria-hidden="true"/></a>
          </div>
          <div className="review-footer-links">
            <a href="/live-lab">Live lab</a>
            <a href="/research">Research notes</a>
            <a href="/case-studies">Case studies</a>
            <a href="/faq">FAQ</a>
          </div>
        </div>
        <nav className="review-legal" aria-label="Policies">
          {footerResources.map(link => <a key={link.href} href={link.href}>{link.title}</a>)}
        </nav>
      </div>
    </footer>
  </div>;
}

function TrafficReport({ full = false }: { full?: boolean }) {
  const findings = full ? sample.findings : sample.findings.slice(0, 2);
  return <figure className="review-report">
    <figcaption>
      <FileText size={17} aria-hidden="true"/>
      <span>App traffic report</span>
      <span className="review-fiction">Fictional sample</span>
    </figcaption>
    <div className="review-report-subject">
      <strong>{appInspection.subject}</strong>
      <span>Android</span>
    </div>
    <table>
      <thead><tr><th scope="col">Data sent</th><th scope="col">Destination</th></tr></thead>
      <tbody>{findings.map(finding => <tr key={finding.label}>
        <td>{finding.result}</td><td>{finding.label}</td>
      </tr>)}</tbody>
    </table>
    <div className="review-report-note"><span>Review decision</span><strong>{appInspection.outcome}</strong></div>
  </figure>;
}

export function ReviewHome() {
  return <ReviewFrame>
    <section className="review-hero" aria-labelledby="home-title">
      <div className="review-wrap review-hero-grid">
        <div className="review-hero-copy">
          <h1 id="home-title">Trace the source.</h1>
          <p>Cybersecurity tools to investigate app activity, public records, and suspicious payments.</p>
          <a className="review-action" href="#products">Explore products <ArrowDownRight size={17} aria-hidden="true"/></a>
        </div>
        <TrafficReport/>
      </div>
    </section>
    <section className="review-section review-wrap" id="products" aria-labelledby="products-title">
      <div className="review-editorial">
        <h2 id="products-title">Products</h2>
        <ul className="review-products">
          {products.map(product => <li key={product.slug}>
            <a href={"/products/" + product.slug}>
              <div><h3>{product.name}</h3>
              <p>{product.mode === "financial-intelligence" && <span className="review-concept">Concept in development · </span>}
                {descriptions[product.mode]}</p></div>
              <ArrowUpRight size={21} aria-hidden="true"/>
            </a>
          </li>)}
        </ul>
      </div>
    </section>
    <section className="review-team" id="team" aria-labelledby="team-title">
      <div className="review-wrap review-section">
        <div className="review-team-head" id="why-rootsight">
          <div><h2 id="team-title">The Rootsight team</h2><p>Cybersecurity researchers and engineers in Jaipur.</p></div>
          <a className="review-text-link" href="/company/team">Meet the team <ArrowUpRight size={16} aria-hidden="true"/></a>
        </div>
        <ul>{team.map(member => <li key={member.id}>
          {member.photo && <Image src={member.photo} alt="" width={96} height={96}/>}
          <span>{member.name}</span>
        </li>)}</ul>
      </div>
    </section>
  </ReviewFrame>;
}

const stages = [
  { title: "Inspect the build", description: "Review permissions and bundled libraries.", nodes: ["scope", "first", "libraries"] },
  { title: "Run it in isolation", description: "Capture outbound traffic during a sandbox test.", nodes: ["second", "traffic"] },
  { title: "Review the evidence", description: "Match transfers to test actions and flag what needs review.", nodes: ["review", "verify", "report"] },
];

export function ReviewMalware({ map }: { map: WorkflowMap }) {
  const { followUp } = workflowSamples.malware;
  return <ReviewFrame>
    <section className="review-hero review-product-hero" aria-labelledby="malware-title">
      <div className="review-wrap review-hero-grid">
        <div className="review-hero-copy">
          <a className="review-breadcrumb" href="/#products">Products /</a>
          <h1 id="malware-title">{malware.name}</h1>
          <p>{descriptions.malware}</p>
          <a className="review-action" href="#workflow">See how it works <ArrowDownRight size={17} aria-hidden="true"/></a>
        </div>
        <TrafficReport full/>
      </div>
    </section>
    <section className="review-section review-wrap" id="workflow" aria-labelledby="workflow-title">
      <div className="review-editorial">
        <h2 id="workflow-title">How it works</h2>
        <ol className="review-steps">
          {stages.map((stage, index) => <li key={stage.title}>
            <span className="review-step-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            <div><h3>{stage.title}</h3><p>{stage.description}</p>
              {/* Browsers may open this disclosure before hydration when a workflow link targets it. */}
              <details className="review-details" suppressHydrationWarning>
                <summary>What this step checks <ChevronDown size={14} aria-hidden="true"/></summary>
                <dl>{map.nodes.filter(node => stage.nodes.includes(node.id)).map(node => <div key={node.id} id={"flow-" + node.id}>
                  <dt>{node.title}</dt><dd>{node.description}</dd>
                </div>)}</dl>
              </details>
            </div>
          </li>)}
        </ol>
      </div>
    </section>
    <section className="review-team" id="sample-report" aria-labelledby="report-title">
      <div className="review-wrap review-section review-editorial">
        <div><h2 id="report-title">A release decision</h2><p className="review-caption">QuickLoan · Fictional case</p></div>
        <div className="review-decision">
          <p>{sample.findings[0].detail} The review recommends holding the release.</p>
          <p><strong>Next step.</strong> {followUp}</p>
          <a className="review-text-link" href="/live-lab?mode=malware">Inspect the case in the lab <ArrowRight size={16} aria-hidden="true"/></a>
        </div>
      </div>
    </section>
    <div className="review-wrap review-related">
      <p>Reviewing a third-party app before release?</p>
      <a className="review-text-link" href="/solutions/unified-malware-analysis">See the app review use case <ArrowUpRight size={16} aria-hidden="true"/></a>
    </div>
  </ReviewFrame>;
}
