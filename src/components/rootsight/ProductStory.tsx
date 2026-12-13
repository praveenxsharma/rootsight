"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Link2 } from "lucide-react";
import type { Product } from "@/data/marketing";
import { productStories } from "@/data/productStories";
import { CaseFile, Statement } from "./MoneyTrail";
import "./product-story.css";

type Props = { mode: Product["mode"]; name: string; field: string; inspecting: boolean };

export function ProductStory({mode, name, field, inspecting}: Props) {
  const {film, duration, scenes} = productStories[mode];
  const root = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [index,setIndex] = useState(0);
  const [still,setStill] = useState(false);
  const [visible,setVisible] = useState(false);
  const [failed,setFailed] = useState(false);
  const [record,setRecord] = useState<number>();
  const [copied,setCopied] = useState(false);
  const scene = scenes[index];
  const finance = mode === "financial-intelligence";
  const playing = visible && !still && !inspecting && record===undefined && !failed;

  // Keep the chosen evidence on screen until the visitor resumes motion.
  function select(next:number) {
    const target = (next+scenes.length)%scenes.length;
    setStill(true);
    setIndex(target);
    if (!failed) video.current!.currentTime = scenes[target].start + .15;
  }

  async function share() {
    const url = new URL(location.pathname, location.origin);
    const time = failed ? scene.start : video.current!.currentTime;
    url.hash = "guide";
    url.searchParams.set("t", String(Math.floor(time*10)/10));
    try {
      await navigator.clipboard.writeText(url.href);
      setCopied(true);
    } catch {
      window.prompt("Copy this case link", url.href);
    }
  }

  useEffect(()=>{
    if (!copied) return;
    const timer = setTimeout(()=>setCopied(false),2200);
    return ()=>clearTimeout(timer);
  },[copied]);

  useEffect(()=>{
    const media = video.current!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    function preference() { if (motion.matches) setStill(true); }
    preference();
    // Preserve previously shared links to exact moments in the financial case.
    const at = new URLSearchParams(location.search).get("t");
    if (at && Number(at)>=0 && Number(at)<=duration) {
      setStill(true);
      setIndex(scenes.findLastIndex(item=>Number(at)>=item.start));
      media.currentTime = Number(at);
      if(!location.hash) root.current?.scrollIntoView({behavior:"instant"});
    }
    let inView = false;
    const update = ()=>setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry])=>{
      inView = entry.intersectionRatio >= .35;
      update();
    },{threshold:.35});
    observer.observe(root.current!);
    document.addEventListener("visibilitychange",update);
    motion.addEventListener("change",preference);
    return ()=>{
      observer.disconnect();
      document.removeEventListener("visibilitychange",update);
      motion.removeEventListener("change",preference);
    };
  },[duration,scenes]);

  useEffect(()=>{
    if (!playing) return;
    const media = video.current!;
    let current = true;
    media.play().catch(()=>{ if(current) setStill(true); });
    return ()=>{ current=false; media.pause(); };
  },[playing]);

  return <div id="guide" className="product-story" ref={root}>
    <video ref={video} muted playsInline loop disablePictureInPicture aria-hidden="true"
      poster={"/films/"+film+".jpg"} src={"/films/"+film+".mp4"} preload="metadata"
      onTimeUpdate={e=>{
        if (playing) setIndex(scenes.findLastIndex(item=>e.currentTarget.currentTime>=item.start));
      }}
      onError={()=>setFailed(true)}/>
    <header className="story-heading">
      <div><span>{field} · Fictional case</span><h2>{name}</h2></div>
      <a href={"/live-lab?mode="+mode}>Open lab <ArrowUpRight size={16}/></a>
    </header>
    <div className="story-body" data-statement={!!scene.statement}>
      <div className="story-caption">
        {/* Share one grid cell so the longest caption sets the height even before its turn. */}
        <div className="story-captions" aria-live={still || failed ? "polite" : "off"} aria-atomic="true">
          {scenes.map(item => <div key={item.start} className="story-copy" aria-hidden={scene !== item}>
            <span>{item.kicker}</span>
            <h2>{item.title}</h2>
            <p>{item.text}</p>
          </div>)}
        </div>
        <div className="story-actions">
          <a href={finance?"#account-flow":"#case-flow"}>View workflow <ArrowDown size={16}/></a>
          {finance ? <button aria-haspopup="dialog" onClick={()=>setRecord(scene.line)}>Open case file <ArrowUpRight size={15}/></button>
            : <a href="#sample-report">Sample report <ArrowDown size={15}/></a>}
        </div>
      </div>
      {finance && <Statement line={scene.line!} select={setRecord}/>}
    </div>
    <div className="story-footer">
      <nav aria-label="Case chapters" className="story-index">
        {scenes.map(({label},i)=><button key={label} onClick={()=>select(i)} aria-current={index===i?"step":undefined}>
          <span>0{i+1}</span>{label}
        </button>)}
      </nav>
      <div className="story-compact">
        <button aria-label="Previous chapter" onClick={()=>select(index-1)}><ArrowLeft size={16}/></button>
        <span>0{index+1} / 0{scenes.length}</span>
        <button aria-label="Next chapter" onClick={()=>select(index+1)}><ArrowRight size={16}/></button>
      </div>
      <div className="story-tools">
        {!failed && <button aria-pressed={!still} aria-label="Automatic motion" onClick={()=>setStill(!still)}>Motion {still?"off":"on"}</button>}
        <button aria-label="Copy link to this moment" title="Copy link to this moment" onClick={share}>
          <Link2 size={17}/><span role="status">{copied && "Link copied"}</span>
        </button>
      </div>
    </div>
    {record!==undefined && <CaseFile initial={record} close={()=>setRecord(undefined)}/>}
  </div>;
}
