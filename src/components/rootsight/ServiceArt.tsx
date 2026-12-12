import { useId } from "react";
import type { Product } from "@/data/marketing";
import "./service-art.css";

const palette = {
  malware: ["#9af7cb", "#246857"],
  "financial-intelligence": ["#ffdb9d", "#855631"],
  osint: ["#a4defb", "#295471"],
  llm: ["#d0c5ff", "#554879"],
  vapt: ["#acf1de", "#235962"],
};

const series = (n: number) => Array.from({length:n}, (_, i) => i);

// Each plate is drawn in the same 320-unit space so its line weights and
// registration marks stay consistent in both the card and the wider hero.
export function ServiceArt({ mode }: { mode: Product["mode"] }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const ink = "url(#ink"+id+")", glass = "url(#glass"+id+")";
  const [light, deep] = palette[mode];
  return <figure aria-hidden="true" className={"rs-plate plate-"+mode}
    style={{ background: "radial-gradient(ellipse at 48% 48%, "+deep+"88, transparent 68%), #090f10" }}>
    <svg viewBox="0 0 320 320" fill="none" stroke={light}>
      <defs>
        <linearGradient id={"ink"+id} gradientTransform="rotate(29 .5 .5)">
          <stop stopColor={deep}/><stop offset=".23" stopColor={light}/>
          <stop offset=".39" stopColor="#fff"/><stop offset=".5" stopColor={deep}/>
          <stop offset=".72" stopColor={light}/><stop offset="1" stopColor={deep}/>
        </linearGradient>
        <linearGradient id={"glass"+id} x2="1" y2="1">
          <stop stopColor={light} stopOpacity=".55"/><stop offset=".42" stopColor={deep} stopOpacity=".3"/>
          <stop offset=".67" stopColor="#07100f" stopOpacity=".8"/><stop offset="1" stopColor={light} stopOpacity=".35"/>
        </linearGradient>
      </defs>
      <path d="M16 26V16H26 M294 16H304V26 M16 294V304H26 M294 304H304V294" opacity=".52"/>
      <path d="M8 160H312 M160 8V312" strokeDasharray="2 6" opacity=".18"/>
      {mode === "malware" && <Fingerprint id={id} />}
      {mode === "financial-intelligence" && <g transform="rotate(-24 160 160)">
        {series(37).map(i => {
          const y = (i-18)*6;
          return <path key={i} stroke={ink} strokeWidth={i%6 === 0 ? 1.6 : .85}
            d={`M40 ${160+y*.65} C110 ${160-y*2.1} 210 ${160+y*2.1} 280 ${160-y*.65}`}/>;
        })}
        {[40,160,280].map(x => <g key={x} transform={`translate(${x} 160)`}>
          <circle r="20" stroke={ink} fill="#281d12"/><circle r="10" fill={glass}/><circle r="3" fill="#fff"/>
          <circle className="rs-ledger-ring" r="29" style={{animationDelay:(x-40)/120+"s"}}/>
        </g>)}
      </g>}
      {mode === "osint" && <g transform="rotate(-24 160 160)">
        <circle cx="160" cy="160" r="106" fill={glass} stroke={ink}/>
        <g stroke={ink} strokeWidth=".75" opacity=".8">
          {series(16).map(i => <ellipse key={i} cx="160" cy="160" rx={6+i*6.6} ry="106"/>)}
          {series(19).map(i => <ellipse key={i} cx="160" cy={70+i*10} rx={Math.sqrt(106**2-((i-9)*10)**2)} ry={6}/>)}
        </g>
        <g className="rs-orbits">
          {[0,63,130].map((angle,i)=><g key={angle} transform={`rotate(${angle} 160 160)`}>
            <ellipse cx="160" cy="160" rx="139" ry={35+9*i} stroke={ink} strokeWidth="1.45"/>
            <circle cx="299" cy="160" r="3.6" fill={light}/><circle cx="299" cy="160" r="8" opacity=".55"/>
            <circle cx="21" cy="160" r="2" fill="#fff"/>
          </g>)}
        </g>
      </g>}
      {mode === "llm" && <g className="rs-weave" stroke={ink}>
        {series(108).map(i => <ellipse key={i} cx="236" cy="160" rx="57" ry="29"
          transform={`rotate(${i*360/108} 160 160) rotate(${i*5} 236 160)`}
          strokeWidth={i%9===0 ? 1.6 : .85} opacity={i%9===0 ? 1 : .8}/>)}
      </g>}
      {mode === "vapt" && <g transform="translate(160 160) rotate(-12)">
        {series(36).map(i => {
          const r = 106-i*2.32;
          return <g key={i} transform={`rotate(${i*2.25})`}>
            <rect className="rs-facet" x={-r} y={-r} width={r*2} height={r*2} rx={r*.12}
              stroke={ink} fill={glass} fillOpacity=".14" strokeWidth={i%4===0 ? 2 : .9}
              style={{ animationDelay: -i*.1+"s" }}/>
          </g>;
        })}
        <rect x="-10" y="-10" width="20" height="20" stroke="white" fill={glass}/>
      </g>}
    </svg>
  </figure>;
}

