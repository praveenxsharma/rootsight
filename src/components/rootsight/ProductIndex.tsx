"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft, ArrowRight, ArrowUpRight, Blocks, Building2, CodeXml, FileCheck2, LockKeyhole,
  Network, Server, ShieldCheck, RotateCcw, X, Globe,
  Library, Radio,
} from "lucide-react";
import { products, type Product } from "@/data/marketing";
import { CapabilityStrip } from "./CapabilityStrip";

const showcases = {
  malware: {
    description: "Compare an app’s code with its network traffic. See which library sent the data and where it went.",
    files: ["package.apk", "manifest.xml", "libraries.json", "network.pcap", "destinations.csv", "report.pdf"],
    marks: [Blocks, CodeXml, Library, Radio, Globe, FileCheck2],
  },
  osint: {
    description: "Connect public posts, domains and accounts. Trace each link in the dossier back to its source.",
  },
  llm: {
    description: "Review documents on your own infrastructure. Check the source passage behind every draft finding.",
  },
  vapt: {
    description: "Follow a security review from scope to retest. See the evidence behind each fix before release.",
  },
  "financial-intelligence": {
    description: "A concept for matching complaints to bank entries and tracing transfers to a shared account.",
  },
} as const;

function Signal({mode}: {mode: Product["mode"]}) {
  switch (mode) {
    case "malware":
      return <>
        { [2,3,3,4,6,4,3,4,4,3,3,4,10,14,12,9,5,7,4,3,4,4,2,3,7,9,6,7,4,3,2,2,3,4,2,2].map((h,i) =>
          <path key={i} d={`M${5+i*6} 101v-${h*6}`} stroke={i>=12 && i<19 ? "#a3f5cf":"#487866"} strokeWidth="4" strokeDasharray="4 2"/>)}
        <path d="M0 11H220 M0 41H220 M0 71H220" stroke="#b4edde20" strokeDasharray="1 4"/>
        <g className="pi-scan">
          <path d="M77 0V107" stroke="#affada" opacity=".6"/>
          <circle cx="77" cy="44" r="3" fill="#e5fff7"/>
        </g>
      </>;
    case "osint":
      return <>
        <path d="M-5 40L37 73 64 31 111 54 146 20 184 56 152 92 111 54 83 95 37 73 -8 92 M37 73L111 54 184 56 227 26 M64 31L83 95 M146 20L152 92 226 85M64 31L50 -3" stroke="#40554f"/>
        <path d="M-5 40L37 73 111 54 146 20 184 56 227 26" stroke="#9fe1c3" strokeWidth="1.4"/>
        {[[37,73],[64,31],[146,20],[184,56],[152,92],[83,95],[111,54]].map(([x,y],i)=>
          <g key={x} transform={`translate(${x} ${y})`}>
            <circle r={i===6?12:6} stroke={i===6?"#90dcbb":"#63877d"} fill="#12251e"/>
            <circle r={i===6?5:2} fill="#c1ffe3"/>
          </g>)}
        <circle cx="111" cy="54" r="21" stroke="#93f2c3" opacity=".45"/>
      </>;
    case "llm":
      return <>
        {[0,1,2].map(i=><rect key={i} x={47+i*9} y={30-i*9} width="110" height="102" rx="4" stroke="#466357" fill="#121c19"/>)}
        <path d="M78 27H112" strokeWidth="4" stroke="#ebfff5"/>
        <rect x="74" y="52" width="90" height="13" fill="#45755d"/>
        {[78,68,79,46,75,61,31].map((w,i)=><path key={i} d={`M78 ${39+i*10}h${w}`} stroke={i===2?"#bdffde":"#597169"} strokeWidth="2"/>)}
        <path d="M158 58H190V41H214" stroke="#a0e2c3"/>
        <circle cx="190" cy="41" r="3" fill="#c3ffe2"/>
      </>;
    case "vapt":
      return <>
        {[15,31,47,63,79,95].map(r=><circle key={r} cx="110" cy="70" r={r} stroke="#3a554b" strokeDasharray={r===79?"1 3":undefined}/>)}
        <path d="M0 70H220 M110 0V110 M32 -8L155 115 M66 114L191 -11" stroke="#375347"/>
        <g>
          <path d="M110 70L126 -6H180Z" fill="#8ff6bf" opacity=".16"/>
          <path d="M110 70L180 -6" stroke="#b6ffda" strokeWidth="1.5"/>
        </g>
        <path d="M110 70L146 31" stroke="#b6ffda" strokeDasharray="2 3"/>
        {[[110,70],[146,31],[49,48],[165,87]].map(([x,y])=><circle key={x} cx={x} cy={y} r="3.5" fill="#c8ffe0"/>)}
        <circle cx="146" cy="31" r="9" stroke="#aff6ca"/>
      </>;
    case "financial-intelligence":
      return <>
        {Array.from({length:16},(_,i)=><path key={i} d={`M-5 ${8+i*6} C60 ${8+i*6} 61 ${54+(i-8)*1.7} 110 ${54+(i-8)*1.7} S164 ${i<8?12+i*3:58+i*3} 225 ${i<8?12+i*3:58+i*3}`} stroke="#72b299" opacity=".56"/>)}
        <path d="M-5 20C60 20 61 54 110 54S164 89 225 89 M-5 85C60 85 61 54 110 54S164 24 225 24" stroke="#d5ffec" strokeWidth="1.6"/>
        <circle cx="110" cy="54" r="17" fill="#152b21" stroke="#86c9aa"/>
        <text x="110" y="60" fill="#c2fede" fontSize="17" textAnchor="middle">₹</text>
      </>;
  }
}

