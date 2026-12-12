"use client";

import { useEffect, useRef, useState } from "react";
import { Archive, ArrowRight, ArrowUpRight, Building2, Check, CircleDashed, Globe, Landmark, ListTree, Mail, Pause, Play, RotateCcw } from "lucide-react";
import { labSamples, type LabMode, type LabSample } from "@/data/lab";
import { sampleTrail } from "@/data/evidence";
import "./product-case.css";

type Mode = Exclude<LabMode, "malware">;
type Scene = {
  sample: LabSample;
  active: number;
  select: (index: number) => void;
  open: (id: string) => void;
};

function Dossier({sample,active,select,open}: Scene) {
  const nodes = [
    {icon:Globe, x:50, y:15, title:"northwind.example"},
    {icon:Mail, x:50, y:85, title:"Shared mailbox"},
    {icon:Archive, x:19, y:50, title:"Editions"},
    {icon:Landmark, x:50, y:50, title:"NW-041"},
  ];
  const points = [...nodes,{x:81,y:50}];
  const links = [[0,2],[0,4],[1,2],[1,4],[3,2],[3,4]];
  const item = sample.findings[active];
  return <div className="pc-dossier">
    <div className="pc-graph" role="group" aria-label="Northwind trading names and supporting records">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {links.map(([a,b])=><line key={a+"-"+b} x1={points[a].x} y1={points[a].y} x2={points[b].x} y2={points[b].y}
          data-selected={active===a || active===b} strokeDasharray={a===1?"4 5":undefined}/>)}
      </svg>
      <div className="pc-entity"><Building2/>Studio</div>
      {nodes.map(({icon:Icon,x,y,title},i)=><button key={title} style={{left:x+"%",top:y+"%"}} aria-pressed={active===i} onClick={()=>select(i)}>
        <Icon/>{title}
      </button>)}
    </div>
    <div className="pc-index">
      <small>Northwind · Source register</small>
      {sample.findings.map((f,i)=><button key={f.label} onClick={()=>select(i)} aria-pressed={active===i}>
        <span>0{i+1}</span>{f.source}<ArrowRight size={16}/>
      </button>)}
      <div key={item.label} className="pc-note">
        <small>{item.note}</small><p>{item.detail}</p>
      </div>
      <button className="pc-link" onClick={()=>open(active===1?"gaps":"verify")}>{active===1?"Review uncertainty":"Verify link"} <ArrowUpRight/></button>
    </div>
  </div>;
}

function Agreement({sample,active,select,open}: Scene) {
  const item = sample.findings[active];
  return <div className="pc-agreement">
    <div className="pc-paper">
      <small>Service agreement <span>VA–024</span></small>
      <h2>Renewal terms</h2>
      {sample.findings.map((f,i)=><button key={f.label} aria-pressed={active===i} onClick={()=>select(i)}>
        <span>{["§ 4.1","§ 4.2","§ 5"][i]}</span><mark>{f.source}</mark>
      </button>)}
      <small>Excerpts <span>Pages 6–7</span></small>
    </div>
    <div className="pc-review">
      <small>Private review &nbsp; / &nbsp; {item.note}</small>
      <div className="pc-note" key={item.label}><h2>{item.result}</h2><p>{item.detail}</p></div>
      <dl>
        <div><dt>Renewal date</dt><dd>Missing</dd></div>
        <div><dt>Notice deadline</dt><dd>Pending date</dd></div>
      </dl>
      <button className="pc-link" onClick={()=>open(["extract","review","verify"][active])}>Review step <ArrowUpRight/></button>
    </div>
  </div>;
}

