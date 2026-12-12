import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/content";
import { products, audiences, groups, footerResources, solutions, teamLinks } from "@/data/marketing";
import { Cases, FaqList, PageIntro, ProductCards, ProductWorkflow, SectionHead, SiteFrame } from "@/components/rootsight/Marketing";
import { InteractiveCyberLab } from "@/components/stay22/InteractiveCyberLab";
import { RootsightContactSection } from "@/components/stay22/RootsightContactSection";
import { AboutPage } from "@/components/rootsight/AboutPage";
import { TeamPage } from "@/components/rootsight/TeamPage";
import { GuideLink } from "@/components/rootsight/ResearchNotes";
import { ResearchPage } from "@/components/rootsight/ResearchPage";
import "@/components/rootsight/edition.css";
import { readWorkflow } from "@/data/readWorkflow";
import { Solution } from "@/components/rootsight/Solution";

type PageProps = {
  params: Promise<{section:string[]}>;
  searchParams: Promise<Record<string,string|string[]|undefined>>;
};

export async function generateMetadata({params}:PageProps):Promise<Metadata> {
  const path="/"+(await params).section.join("/");
  const link=[...groups.flatMap(g=>g.links), ...teamLinks, ...footerResources].find(l=>l.href===path);
  if(!link) return {};
  return {title:link.title+" | Rootsight",description:link.detail,alternates:{canonical:path}};
}

export default async function MarketingPage({params,searchParams}:PageProps) {
  const path=(await params).section.join("/");
  const query=await searchParams;
  const product=products.find(p=>path==="products/"+p.slug);
  const audience=audiences.find(a=>path==="solutions/"+a.slug);
  const solution=solutions.find(s=>path==="solutions/"+s.slug);
  if (solution) return <SiteFrame><Solution solution={solution}/></SiteFrame>;
  if (product) {
    const map = await readWorkflow(product);
    return <SiteFrame darkHeader><ProductWorkflow product={product} map={map}/></SiteFrame>;
  }
  if(audience) return <SiteFrame><PageIntro label="Solutions" title={audience.name} description={audience.intro}/><section className="rs-section"><SectionHead title="Workflows for your team"/><ProductCards items={audience.products.map(i=>products[i])}/></section></SiteFrame>;
  switch(path) {
    case "research": return <SiteFrame><ResearchPage guide={<GuideLink/>}/></SiteFrame>;
    case "live-lab": {
      const selected = products.find(p => p.mode === query.mode);
      return <SiteFrame>
        <InteractiveCyberLab initialMode={selected?.mode}/>
        <RootsightContactSection initialService={selected?.name}/>
      </SiteFrame>;
    }
    case "case-studies": return <SiteFrame><PageIntro label="Resources" title="Case studies." description="Field findings and a financial investigation concept."/><section className="rs-section"><Cases/></section></SiteFrame>;
    case "faq": return <SiteFrame><PageIntro label="Resources" title="Frequently asked questions." description="Answers about application data, deployment and security testing."/><section className="rs-section"><FaqList/></section></SiteFrame>;
    case "company/team": return <SiteFrame><TeamPage/></SiteFrame>;
    case "company/about": return <SiteFrame><AboutPage/></SiteFrame>;
    case "privacy":
    case "terms":
    case "responsible-disclosure": {
      const resource = footerResources.find(link => link.href === "/" + path)!;
      const disclosure = path === "responsible-disclosure";
      const action = disclosure ? "/contact?enquiry=disclosure" : "mailto:" + SITE_CONFIG.email +
        "?subject=" + encodeURIComponent(path === "privacy" ? "Privacy policy request" : "Terms of engagement request");
      return (
        <SiteFrame>
          <PageIntro label="Company" title={resource.title} description={resource.detail} />
          <section className="rs-section rs-footer-resource">
            <SectionHead title={disclosure ? "How to report an issue" : path === "privacy" ? "Request a copy" : "Discuss your engagement"}
              description={disclosure
                ? "Include the affected product or page, what you observed, and the potential impact. Leave credentials and personal data out of the initial report."
                : "Email the Rootsight team and include any questions you’d like us to answer."} />
            <a className="rs-pill" href={action}>
              {disclosure ? "Open the reporting form" : "Email Rootsight"}
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </section>
        </SiteFrame>
      );
    }
    case "contact": {
      const demo=query.enquiry==="demo", disclosure=query.enquiry==="disclosure";
      const message=demo ? "I’d like to book a Rootsight demo." : disclosure ? "I’d like to make a responsible disclosure." : "";
      const service = products.find(p => p.slug === (query.service ?? query.enquiry));
      return <SiteFrame>
        <RootsightContactSection purpose={demo ? "demo" : disclosure ? "disclosure" : "contact"}
          initialService={service?.name || "General Inquiry"} initialMessage={message}/>
      </SiteFrame>;
    }
    default: notFound();
  }
}