// A synthetic print. The ridges turn around a common core, then trail off
// at the edge of the oval. A second pass lights only the area being scanned.
function Fingerprint({ id }: { id: string }) {
  return <>
    <defs>
      <clipPath id={"printEdge"+id}>
        <path d="M58 151C58 80 96 34 157 34C218 34 260 84 260 151C260 237 220 285 160 285C95 285 58 234 58 151Z"/>
      </clipPath>
      <linearGradient id={"ridge"+id} gradientUnits="userSpaceOnUse" x1="54" y1="90" x2="250" y2="206">
        <stop stopColor="#39866d"/><stop offset=".3" stopColor="#b8f8d7"/>
        <stop offset=".62" stopColor="#63b69a"/><stop offset="1" stopColor="#296355"/>
      </linearGradient>
      <linearGradient id={"beam"+id} gradientUnits="userSpaceOnUse" x1="20" y1="160" x2="300" y2="160">
        <stop stopColor="#71f3bd" stopOpacity="0"/><stop offset=".5" stopColor="#defff2"/>
        <stop offset="1" stopColor="#71f3bd" stopOpacity="0"/>
      </linearGradient>
      <clipPath id={"band"+id}><rect className="rs-scan" x="0" y="145" width="320" height="30"/></clipPath>
      <g id={"ridges"+id} transform="rotate(19 160 160)" clipPath={"url(#printEdge"+id+")"} strokeLinecap="round">
        {series(23).map(i => {
          const x = 153 - i*5.6, y = 124 - i*5.6, right = 165 + i*5.6;
          return <path key={i} strokeDasharray={i%4===1 ? "61 6 102 5 165 8 500" : i%3===0 ? "122 6 220 6 500" : undefined}
            strokeDashoffset={i*7}
            d={`M${x-105} ${229-i*4} C${x-6} ${226-i*3} ${x} 193 ${x} 142 C${x} ${y+4} ${x+i*2.2} ${y} 159 ${y} C${right-i*2} ${y} ${right} ${y+i*2} ${right} 145 C${right} ${239+i*2} ${right-30+i*3} ${211+i*6} ${right-119+i*6} ${287+i*3}`}/>;
        })}
        <path d="M159 131C159 205 143 220 66 244" strokeDasharray="35 5 150"/>
      </g>
    </defs>
    <use href={"#ridges"+id} stroke={"url(#ridge"+id+")"} strokeWidth="2.2"/>
    <g clipPath={"url(#band"+id+")"}>
      <use href={"#ridges"+id} stroke="#c3ffe5" strokeWidth="2.55"/>
    </g>
    <g className="rs-scan">
      <path d="M20 160H300" stroke={"url(#beam"+id+")"} strokeWidth="1.4"/>
      <path d="M21 160h9m260 0h9" strokeWidth="2"/>
    </g>
  </>;
}
