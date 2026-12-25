import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/content";
import { footerResources, groups } from "@/data/marketing";
export function Colophon() {
  return (
    <footer className="dr-foot" id="footer">
      <div className="dr-foot-lead">
        <div>
          <p className="dr-tag">Rootsight / Correspondence</p>
          <h2>Start a conversation.</h2>
        </div>
        <a href="/contact">
          Contact the team <ArrowUpRight size={20} />
        </a>
      </div>
      <div className="dr-foot-columns">
        <address>
          <b>Rootsight Cyber Technologies Pvt. Ltd.</b>
          {SITE_CONFIG.streetAddress}
          <br />
          {SITE_CONFIG.location}
          <a href={"mailto:" + SITE_CONFIG.email}>{SITE_CONFIG.email}</a>
          <a href={"tel:" + SITE_CONFIG.phone}>{SITE_CONFIG.phoneDisplay}</a>
          <a href="/rootsight.vcf" download>
            Save contact ↗
          </a>
        </address>
        {groups.map((g) => (
          <div key={g.name}>
            <b>{g.name}</b>
            {g.links.map((l) => (
              <a key={l.href} href={l.href}>
                {l.title}
              </a>
            ))}
          </div>
        ))}
      </div>
      <div className="dr-foot-base">
        <span>© {new Date().getFullYear()} Rootsight</span>
        {footerResources.map((r) => (
          <a href={r.href} key={r.href}>
            {r.title}
          </a>
        ))}
        <a href="#main">Back to top ↑</a>
      </div>
    </footer>
  );
}
