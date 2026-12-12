import { ArrowDownToLine, ArrowUp, ArrowUpRight, Plus } from "lucide-react";
import Image from "next/image";
import { FooterTicket } from "./FooterTicket";
import { RootsightLogo } from "@/components/RootsightLogo";
import { SITE_CONFIG } from "@/data/content";
import "./footer.css";

const siteLinks = [
  ["Services", "#products"],
  ["Live lab", "#live-lab"],
  ["Why Rootsight", "#why-rootsight"],
  ["Team", "#team"],
  ["Case studies", "#case-studies"],
  ["FAQ", "#faq"],
  ["Contact", "#contact"],
  ["Responsible disclosure", "#contact"],
];

const introduction = encodeURIComponent("Tell me about Rootsight Cyber Technologies");
const assistants = [
  ["Claude", `https://claude.ai/new?q=${introduction}`],
  ["Perplexity", `https://www.perplexity.ai/search?q=${introduction}`],
  ["ChatGPT", `https://chatgpt.com/?prompt=${introduction}`],
];

// Fine intersecting curves give the detachable tab an engraved finish at any size.
const engraving = Array.from({ length: 401 }, (_, index) => {
  const angle = index * Math.PI / 200;
  const radius = 39 + 7 * Math.cos(12 * angle);
  const x = 50 + radius * Math.cos(angle);
  const y = 50 + radius * Math.sin(angle);
  return `${index ? "L" : "M"}${x.toFixed(2)},${y.toFixed(2)}`;
}).join(" ") + "Z";

export function Stay22Footer() {
  return (
    <footer id="footer" className="rs-closing">
      <div className="rs-closing-inner">
        <FooterTicket front={(
          <div className="rs-contact-ticket">
            <div className="rs-ticket-face">
              <div className="rs-ticket-identity">
                <RootsightLogo size={27} color="currentColor" accentColor="currentColor" />
                <span>Rootsight Cyber Technologies Pvt. Ltd.</span>
              </div>
              <a className="rs-ticket-mail" href="mailto:contact@rootsight.in">
                contact@rootsight.in <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
            <a className="rs-ticket-stub" href="/rootsight.vcf" download="Rootsight.vcf">
              <svg className="rs-ticket-seal" viewBox="0 0 100 100" aria-hidden="true" fill="none" stroke="currentColor">
                <defs><path id="rs-ticket-engraving" d={engraving} /></defs>
                {Array.from({ length: 8 }, (_, i) => (
                  <use key={i} href="#rs-ticket-engraving" transform={`rotate(${i * 3.75} 50 50)`} strokeWidth=".43" />
                ))}
                <circle cx="50" cy="50" r="29" strokeWidth=".55" />
              </svg>
              <ArrowDownToLine className="rs-ticket-download" aria-hidden="true" />
              <span>Save contact</span>
            </a>
          </div>
        )} back={(
          <div className="rs-ticket-contact-back">
            <div className="rs-ticket-rear-copy">
              <span className="rs-ticket-scan-title">Scan to save</span>
              <a className="rs-ticket-rear-mail" href="mailto:contact@rootsight.in">contact@rootsight.in</a>
              <a className="rs-ticket-rear-download" href="/rootsight.vcf" download="Rootsight.vcf">
                <ArrowDownToLine aria-hidden="true" /> Save contact
              </a>
            </div>
            <div className="rs-ticket-code">
              <Image unoptimized src="/images/rootsight-contact-qr.png" width={144} height={144}
                alt="Scan to add Rootsight to your contacts" />
            </div>
          </div>
        )}>
          <details className="rs-ticket-index">
            <summary>Site index <Plus aria-hidden="true" /></summary>
            <nav aria-label="Footer navigation">
              <div className="rs-ticket-links">
                {siteLinks.map(([label, href]) => <a key={label} href={href}>{label}</a>)}
              </div>
              <div className="rs-ticket-secondary">
                <a href="mailto:contact@rootsight.in?subject=Privacy%20policy%20request">Request privacy policy</a>
                <a href="mailto:contact@rootsight.in?subject=Terms%20of%20engagement%20request">Request terms</a>
              </div>
              <div className="rs-ticket-secondary">
                <span>Ask about Rootsight</span>
                {assistants.map(([label, href]) => <a key={label} href={href} target="_blank" rel="noreferrer">{label} ↗</a>)}
              </div>
            </nav>
          </details>
          <a className="rs-ticket-top" href="#hero">Back to top <ArrowUp aria-hidden="true" /></a>
          <small>© {new Date().getFullYear()} Rootsight · {SITE_CONFIG.streetAddress}, {SITE_CONFIG.location}</small>
        </FooterTicket>
      </div>
    </footer>
  );
}