const capabilities = [
  [CodeXml, "Code inspection"], [Blocks, "Sandbox testing"], [Network, "Public records"],
  [LockKeyhole, "Private cloud"], [Server, "On-premises deployment"], [ShieldCheck, "Air-gapped systems"],
  [FileCheck2, "Evidence reports"], [Building2, "Startup India (DPIIT) registered"],
] as const;

// Left, top (percent) and reveal time (ms) for the compact file trail.
const positions = [
  [1,22,0], [4,14,110], [8,8,220], [13,5,365],
  [18,6,540], [23,11,750], [28,19,985], [34,29,1240],
  [40,40,1510], [47,50,1770], [55,56,1980], [64,56,2130],
];

function WindowTrail({ animate }: { animate: boolean }) {
  const {files, marks} = showcases.malware;
  const trail = useRef<HTMLDivElement>(null);
  const drag = useRef<{id:number; x:number; y:number; left:number; top:number;
    width:number; height:number; maxX:number; maxY:number} | null>(null);
  const layer = useRef(1);
  const [front, setFront] = useState<number | null>(null);

  useEffect(() => {
    if (!animate) return;
    const root = trail.current!;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      root.dataset.entered = "true";
      observer.disconnect();
    }, {threshold:.1});
    observer.observe(root);
    return () => observer.disconnect();
  }, [animate]);

  function grab(e: React.PointerEvent<HTMLButtonElement>, index: number) {
    if (!e.isPrimary || e.button !== 0) return;
    const el = e.currentTarget;
    const bounds = trail.current!.getBoundingClientRect();
    const box = el.getBoundingClientRect();
    drag.current = {
      id:e.pointerId, x:e.clientX, y:e.clientY, left:box.left-bounds.left, top:box.top-bounds.top,
      width:bounds.width, height:bounds.height, maxX:bounds.width-box.width, maxY:bounds.height-box.height,
    };
    setFront(index);
    el.style.setProperty("--layer", String(++layer.current));
    el.setPointerCapture(e.pointerId);
  }

  function release(e: React.PointerEvent<HTMLButtonElement>) {
    const el = e.currentTarget;
    drag.current = null;
    if (!el.dataset.dragging) return;
    delete el.dataset.dragging;
  }

  function move(e: React.PointerEvent<HTMLButtonElement>) {
    const state = drag.current;
    if (!state || e.pointerId !== state.id) return;
    const left = Math.min(state.maxX, Math.max(0, state.left + e.clientX - state.x));
    const top = Math.min(state.maxY, Math.max(0, state.top + e.clientY - state.y));
    e.currentTarget.style.left = left/state.width*100 + "%";
    e.currentTarget.style.top = top/state.height*100 + "%";
    e.currentTarget.dataset.dragging = "true";
  }

  return <div className="pi-trail" data-static={!animate || undefined} ref={trail} role="group" aria-label="Sample files. Drag a window or use the arrow keys to browse.">
    {positions.map(([x,y,delay],i) => {
      // End the cascade with the network capture in front.
      const n = (i + 4) % files.length;
      const Mark = marks[n];
      return <button type="button" className="pi-slot" key={i}
        style={{left:x+"%",top:y+"%",animationDelay:delay+"ms"}}
        aria-label={"Show "+files[n]+", window "+(i+1)}
        tabIndex={i===(front ?? positions.length-1) ? 0 : -1}
        onPointerDown={e => grab(e,i)} onPointerMove={move}
        onLostPointerCapture={release}
        onClick={e => {
          if (!e.detail) {
            setFront(i);
            e.currentTarget.style.setProperty("--layer", String(++layer.current));
          }
        }}
        onKeyDown={e => {
          if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
          e.preventDefault();
          const items = [...trail.current!.querySelectorAll("button")].filter(el=>el.offsetWidth);
          const next = items[(items.indexOf(e.currentTarget)+(e.key==="ArrowRight"?1:-1)+items.length)%items.length];
          next.focus({preventScroll:true});
        }}>
        <span className="pi-sheet" aria-hidden="true">
          <span className="pi-titlebar">{files[n]}<X strokeWidth={1.6}/></span>
          <span className="pi-paper">
            {n===3 ? <svg className="pi-plot" viewBox="0 0 220 110" fill="none"><Signal mode="malware"/></svg>
              : <Mark strokeWidth={1.25}/>}
          </span>
        </span>
      </button>;
    })}
  </div>;
}

