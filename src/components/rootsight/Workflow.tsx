"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, RotateCcw } from "lucide-react";
import { products, type Product } from "@/data/marketing";
import { evidence } from "@/data/evidence";

const examples: Record<Product["mode"], [string, string]> = {
  malware: ["Which library sent the location?", "A test app shares its location on launch. Compare the code with network traffic to find the library responsible."],
  osint: ["One business or two?", "Two businesses list the same mailbox. Check public records and domain history before you link them."],
  llm: ["What does the contract say?", "A private model flags a renewal. A reviewer can jump to the cited clause and check the terms."],
  vapt: ["Did the fix work?", "A workspace shared files too widely. The team restricted access and a retest confirmed the change."],
  "financial-intelligence": ["Who received both transfers?", "In this concept, two complaints from different districts lead to the same bank account."],
};

const last = products.length - 1;

export function WorkflowExplorer() {
  const [active, setActive] = useState(0);
  const track = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const stride = useRef(0);

  useEffect(() => {
    const root = track.current!;
    const panel = pin.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const rail = panel.querySelector<HTMLElement>(".rs-case-index")!;
    let frame = 0;
    let visible = false;
    let previous = -1;

    function measure() {
      frame = 0;
      if (!visible || !stride.current) return;
      const position = Math.max(0, Math.min(last, -root.getBoundingClientRect().top / stride.current));
      // The rail tracks the wheel continuously. Each scan finishes even if
      // scrolling stops halfway between two cases.
      rail.style.setProperty("--case-progress", String(position / last));
      const index = Math.round(position);
      if (index === previous) return;
      panel.style.setProperty("--entry-offset", index > previous ? "22px" : "-22px");
      previous = index;
      setActive(index);
    }

    function schedule() {
      if (visible && stride.current && !frame) frame = requestAnimationFrame(measure);
    }

    function resize() {
      const height = panel.offsetHeight;
      const room = document.documentElement.clientHeight - height;
      previous = -1;
      // Short screens, enlarged type and reduced motion use the same case buttons
      // without pinning content that would extend below the fold.
      if (reduced.matches || room < 94) {
        stride.current = 0;
        root.removeAttribute("data-scroll");
        return;
      }
      const top = 72 + (room - 72) / 2;
      stride.current = Math.round(Math.min(660, innerHeight * .61));
      root.style.setProperty("--pin-top", top + "px");
      root.style.setProperty("--travel", last * stride.current + "px");
      root.dataset.scroll = "true";
      schedule();
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    });
    const size = new ResizeObserver(resize);
    size.observe(panel);
    observer.observe(root);
    resize();
    reduced.addEventListener("change", resize);
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", schedule, { passive:true });
    return () => {
      size.disconnect();
      observer.disconnect();
      cancelAnimationFrame(frame);
      reduced.removeEventListener("change", resize);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", schedule);
    };
  }, []);

  function select(index: number) {
    if (!stride.current) {
      setActive(index);
      return;
    }
    window.scrollBy({ top: track.current!.getBoundingClientRect().top + stride.current * index, behavior: "smooth" });
  }

  return <section className="rs-section rs-tour rs-case-track" id="solutions" ref={track} aria-labelledby="tour-heading">
    <div className="rs-case-pin" ref={pin}>
      <header id="case-studies">
        <h2 id="tour-heading">What the <em>evidence</em> shows.</h2>
        <a className="rs-inline" href="/case-studies">All case studies <ArrowRight size={16}/></a>
      </header>
      <div className="rs-explorer">
        <div className="rs-case-index" role="group" aria-label="Choose a sample workflow">
          {products.map((item,i) => <button key={item.slug} type="button"
            aria-label={item.name} title={item.name} aria-pressed={active===i} aria-controls="workflow-preview"
            onClick={()=>select(i)}>0{i+1}</button>)}
        </div>
        <div className="rs-case-text">
          {products.map((item, i) => {
            const [title, description] = examples[item.mode];
            return <article className="rs-case-copy" key={item.slug} data-current={active===i} inert={active!==i}>
              <span>{item.name}</span>
              <h3>{title}</h3>
              <p>{description}</p>
              <div>
                <a className="rs-inline" href={"/products/"+item.slug} aria-label={"Explore "+item.name}>View workflow <ArrowRight size={15}/></a>
                <a className="rs-inline" href={"/live-lab?mode="+item.mode} aria-label={"Try "+item.name+" in lab"}>Try in lab <ArrowRight size={15}/></a>
              </div>
            </article>;
          })}
        </div>
        <div id="workflow-preview">
          <div className="rs-tour-caption">
            <div className="rs-reel" aria-hidden="true">
              <div style={{transform:"translateY(" + (-active * 100) + "%)"}}>{products.map((item,i)=><span key={item.slug}>0{i+1}</span>)}</div>
            </div>
            <span aria-live="polite">{products[active].caseTitle}</span>
          </div>
          <Workflow product={products[active]} scan/>
        </div>
      </div>
    </div>
  </section>;
}

function Records({product,step}: {product:Product; step:number}) {
  return <div className="rs-records">
    {product.records.map((record,i)=><div className="rs-record" key={record}>
      <span><i/>{record}</span>
      <span className={i<step?"is-done":""}>{i<step ? <><Check size={12}/> {evidence[product.mode][i]}</> : i===step ? "Reviewing…" : "Queued"}</span>
    </div>)}
  </div>;
}

export function Workflow({product,scan=false}: {product:Product; scan?:boolean}) {
  const ref=useRef<HTMLDivElement>(null);
  const [visible,setVisible]=useState(false);
  const [run,setRun]=useState(0);
  const [step,setStep]=useState(4);
  useEffect(()=>{
    if (scan) return;
    const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{threshold:.24});
    observer.observe(ref.current!); return ()=>observer.disconnect();
  },[scan]);
  useEffect(()=>{
    if (scan ? !run : !visible) return;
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
  },[visible,run,scan]);
  useEffect(()=>{
    if (scan) { setRun(0); setStep(4); }
  },[product,scan]);
  return <div className={"rs-workflow flow-"+product.mode} ref={ref}>
    <header><span>Lab <b>›</b> {product.name}</span><button type="button" aria-label={"Replay "+product.name+" sample"} onClick={()=>setRun(n=>n+1)}><RotateCcw size={12}/> Replay</button></header>
    <div className="rs-record rs-record-head"><span>Sample evidence</span><span>Observation</span></div>
    {scan ? <div className="rs-scan">
      {products.map(item=><div key={item.mode} className="rs-scan-sheet" aria-hidden={item!==product}>
        <Records product={item} step={item===product?step:4}/>
      </div>)}
    </div> : <Records product={product} step={step}/>}
    <div className="rs-flow-meter"><i style={{transform:"scaleX(" + step / 4 + ")"}}/></div>
  </div>;
}
