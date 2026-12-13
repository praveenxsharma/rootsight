import { products } from "@/data/marketing";

const range=(count:number)=>Array.from({length:count},(_,i)=>i);
const sides=[0,90,180,270];
const screws=sides.map(a=><g key={a} transform={`rotate(${a}) translate(85 85)`}>
  <circle r="5" fill="var(--side)"/><circle r="2" fill="currentColor"/>
</g>);

function Pads({size,gap}:{size:number;gap:number}){
  const x=-gap*(size-1)/2;
  return range(size).flatMap(i=>range(size).map(j=>
    <g key={i*size+j} transform={`translate(${x+i*gap} ${x+j*gap})`}>
      <rect x="-5" y="-5" width="14" height="14" rx="2" fill="var(--side)"/>
      <rect x="-7" y="-7" width="14" height="14" rx="2" fill="var(--pin)"/>
    </g>));
}

function Circuit({layer}:{layer:number}){
  switch(layer){
    case 0: return <>
      <rect x="-70" y="-70" width="140" height="140" rx="6" fill="var(--surface)"/>
      <rect x="-39" y="-39" width="92" height="92" rx="6" fill="var(--side)"/>
      <rect x="-46" y="-46" width="92" height="92" rx="6" fill="var(--pin)"/>
      <g transform="scale(.44)">{screws}</g>
    </>;
    case 1: return <Pads size={7} gap={19}/>;
    case 2: return <>
      {sides.map(a=><g key={a} transform={`rotate(${a})`} stroke="var(--pin)" strokeWidth="1.4">
        {range(17).map(i=><g key={i} transform={`translate(${i*4-32} 0)`}>
          <path d={`M0 20v${12+i%4*3}l${i*2-16} 17v${28-i%5*5}`}/>
          <circle cx={i*2-16} cy={77+i%4*3-i%5*5} r="1.5"/>
        </g>)}
        <path d="M43 42l35 35m-29-42 33 33m-26-35 23 23M35 47l33 33"/>
      </g>)}
      <rect x="-29" y="-29" width="58" height="58" rx="3" fill="var(--pin)"/>
    </>;
    case 3:return <>{range(4).map(i=><g key={i} transform={`translate(${-60+40*i} 0)`}>
      <rect x="-16" y="-71" width="32" height="142" rx="4" fill="var(--surface)"/>
      {range(32).map(n=><path d={`M-11 ${-62+4*n}h22`} key={n} stroke="var(--pin)" strokeWidth="2"/>)}
    </g>)}</>;
    default: return <>
      {sides.map(n=><path d="M-68 72H68M-68 77H68M-68 82H68" transform={`rotate(${n})`} key={n} stroke="var(--pin)" strokeDasharray="2 2" strokeWidth="2.5"/>)}
      <rect x="-50" y="-50" width="110" height="110" rx="4" fill="var(--side)"/>
      <rect x="-55" y="-55" width="110" height="110" rx="4" fill="var(--pin)"/>
    </>;
  }
}

export function Chip({active,activate}:{active:number;activate:(i:number)=>void}){
  return <svg className="chip" viewBox="0 0 500 580" aria-hidden="true">
    {products.map((_,i)=>i).reverse().map(i=>
      <g key={i} transform={`translate(250 ${108+89*i})`} data-on={active===i}
        onPointerMove={e=>{if(e.pointerType==="mouse")activate(i)}} onClick={()=>activate(i)}>
        <g className="plate" fill="none" stroke="currentColor" transform="matrix(.97 .53 -.97 .53 0 0)">
          <rect x="-90" y="-90" width="200" height="200" rx="8" fill="var(--side)"/>
          <rect x="-97" y="-97" width="200" height="200" rx="8" fill="var(--side)"/>
          <rect x="-100" y="-100" width="200" height="200" rx="8" fill="var(--surface)"/>
          <rect x="-92" y="-92" width="184" height="184" rx="5" fill="var(--well)"/>
          {screws}<Circuit layer={i}/>
        </g>
        <g className="chip-feed" transform={i%2?"":"scale(-1 1)"}>
          <path d="M148 -20v-38h112" fill="none" stroke="#191919"/>
          <path d="M148 -20v-38h112" fill="none" stroke="var(--signal)" strokeWidth="7" strokeLinecap="round" strokeDasharray=".1 47"/>
        </g>
      </g>)}
  </svg>;
}

function Terminal({index}:{index:number}){
  return <g transform="skewY(-28)">
    <path d="M-24 10v-36h50v36zm16 7H8M0 10v7" stroke="#929297" fill="#121214" strokeWidth="1.2"/>
    <path d="M-20-21H21" stroke="#565660"/>
    {range(5).map(n=><path key={n} d={`M-19 ${n*4-16}h${9+((index*7+n*6)%30)}`} stroke={n===index%5?"#fffb38":"#4e4e55"} strokeWidth="2"/>)}
  </g>;
}

function Server(){
  return <g fill="#222227" stroke="#87878d">
    {[0,-10,-20].map(y=><g transform={`translate(0 ${y})`} key={y}>
      <path d="M-20 0v11L0 22l21-11V0L0-11Z"/><path d="M-20 0L0 11 21 0M0 11v11"/>
      <path d="M4 14l12-6" stroke="#fff938" strokeDasharray="2 2" strokeWidth="2"/>
    </g>)}
  </g>;
}

export function Stations({index,labels}:{index:number;labels:string[]}){
  return <svg viewBox="0 0 620 400" aria-hidden="true" className="stations">
    {[0,1].map(side=><g key={side} transform={`translate(${155+side*298} ${253-side*131})`}>
      <g className="station">
        <g transform="matrix(1 -.53 1 .53 0 0)" stroke="#626267" fill="#15151a">
          <rect x="-86" y="-50" width="184" height="112" rx="10"/>
          <rect x="-92" y="-56" width="184" height="112" rx="10" fill="#1d1d21"/>
          <path d="M-80-26H80M-80 26H80M-60-42V42M0-42V42M60-42V42" strokeDasharray="3 4"/>
        </g>
        {[0,1,2,3,4,5].map(n=><g transform={`translate(${n%3*65-65+(n<3?-24:24)} ${(1-n%3)*34+(n<3?-20:6)})`} key={n}>
          {side?<Server/>:<Terminal index={index+n}/>}
        </g>)}
        <g transform="translate(3 100) skewY(-28)">
          <path d="M14-20V6M122-20V6" stroke="#fffb38" strokeDasharray="2 3"/>
          <rect width="138" height="27" fill="#fffb38"/>
          <text x="69" y="18" textAnchor="middle" fontSize="12" fill="#0d0d10">{labels[side]}</text>
        </g>
      </g>
    </g>)}
  </svg>;
}
