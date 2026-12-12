"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, ChevronDown, RotateCcw } from "lucide-react";
import { products, type Product } from "@/data/marketing";
import { evidence } from "@/data/evidence";

export function WorkflowExplorer() {
  const [active, setActive] = useState(0);
  const product = products[active];
  return (
    <div className="rs-explorer">
      <div className="rs-practices" role="group" aria-label="Select a workflow">
        {products.map((item, index) => (
          <button key={item.slug} aria-pressed={active === index} aria-controls="workflow-preview"
            onClick={() => setActive(index)}>
            {item.name}
          </button>
        ))}
      </div>
      <label className="rs-practice-select">
        <span className="sr-only">Select a workflow</span>
        <select value={active} onChange={event => setActive(Number(event.target.value))}>
          {products.map((item, index) => <option key={item.slug} value={index}>{item.name}</option>)}
        </select>
        <ChevronDown size={19} aria-hidden="true"/>
      </label>
      <div id="workflow-preview">
        <div aria-live="polite" aria-atomic="true">
          <div className="rs-practice-copy" key={product.slug}>
            <h3>{product.title}</h3>
            <p>{product.intro}</p>
            <a className="rs-inline" href={"/products/" + product.slug}>
              Explore {product.name} <ArrowRight size={16} aria-hidden="true"/>
            </a>
            <a className="rs-inline" href={"/live-lab?mode=" + product.mode}>Try in lab <ArrowRight size={16} aria-hidden="true"/></a>
          </div>
        </div>
        <Workflow key={product.mode} product={product}/>
      </div>
    </div>
  );
}

export function Workflow({product}: {product:Product}) {
  const ref=useRef<HTMLDivElement>(null);
  const [visible,setVisible]=useState(false);
  const [run,setRun]=useState(0);
  const [step,setStep]=useState(4);
  useEffect(()=>{
    const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{threshold:.24});
    observer.observe(ref.current!); return ()=>observer.disconnect();
  },[]);
  useEffect(()=>{
    if(!visible) return;
    const media=matchMedia("(prefers-reduced-motion: reduce)");
    const timers: ReturnType<typeof setTimeout>[]=[];
    function play(){
      timers.forEach(clearTimeout);
      if(media.matches){setStep(4);return;}
      setStep(0);
      for(let i=1;i<=4;i++) timers.push(setTimeout(()=>setStep(i),i*550));
    }
    play();media.addEventListener("change",play);
    return ()=>{timers.forEach(clearTimeout);media.removeEventListener("change",play);};
  },[visible,run]);
  return <div className={"rs-workflow flow-"+product.mode} ref={ref}>
    <header><span>Lab <b>›</b> {product.name}</span><button aria-label={"Replay "+product.name+" sample"} onClick={()=>setRun(n=>n+1)}><RotateCcw size={12}/> Replay</button></header>
    <div className="rs-records"><div className="rs-record rs-record-head"><span>Sample evidence</span><span>Observation</span></div>
    {product.records.map((r,i)=><div className="rs-record" key={r}><span><i/>{r}</span><span className={i<step?"is-done":""}>{i<step ? <><Check size={12}/> {evidence[product.mode][i]}</> : i===step ? "Reviewing…" : "Queued"}</span></div>)}</div>
    <div className="rs-flow-meter"><i style={{transform:"scaleX(" + step / 4 + ")"}}/></div>
  </div>;
}
