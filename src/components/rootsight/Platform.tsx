"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { products, solutions, type Product } from "@/data/marketing";
import { labSamples } from "@/data/lab";
import { workflowSamples } from "@/data/workflowSamples";
import type { WorkflowMap } from "@/data/readWorkflow";
import { Chip, Stations } from "./Boards";
import { ProductPreview } from "./ProductPreview";
import "./platform.css";

const presentation = {
  malware:{short:"Malware",title:["See what","leaves","the app and where it goes."],labels:["App build","Traffic log"]},
  osint:{short:"OSINT",title:["Connect","records","across public sources."],labels:["Open sources","Dossier"]},
  llm:{short:"Automation",title:["Trace each","answer","to its source."],labels:["Documents","Citations"]},
  vapt:{short:"VAPT",title:["Verify","security fixes","before release."],labels:["Baseline","Retest"]},
  "financial-intelligence":{short:"Finance",title:["Follow","the money","across accounts."],labels:["Complaints","Bank records"]},
};

// One scroll reader per index. Browser scrolling and deep links remain native.
function useIndex(pinned=false){
  const root=useRef<HTMLDivElement>(null);
  const [index,setIndex]=useState(0);
  useEffect(()=>{
    const host=root.current!;
    const rows=Array.from(host.querySelectorAll("[data-step]"));
    const panel=host.firstElementChild!;
    let frame=0;
    function measure(){
      frame=0;
      const {top,height}=host.getBoundingClientRect();
      if(top>innerHeight || top+height<0)return;
      if(pinned){
        const distance=height-panel.clientHeight;
        if(distance>1){
          const progress=Math.min(1,Math.max(0,-top/distance));
          setIndex(Math.min(products.length-1, Math.floor(progress*products.length)));
        }
      }else{
        setIndex(Math.max(0,rows.findLastIndex(row=>row.getBoundingClientRect().top<=innerHeight*.38)));
      }
    }
    const queue=()=>{if(!frame)frame=requestAnimationFrame(measure)};
    measure();
    window.addEventListener("scroll",queue,{passive:true});
    window.addEventListener("resize",queue);
    return ()=>{
      window.removeEventListener("scroll",queue);
      window.removeEventListener("resize",queue);
      cancelAnimationFrame(frame);
    };
  },[pinned]);
  return {root,index,setIndex};
}

export function Platform(){
  const {root,index,setIndex}=useIndex(true);
  return <>
    <div className="beam products-pin" ref={root} id="products">
      <section className="beam-rule layer-view" aria-labelledby="product-title">
        <small className="beam-label">Products</small>
        <h2 id="product-title">Five ways to investigate digital evidence.</h2>
        <div className="layer-grid">
          <Chip active={index} activate={setIndex}/>
          {products.map((p,i)=><a key={p.mode} href={"/products/"+p.slug} data-on={index===i}
              onFocus={()=>setIndex(i)} onPointerMove={e=>{if(e.pointerType==="mouse")setIndex(i)}}
              style={{gridColumn:i%2?3:1,gridRow:(i+1)+" / span 2"}}>
            <span>/ {p.name}</span>
            <p>{p.mode==="financial-intelligence"?"Concept for tracing payments across complaints.":p.intro}</p>
            <u>See more <ArrowRight size={14}/></u>
          </a>)}
        </div>
      </section>
    </div>
    <Showcase/>
  </>;
}

function Specimen({product}:{product:Product}){
  const {mode,records}=product;
  const sample=labSamples[mode][0];
  if(mode==="llm")return <div className="mini-document">
    <strong>§ 4</strong>
    <p>This agreement renews every twelve months.</p>
    <p>Give written notice at least <mark>30 days</mark> before renewal.</p>
  </div>;
  if(mode==="financial-intelligence")return <div className="mini-ledger">
    {sample.findings.map(f=><span key={f.note}>{f.note.split(" · ")[0]} <small>{f.note.includes("Outgoing")?"−":f.note.includes("Subtotal")?"=":"+"} {f.result}</small></span>)}
  </div>;
  if(mode==="osint")return <div className="mini-records">
    {records.slice(0,3).map((r,i)=><span key={r}>{r}<small>0{i+1}</small></span>)}
    <b>NW-041</b>
  </div>;
  if(mode==="vapt")return <div className="mini-tests">
    <span>{sample.caption}</span>
    {sample.findings.map(f=><span key={f.label}>{f.label}<small>{f.note==="Fix confirmed"?"✓":"…"}</small></span>)}
  </div>;
  return <div className="mini-activity">
    {records.map((record,j)=><span key={record}><i/> {record} <small>0{j+1}</small></span>)}
  </div>;
}