export function ProductIndex() {
  const [active, setActive] = useState(0);
  const [reset, setReset] = useState(0);
  const product = products[active];
  function select(index: number) {
    if (index === active) return;
    setReset(n => n+1);
    setActive(index);
  }
  const move = (by: number) => select((active + by + products.length) % products.length);
  return <div className="pi">
    <CapabilityStrip>
      {capabilities.map(([Icon,text])=><span key={text}><Icon size={21} strokeWidth={1.5}/>{text}</span>)}
    </CapabilityStrip>
    <section id="products" aria-labelledby="pi-heading">
      <header className="pi-intro">
        <span>01 / Products</span>
        <div>
          <h2 id="pi-heading">Five ways to follow the evidence.</h2>
          <p>From application behaviour to financial trails.</p>
        </div>
      </header>
      <div className="pi-tabs" role="group" aria-label="Choose a project">
        {products.map((item, i) => <button type="button" key={item.slug} aria-pressed={active===i}
          aria-controls="project-view" onClick={() => select(i)}>{item.name}</button>)}
      </div>
      <div id="project-view" className="pi-stage">
        <div className="pi-copy" aria-live="polite" aria-atomic="true">
          <div key={product.mode}>
            <span>{product.field}</span>
            <h3>{product.name}</h3>
            <p>{showcases[product.mode].description}</p>
            <div className="pi-links">
              <a href={"/products/"+product.slug}>Explore workflow <ArrowUpRight size={17}/></a>
            </div>
          </div>
        </div>
        <div className="pi-controls">
          <button type="button" aria-label="Previous project" onClick={() => move(-1)}><ArrowLeft/></button>
          <span>0{active+1} / 0{products.length}</span>
          <button type="button" aria-label="Next project" onClick={() => move(1)}><ArrowRight/></button>
          {product.mode === "malware" && <button type="button" className="pi-reset" aria-label="Reset windows" title="Reset windows" onClick={() => setReset(n => n+1)}><RotateCcw/></button>}
        </div>
        {product.mode === "malware" ? <WindowTrail key={reset} animate={reset === 0}/> :
          <div key={product.mode} className="pi-illustration" aria-hidden="true">
            <svg viewBox="0 0 220 110" fill="none"><Signal mode={product.mode}/></svg>
          </div>}
      </div>
    </section>
  </div>;
}
