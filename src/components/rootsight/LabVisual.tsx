import type { CSSProperties } from "react";
import { Check, ArrowRight, CircleDashed, FileText } from "lucide-react";
import type { LabMode, LabSample } from "@/data/lab";

type Props = {
  mode: LabMode;
  sample: LabSample;
  active: number;
  select: (index: number) => void;
};

const locations: Record<string, [number, number]> = {
  Jaipur: [75.8, 26.9], Moscow: [37.6, 55.8], "Hong Kong": [114.2, 22.3],
  Singapore: [103.8, 1.35], Frankfurt: [8.7, 50.1], Ashburn: [-77.5, 39],
  Mumbai: [72.9, 19.1], Bengaluru: [77.6, 12.97],
};

const position = (x: number, y: number) => ({ left: x + "%", top: y + "%" });

function DataMap({ sample, active, select }: Props) {
  // Bounds in geographic degrees for the three local, equirectangular maps.
  const [west, north, width, height] = sample.name === "VaultPay" ? [58, 34, 35, 27]
    : sample.name === "ChatPlus" ? [-130, 86, 260, 125] : [-12, 81, 175, 102];
  function point(city: string) {
    const [lon, lat] = locations[city];
    return { x: (lon - west) / width * 100, y: (north - lat) / height * 100 };
  }
  const origin = point("Jaipur");
  const land: CSSProperties = {
    maskSize: (360 / width * 100) + "% " + (180 / height * 100) + "%",
    maskPosition: ((west + 180) / (360 - width) * 100) + "% " + ((90 - north) / (180 - height) * 100) + "%",
  };
  return <div className="lab-atlas">
    <div className="lab-land" style={land}/>
    <svg className="lab-connections" aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none">
      {sample.findings.map(({label}, i) => {
        const {x,y} = point(label);
        const bend = Math.max(8, Math.abs(x - origin.x) * .48);
        const d = 'M' + origin.x + ' ' + origin.y + ' Q' + ((origin.x+x)/2 + (y>origin.y+10 ? -10 : 0)) + ' ' + (Math.min(y,origin.y) - bend) + ' ' + x + ' ' + y;
        return <g key={label}><path d={d}/>{i === active && <path className="lab-current" d={d}/>}</g>;
      })}
    </svg>
    <span className="lab-origin" style={position(origin.x,origin.y)}><i/>Jaipur</span>
    {sample.findings.map(({label}, i) => {
      const {x,y} = point(label);
      return <button key={label} style={position(x,y)} className="lab-pin" data-side={x < origin.x ? 'left':'right'}
        aria-pressed={active === i} onClick={() => select(i)}><i/><span>{label}</span></button>;
    })}
  </div>;
}

function Network({ mode, sample, active, select }: Props) {
  const funds = mode === "financial-intelligence";
  const nodes = funds ? [[18,24],[18,76],[50,50],[82,50]] : sample.findings.length===3 ? [[19,24],[81,24],[50,81]] : [[20,22],[80,22],[20,78],[80,78]];
  return <div className="lab-network">
    <svg className="lab-connections" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      {nodes.map(([x,y], i) => {
        const d = 'M' + x + ' ' + y + ' C' + (x+50)/2 + ' ' + y + ' ' + (x+50)/2 + ' 50 50 50';
        return <path key={i} d={d} className={active === i || (funds && active === 2 && i < 2) ? "lab-current" : ""}/>;
      })}
    </svg>
    {!funds && <div className="lab-entity">{sample.name}</div>}
    {sample.findings.map((item, i) =>
      <button key={item.label} className="lab-node" style={position(nodes[i][0], nodes[i][1])} aria-pressed={active === i} onClick={() => select(i)}>
        {item.label}{funds && <strong>{item.result}</strong>}
      </button>)}
  </div>;
}

export function LabVisual(props: Props) {
  const {mode, sample, active, select} = props;
  if (mode === "malware") return <DataMap {...props}/>;
  if (mode === "financial-intelligence" || mode === "osint") return <Network {...props}/>;
  if (mode === "llm") return <div className="lab-sheet">
    <div><FileText size={17}/>{sample.name}</div>
    {sample.findings.map((item,i) => <button key={item.label} aria-pressed={active === i} onClick={() => select(i)}>
      <small>0{i+1}</small><span>{item.source}</span>
    </button>)}
  </div>;
  return <div className="lab-matrix">
    <div><span>Check</span><span>Before</span><span>Retest</span></div>
    {sample.findings.map((item,i) => <button key={item.label} aria-pressed={active === i} onClick={() => select(i)}>
      <strong>{item.label}</strong><span>{item.source}</span><ArrowRight size={14}/><span>{item.result}</span>
      {item.source === item.result ? <CircleDashed aria-label="Open" size={16}/> : <Check aria-label="Confirmed" size={16}/>}
    </button>)}
  </div>;
}
