import { Check, FileText, Link2, Search } from "lucide-react";
import type { Product } from "@/data/marketing";

const stages = ["Inspect", "Run", "Trace", "Report"];
const evidence = [
  { label: "Company record", result: "Matched" },
  { label: "Public domain", result: "Linked" },
  { label: "Evidence source", result: "Cited" },
];
const queue = ["Document review", "Alert triage", "Report draft"];
const retests = [
  { label: "Initial", verified: 26, open: 54 },
  { label: "Fixes", verified: 48, open: 32 },
  { label: "Retest", verified: 69, open: 11 },
  { label: "Verified", verified: 80, open: 0 },
];

export function MenuPreview({ mode }: { mode: Product["mode"] }) {
  switch (mode) {
    case "malware":
      return (
        <div className="rs-menu-preview" aria-hidden="true">
          <div className="rs-preview-caption"><span>Sandbox analysis</span><span className="rs-preview-state"><i /> Isolated</span></div>
          <ol className="rs-preview-timeline">
            {stages.map(stage => <li key={stage}><i />{stage}</li>)}
          </ol>
          <p className="rs-preview-note">Static inspection + runtime observation</p>
        </div>
      );
    case "osint":
      return (
        <div className="rs-menu-preview" aria-hidden="true">
          <div className="rs-preview-caption"><span>Evidence correlation</span><Search size={13} /></div>
          <div className="rs-preview-evidence">
            <div className="rs-preview-seed"><Link2 size={15} /></div>
            <ul>
              {evidence.map(({ label, result }) => (
                <li key={label}><span><i />{label}</span><small>{result}</small></li>
              ))}
            </ul>
          </div>
        </div>
      );
    case "llm":
      return (
        <div className="rs-menu-preview" aria-hidden="true">
          <div className="rs-preview-caption"><span>Workflow run</span><span className="rs-preview-state"><i /> Private</span></div>
          <ul className="rs-preview-queue">
            {queue.map(task => <li key={task}><span><FileText size={12} />{task}</span><Check size={13} /></li>)}
          </ul>
        </div>
      );
    case "gandiv":
      return <div className="rs-menu-preview" aria-hidden="true">
        <div className="rs-preview-caption"><span>Money trail</span><span>Sample</span></div>
        <svg viewBox="0 0 180 82" width="100%" height="90" fill="none" stroke="#dcb783">
          <path d="M13 14C56 14 45 41 90 41S124 21 165 21M13 68C56 68 45 41 90 41S124 61 165 61"/>
          <circle cx="90" cy="41" r="14" fill="#271f17"/>
          {[[13,14],[13,68],[90,41],[165,21],[165,61]].map(([x,y])=><circle key={y} cx={x} cy={y} r="4" fill="#ffd49f"/>)}
        </svg>
      </div>;
    case "vapt":
      return (
        <div className="rs-menu-preview" aria-hidden="true">
          <div className="rs-preview-caption"><span>Remediation progress</span><span>Sample</span></div>
          <div className="rs-preview-bars">
            {retests.map(({ label, verified, open }) => (
              <div key={label}><div className="rs-preview-bar"><i style={{ height: open + "%" }} /><i style={{ height: verified + "%" }} /></div><span>{label}</span></div>
            ))}
          </div>
        </div>
      );
  }
}