function Showcase(){
  const {root,index}=useIndex();
  return <section className="beam beam-dark" id="solutions">
    <div className="beam-rule">
      <div className="suite">
        <small className="beam-label">Rootsight in practice</small>
        <h2>Follow a case from the first record to the decision.</h2>
        <div className="suite-line">Fictional cases</div>
        <div className="suite-tiles">
          {products.map((p,i)=><a key={p.mode} href={"#case-"+p.mode}>
            <b><em>0{i+1}</em> — {presentation[p.mode].short}</b>
            <div><small>{labSamples[p.mode][0].name}</small>
              <Specimen product={p}/>
            </div>
          </a>)}
        </div>
      </div>
      <div className="beam-columns" ref={root} id="case-studies">
        <nav aria-label="Fictional cases">
          {products.map((p,i)=><a key={p.mode} href={"#case-"+p.mode} aria-current={index===i?"step":undefined}>{p.name}</a>)}
          <a href="/case-studies">All cases ↗</a>
        </nav>
        <div>
          {products.map(p=>{
            const {reference,outcome,followUp}=workflowSamples[p.mode];
            return <article data-step key={p.mode} id={"case-"+p.mode}>
              <header><small className="beam-label">{p.name}{p.mode==="financial-intelligence"?" · Concept":""}</small>
                <h3>{p.title}</h3></header>
              <div className="preview-inset"><ProductPreview mode={p.mode}/></div>
              <div className="beam-notes">
                <div><b>{reference}</b><p>{p.finding}</p></div>
                <div><b>{outcome}</b><p>{followUp}</p></div>
                <a href={"/products/"+p.slug}>Explore product <ArrowUpRight size={18}/></a>
              </div>
            </article>;
          })}
        </div>
      </div>
    </div>
  </section>;
}

export function ProductCover({product}:{product:Product}){
  const i=products.findIndex(p=>p.mode===product.mode);
  const {title,labels}=presentation[product.mode];
  return <header className="beam beam-dark">
    <div className="beam-rule">
      <div className="product-cover">
        <div>
          <small className="beam-label">/ {product.name}</small>
          <h1 id="flow-title">{title[0]} <mark>{title[1]}</mark> {title[2]}</h1>
          <p>{product.mode==="financial-intelligence"?"Concept in development. ":""}{product.intro}</p>
        </div>
        <Stations index={i} labels={labels}/>
      </div>
      <div className="beam-call">
        <h2>{product.title}</h2>
        <a href="#architecture">How it works ↓</a>
        <a href={"/live-lab?mode="+product.mode}>Open lab ↗</a>
      </div>
    </div>
  </header>;
}

export function Architecture({map}:{map:WorkflowMap}){
  const {root,index}=useIndex();
  const sample=labSamples[map.mode][0];
  const {reference,outcome,followUp,columns}=workflowSamples[map.mode];
  const solution=solutions.find(s=>s.mode===map.mode)!;
  const product=products.find(p=>p.mode===map.mode)!;
  const sections=["Sources",sample.name,"Decision"];
  return <div className="beam">
    <div className="beam-rule">
      <div id="architecture" className="beam-columns" ref={root}>
        <nav aria-label="Product architecture">
          {sections.map((s,i)=><a key={s} href={"#record-"+i} aria-current={index===i?"step":undefined}>{s}</a>)}
        </nav>
        <div>
          <article data-step id="record-0">
            <header><small className="beam-label">{map.name} / Method</small><h2>{product.intro}</h2></header>
            <div className="method">
              {map.nodes.map((node,i)=><details key={node.id}>
                <summary><span>{String(i+1).padStart(2,"0")}</span>{node.title}<small>{node.output}</small></summary>
                <p>{node.description}</p>
              </details>)}
            </div>
          </article>
          <article data-step id="record-1">
            <header><small className="beam-label">Case {reference} / Fictional</small>
              <h2>{product.caseTitle}</h2></header>
            <div className="preview-inset"><ProductPreview mode={map.mode}/></div>
          </article>
          <article data-step id="record-2">
            <header><small className="beam-label">Review / {reference}</small><h2>{outcome}. <span>{followUp}</span></h2></header>
            <div className="beam-notes">
              {sample.findings.map(f=><div key={f.label}><small>{columns[0]} / {f.label}</small><b>{f.result}</b><p>{f.note}</p></div>)}
            </div>
          </article>
        </div>
      </div>
      <div className="beam-call">
        <h2>{solution.name}</h2>
        <a href={"/solutions/"+solution.slug}>View solution ↗</a>
        <a href={"/contact?service="+product.slug}>Contact us ↗</a>
      </div>
    </div>
  </div>;
}
