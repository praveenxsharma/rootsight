"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, CircleDashed, FileText } from "lucide-react";
import type { LabMode, LabSample } from "@/data/lab";
import "./solution-case.css";

type PlateProps = {
  mode: LabMode;
  sample: LabSample;
  active: number;
  select: (index: number) => void;
};

// Lines meet at the record shared by the two complaints, or radiate from the
// app/company being reviewed. The line bundle highlights the selected record.
function Connections({mode, sample, active, select}: PlateProps) {
  const funds = mode === "financial-intelligence";
  const app = mode === "malware";
  const positions = funds ? [[17,20],[17,80],[50,50],[83,50]]
    : app ? [[81,16],[81,50],[81,84]] : [[17,20],[83,20],[17,80],[83,80]];
  const cx = app ? 19 : 50;
  return <div className="sc-network">
    <svg viewBox="0 0 600 300" preserveAspectRatio="none" fill="none" stroke="currentColor" aria-hidden="true">
      {positions.map(([x,y],i) => {
        if (funds && i===2) return null;
        const lit = i === active || (funds && active===2 && i<2);
        return <g key={i} opacity={lit ? 1 : .27}>
          {Array.from({length:17},(_,j)=>{
            const k = (j-8)*6;
            return <path key={j} strokeWidth={j===8 ? 1.4 : .65}
              d={`M${cx*6} 150 C${cx*6 + (x-cx)*3} ${150+k} ${x*6 - (x-cx)*3} ${y*3-k} ${x*6} ${y*3}`}/>;
          })}
        </g>;
      })}
    </svg>
    {!funds && <strong style={{left:cx+"%",top:"50%"}}>{sample.name}</strong>}
    {sample.findings.map((f,i) => <button key={f.label} aria-pressed={active===i} onClick={()=>select(i)}
      style={{left:positions[i][0]+"%",top:positions[i][1]+"%"}}>
      {f.label}{funds && <b>{f.result}</b>}
    </button>)}
  </div>;
}

function Exhibit(props: PlateProps) {
  const {mode,sample,active,select} = props;
  if (mode === "llm") return <div className="sc-document">
    <header><FileText size={17}/>{sample.name}</header>
    {sample.findings.map((f,i)=><button key={f.label} aria-pressed={active===i} onClick={()=>select(i)}>
      <small>0{i+1}</small><span>{f.source}</span>
    </button>)}
  </div>;
  if (mode === "vapt") return <div className="sc-retest">
    <div><span>Check</span><span>Before</span><span>Retest</span></div>
    {sample.findings.map((f,i)=><button key={f.label} aria-pressed={active===i} onClick={()=>select(i)}>
      <strong>{f.label}</strong><span>{f.source}</span><span>{f.result}</span>
      {f.source===f.result ? <CircleDashed size={17} aria-label="Open"/> : <Check size={17} aria-label="Confirmed"/>}
    </button>)}
  </div>;
  return <Connections {...props}/>;
}

export function SolutionCase({mode, sample}: Pick<PlateProps,"mode"|"sample">) {
  const [active, select] = useState(0);
  const item = sample.findings[active];
  const count = sample.findings.length;
  return <figure className="sc-exhibit" aria-label={"Fictional example · "+sample.name}>
    <header><span>Fictional case</span><span>{sample.name}</span></header>
    <div className="sc-graphic"><Exhibit mode={mode} sample={sample} active={active} select={select}/></div>
    <figcaption>
      <div className="sc-inspect">
        <span>Finding 0{active+1} / 0{count}</span>
        <button aria-label="Previous finding" onClick={()=>select((active+count-1)%count)}><ArrowLeft size={16}/></button>
        <button aria-label="Next finding" onClick={()=>select((active+1)%count)}><ArrowRight size={16}/></button>
      </div>
      <div aria-live="polite" aria-atomic="true" key={item.label}>
        <h2>{item.title}</h2>
        <p>{item.detail}</p>
      </div>
    </figcaption>
  </figure>;
}
