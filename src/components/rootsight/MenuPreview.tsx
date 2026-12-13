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
    case "financial-intelligence":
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

// Small line drawings show the shape of each workflow without another text label.
export function SolutionPreview({mode}: { mode: Product["mode"] }) {
  const lines = Array.from({length: 13}, (_, i) => i - 6);
  return <svg className="rs-solution-art" viewBox="0 0 200 104" aria-hidden="true" fill="none" stroke="currentColor">
    {mode === "osint" && <>
      {[0,60,120].map(angle => <ellipse key={angle} cx="100" cy="52" rx="50" ry="19" transform={`rotate(${angle} 100 52)`}/>)}
      <circle cx="100" cy="52" r="34" strokeDasharray="1 4"/>
      {[[50,52],[125,9],[125,95],[100,52]].map(([x,y])=><circle key={y+x} cx={x} cy={y} r="3" fill="currentColor"/>)}
    </>}
    {mode === "malware" && <>
      {lines.map(i => <rect key={i} x={68 + Math.abs(i)*2} width={64-Math.abs(i)*4} y={38+i*5} height="28" rx="14" opacity={1-Math.abs(i)*.105}/>)}
      <path d="M34 52H166" strokeDasharray="2 3"/><circle cx="100" cy="52" r="3" fill="currentColor"/>
    </>}
    {mode === "financial-intelligence" && <>
      {lines.map(i => <path key={i} d={`M20 ${52+i*5} C76 ${52+i*5} 75 52 100 52 S134 ${52-i*5} 180 ${52-i*5}`} opacity={i===0?1:.65}/>)}
      <circle cx="100" cy="52" r="13" fill="#151616"/><circle cx="100" cy="52" r="4" fill="currentColor"/>
    </>}
    {mode === "llm" && <g transform="translate(100 52) skewY(-15)">
      {lines.map(i => <path key={i} d={`M${i*5-26} -32h52v64h-52z`} opacity={1-Math.abs(i)*.13}/>)}
    </g>}
    {mode === "vapt" && <g transform="translate(100 52)">
      {lines.map(i => <rect key={i} x={-26-i*2} y={-26-i*2} width={52+i*4} height={52+i*4} rx="3" transform={`rotate(${i*4})`} opacity={1-Math.abs(i)*.09}/>)}
    </g>}
  </svg>;
}
