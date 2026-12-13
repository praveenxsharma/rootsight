"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, CircleDashed, FileText, Folder, Radio, Landmark, ShieldCheck } from "lucide-react";
import { labSamples, type LabMode, type LabSample } from "@/data/lab";
import "./preview.css";

const types={
  malware:[Radio,"App activity"],
  osint:[Folder,"Source dossier"],
  llm:[FileText,"Source text"],
  vapt:[ShieldCheck,"Release checks"],
  "financial-intelligence":[Landmark,"Statement review"]
} as const;

type Props={mode:LabMode;sample?:LabSample;active?:number;onChange?:(index:number)=>void};

export function ProductPreview({mode,sample=labSamples[mode][0],active,onChange}:Props){
  const [selected,setSelected]=useState(0);
  const index=active??selected;
  const {findings}=sample;
  const entry=findings[index];
  const [Icon,title]=types[mode];
  return <div className="workbench" data-mode={mode}>
    <div className="wb-frame">
      <div className="wb-bar"><span><Icon size={16}/>{title}</span>Fictional case</div>
      {active===undefined && <div className="wb-heading"><strong>{sample.name}</strong><span>{sample.caption}</span></div>}
      <div className="wb-records" role="group" aria-label={title}>
        {findings.map((f,i)=><button type="button" key={f.label} aria-pressed={index===i}
            onClick={()=>onChange?onChange(i):setSelected(i)}>
          {mode==="malware" && <>
            <span>{f.detail.match(/\d\d:\d\d:\d\d/)?.[0]??"#0"+(i+1)}</span>
            <strong>{f.result}</strong><span>→ {f.label}</span>
          </>}
          {mode==="osint" && <>
            <span>0{i+1} / {f.label}</span><strong>{f.result}</strong><span>{f.source}</span>
          </>}
          {mode==="llm" && <>
            <span>{f.note}</span><strong>{f.source}</strong>
          </>}
          {mode==="vapt" && <>
            <span>{f.note==="Fix confirmed"?<CheckCircle2 size={16}/>:<CircleDashed size={16}/>}{f.label}</span>
            <strong>{f.source}</strong><ArrowRight size={16}/><strong>{f.result}</strong>
          </>}
          {mode==="financial-intelligence" && <>
            <span>{f.note}</span><strong>{f.source}</strong><b>{i===3?"−":i===2?"=":"+"} {f.result}</b>
          </>}
        </button>)}
      </div>
      <div className="wb-detail" aria-live="polite"><div key={entry.label}>
        <strong>{mode==="llm"?entry.result:mode==="financial-intelligence"?entry.title:entry.note}</strong>
        {active===undefined && <p>{entry.detail}</p>}
      </div></div>
    </div>
  </div>;
}
