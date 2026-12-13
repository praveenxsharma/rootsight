"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { products, solutions } from "@/data/marketing";
import { Spot } from "./Spot";
import "./opening.css";

const clamp=(x:number)=>Math.min(1,Math.max(0,x));
const ease=(x:number)=>x*x*(3-2*x);
const questions=["What left the phone?","One business or two?","When is notice due?","Did the fix work?","Where did the money go?"];
const sweep="M1100 28 Q-110 -19 8 57 T1040 104 Q1080 164 96 127 T930 237 Q1102 281 132 235 T920 335 Q1176 414 135 364 T949 473 Q1080 547 115 492 T998 607 Q1119 649 96 623 T948 715 Q1109 805 96 752 T957 851 Q1086 921 120 880 T1100 1018";

function Stroke({color}:{color:string}) {
  return <svg className="brush" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">
    <path d={sweep} pathLength="1" fill="none" strokeLinecap="round" stroke={color} strokeDasharray="1 1" strokeDashoffset="1"/>
  </svg>;
}

export function Opening({children}:{children:ReactNode}) {
  const root=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const host=root.current!;
    const hero=host.querySelector<HTMLElement>(".folio-hero")!;
    const pin=host.firstElementChild as HTMLElement;
    const copy=host.querySelector<HTMLElement>(".opening-question")!;
    const cards=Array.from(host.querySelectorAll<HTMLElement>(".opening-card"));
    const swipe=host.querySelector<SVGPathElement>(".brush path")!;
    const strokes=cards.map(card=>card.querySelector<SVGPathElement>(".brush path")!);
    const still=matchMedia("(prefers-reduced-motion: reduce), (max-height: 460px)");
    let frame=0;
    function render(){
      frame=0;
      if(still.matches){
        hero.inert=false;
        cards.forEach(card=>card.inert=false);
        return;
      }
      const rect=host.getBoundingClientRect();
      if(rect.bottom<0 && hero.inert)return;
      const time=clamp(-rect.top/(rect.height-pin.offsetHeight))*(products.length+1.94);
      const wipe=clamp(time/1.03);
      hero.inert=time>.57;
      hero.style.clipPath="inset("+100*ease(clamp((wipe-.25)/.48))+"% 0 0)";
      swipe.style.strokeDashoffset=String(1-clamp(wipe*1.48));
      swipe.style.strokeWidth=String(25+230*ease(clamp((wipe-.28)/.37)));
      swipe.style.transform="translateY("+(-125*ease(clamp((wipe-.64)/.36)))+"%)";
      copy.style.transform="translateY("+100*(1-ease(clamp((time-.64)/.49)))+"svh)";
      copy.style.opacity=String(1-ease(clamp((time-1.27)/.7))*.8);
      cards.forEach((card,i)=>{
        const t=time-1.18-i;
        const entry=1-clamp(t/.69);
        const finalCard=i===cards.length-1;
        const angle=(i%2?-1:1)*entry*21;
        card.style.transform="translateY("+(entry*71)+"svh) rotate("+angle+"deg)";
        card.inert=t<.45 || (!finalCard && t>=1.45);
        card.style.visibility=t<-.03||(!finalCard && t>1.74)?"hidden":"visible";
        const ink=finalCard?0:clamp((t-.97)/.54);
        strokes[i].style.strokeDashoffset=String(1-ink);
        strokes[i].style.strokeWidth=String(135+ink*148);
        strokes[i].style.transform="scale(1,-1)";
      });
    }
    function schedule(){if(!frame)frame=requestAnimationFrame(render)}
    render();
    window.addEventListener("scroll",schedule,{passive:true});
    window.addEventListener("resize",schedule);
    still.addEventListener("change",schedule);
    return ()=>{
      window.removeEventListener("scroll",schedule);
      window.removeEventListener("resize",schedule);
      still.removeEventListener("change",schedule);
      cancelAnimationFrame(frame);
    };
  },[]);

  return <div className="opening" ref={root}>
    <div className="opening-frame">
      {children}
      <Stroke color="var(--orange)"/>
      <div className="opening-question">
        <h2>Evidence hides in <br/>plain sight</h2><p>What do the records<br/>actually show?</p>
      </div>
      {products.map((product,i)=><article className="opening-card" key={product.mode}>
        <a href={"/solutions/"+solutions.find(s=>s.mode===product.mode)!.slug}>
          <Spot mode={product.mode}/>
          <h3>{questions[i]}</h3>
          <p>{product.finding}</p>
          <span>{product.name} ↗</span>
        </a>
        <Stroke color={i%2?"var(--coffee)":"var(--orange)"}/>
      </article>)}
    </div>
    <span id="questions" aria-hidden="true"/>
  </div>;
}