function Retest({sample,active,select,open}: Scene) {
  const item = sample.findings[active];
  const fixed = sample.findings.filter(f=>f.note==="Fix confirmed").length;
  return <div className="pc-retest">
    <header>
      <div><small>Workspace access</small><h2>Release review</h2></div>
      <div className="pc-count"><Check/>{fixed} fixed <CircleDashed/>{sample.findings.length-fixed} open</div>
    </header>
    <div className="pc-comparison">
      <div><span>Control</span><span>Build 2.8</span><span>Build 2.8.1</span><span>Retest</span></div>
      {sample.findings.map((f,i)=><button key={f.label} aria-pressed={active===i} onClick={()=>select(i)}>
        <strong>{f.label}</strong><span>{f.source}</span><span>{f.result}</span>
        {f.note==="Fix confirmed" ? <span><Check/>Fixed</span> : <span><CircleDashed/>Open</span>}
      </button>)}
    </div>
    <div className="pc-verdict">
      <small>AC–0{active+1}</small>
      <p key={item.label} className="pc-note">{item.detail}</p>
      <button className="pc-link" onClick={()=>open(item.note==="Fix confirmed"?"closed":"gaps")}>Review status <ArrowUpRight/></button>
    </div>
  </div>;
}

function Ledger({active,select,open}: Scene) {
  return <div className="pc-ledger">
    <header><small>Account M-07 &nbsp; / &nbsp; 09:12–09:34</small><span>Net change <b>+₹9,000</b></span></header>
    <div className="pc-stream">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path data-on={active===0 || active===2} d="M13 22 C31 22 27 47 48 47" strokeWidth="18"/>
        <path data-on={active===1 || active===2} d="M13 79 C31 79 27 62 48 62" strokeWidth="12"/>
        <path data-on={active===3} d="M52 53 C66 53 73 53 87 53" strokeWidth="21"/>
      </svg>
      {sampleTrail.map(([label,value,time],i)=><button key={label} aria-pressed={i===active} onClick={()=>select(i)}>
        <small>{i===2?"Total in":time}</small><strong>{value}</strong>{label}
      </button>)}
    </div>
    <div className="pc-verdict">
      <small>{active===2?"Subtotal":sampleTrail[active][2]}</small>
      <p key={active} className="pc-note">{sampleTrail[active][3]}</p>
      <button className="pc-link" onClick={()=>open(["first","first","second","timeline"][active])}>Trace entry <ArrowUpRight/></button>
    </div>
  </div>;
}

const scenes = {osint:Dossier, llm:Agreement, vapt:Retest, "financial-intelligence":Ledger};

export function ProductCase({mode,open,inspecting,steps}: {
  mode: Mode; open: Scene["open"]; inspecting: boolean; steps: number;
}) {
  const sample = labSamples[mode][0];
  const View = scenes[mode];
  const root = useRef<HTMLDivElement>(null);
  const [active,setActive] = useState(0);
  const [paused,setPaused] = useState(false);
  const [visible,setVisible] = useState(false);
  const finished = active === sample.findings.length-1;
  useEffect(()=>{
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const preference = () => { if (media.matches) setPaused(true); };
    preference();
    let inView = false;
    const update = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry])=>{
      inView = entry.intersectionRatio >= .35;
      update();
    },{threshold:.35});
    observer.observe(root.current!);
    document.addEventListener("visibilitychange",update);
    media.addEventListener("change",preference);
    return ()=>{
      observer.disconnect();
      document.removeEventListener("visibilitychange",update);
      media.removeEventListener("change",preference);
    };
  },[]);
  useEffect(()=>{
    if (finished || paused || inspecting || !visible) return;
    const timer = setTimeout(()=>setActive(active+1),4200);
    return ()=>clearTimeout(timer);
  },[active,finished,paused,inspecting,visible]);
  function select(i:number) {
    setActive(i);
    setPaused(true);
  }
  const label = finished ? "Replay workflow" : paused ? "Play workflow" : "Pause workflow";
  return <div ref={root} className="pc">
    <span className="sr-only" aria-live={paused ? "polite" : "off"}>{sample.findings[active].detail}</span>
    <View sample={sample} active={active} select={select} open={open}/>
    <div className="pc-controls">
      <button className="pc-link" onClick={()=>open("scope")}><ListTree/> All {steps} steps</button>
      <div role="group" aria-label="Playback">
        {sample.findings.map((f,i)=><button key={f.label} aria-label={f.label} aria-pressed={active===i} onClick={()=>select(i)}>0{i+1}</button>)}
        <button aria-label={label} title={label} onClick={()=>{
          if (finished) { setActive(0); setPaused(false); }
          else setPaused(!paused);
        }}>{finished?<RotateCcw/>:paused?<Play/>:<Pause/>}</button>
      </div>
    </div>
  </div>;
}
