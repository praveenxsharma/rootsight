"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowDownLeft, ArrowRight, ArrowUpRight, Landmark, Check, ChevronRight, CodeXml, Smartphone, Radio, Download, FileCheck2,
  FolderOpen, GitBranch, ListTree, LoaderCircle, Minus, Pause, Play, RotateCcw, X,
} from "lucide-react";
import type { WorkflowMap } from "@/data/readWorkflow";
import { accountInspection, appInspection } from "@/data/workflowSamples";
import "./flow-map.css";
import { ProductStory } from "./ProductStory";
import { productStories } from "@/data/productStories";
import { ProductCase } from "./ProductCase";

const exchanges = [
  { typing: 0, sent: 0, answered: 4350 },
  { typing: 4750, sent: 5700, answered: 8120 },
  { typing: 8800, sent: 9900, answered: 12400 },
];
const end = exchanges[2].answered;
const checkpoints = [0, 630, 2060, 2590, 3430, 4350, 5700, 6570, 7350, 8120, 9900, end];
const fraction = (time: number, start: number, finish: number) =>
  Math.min(1, Math.max(0, (time - start) / (finish - start)));

export function FlowMap({ map, field }: { map: WorkflowMap; field: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<string>();
  const active = map.nodes.find(node => node.id === selected);

  const syncPanel = useCallback(() => {
    const panel = dialog.current!;
    const node = map.nodes.find(n => location.hash === "#flow-" + n.id);
    setSelected(node?.id);
    if (!node) panel.close();
    else if (!panel.open) panel.showModal();
  }, [map]);

  useEffect(() => {
    syncPanel();
    window.addEventListener("hashchange", syncPanel);
    return () => window.removeEventListener("hashchange", syncPanel);
  }, [syncPanel]);

  function open(id: string) {
    const hash = "#flow-" + id;
    if (selected) history.replaceState(history.state, "", hash);
    else history.pushState({ ...history.state, rsStage: true }, "", hash);
    syncPanel();
  }

  function close() {
    if (history.state?.rsStage) history.back();
    else {
      history.replaceState(history.state, "", location.pathname + location.search);
      syncPanel();
    }
  }

  return <section className="rs-map" id="workflow" aria-labelledby="flow-title">
    <ProductStory mode={map.mode} name={map.name} field={field} inspecting={!!selected}/>
    <section id={map.mode === "financial-intelligence" ? "account-flow" : "case-flow"} className="product-flow" aria-labelledby="workflow-heading">
      <h2 id="workflow-heading">{productStories[map.mode].heading}</h2>
      {map.mode === "malware" || map.mode === "financial-intelligence"
        ? <BranchInspection map={map} open={open} inspecting={!!selected}/>
        : <ProductCase mode={map.mode} open={open} inspecting={!!selected} steps={map.nodes.length}/>}
    </section>
    <div className="fm-base">
      <a href="#sample-report">Sample report <ArrowRight size={15}/></a>
      <a href={"/workflows/"+map.file} download><Download size={14}/>Mermaid (.mmd)</a>
    </div>
    <dialog ref={dialog} className="rs-stage-panel" aria-labelledby="stage-title"
      onCancel={event => { event.preventDefault(); close(); }}
      onClick={event => { if (event.target === dialog.current) close(); }}>
      <div>
        <header><span>{map.name}</span><button type="button" aria-label="Close stage" onClick={close}><X size={19}/></button></header>
        {active && <>
          <nav aria-label="Workflow steps">{map.nodes.map((node,i) => <button key={node.id} type="button"
            aria-label={node.title} aria-current={node===active?"step":undefined} onClick={() => open(node.id)}>0{i+1}</button>)}</nav>
          <h2 id="stage-title">{active.title}</h2>
          <p>{active.description}</p>
          <footer><small>Output</small>{active.output}</footer>
          {map.edges.filter(e=>e.from===active.id).map(edge=><button className="fm-next" type="button" key={edge.to} onClick={()=>open(edge.to)}>
            {edge.loop && "Return to "}{map.nodes.find(n=>n.id===edge.to)?.title}<ArrowRight size={15}/>
          </button>)}
        </>}
      </div>
    </dialog>
  </section>;
}


function BranchInspection({map,open,inspecting}: {map: WorkflowMap; open:(id:string)=>void; inspecting:boolean}) {
  const financial = map.mode === "financial-intelligence";
  const sample = financial ? accountInspection : appInspection;
  const graph = useRef<HTMLDivElement>(null);
  const log = useRef<HTMLOListElement>(null);
  const prompt = useRef<HTMLSpanElement>(null);
  const [cue, setCue] = useState(0);
  const clock = useRef(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const finished = cue === end;
  const playing = visible && !inspecting && !paused && !finished;
  const control = finished ? "Replay workflow" : paused ? "Play workflow" : "Pause workflow";

  // Keep the strokes and the sample conversation on one clock. Only discrete
  // events change React state, including when seeking directly to a result.
  const paint = useCallback((time: number) => {
    graph.current!.querySelectorAll<SVGPathElement>("[data-draw]").forEach(path => {
      const start = Number(path.dataset.draw);
      const finish = start + Number(path.dataset.duration);
      if ((time < start && clock.current < start) || (time > finish && clock.current > finish)) return;
      const progress = fraction(time, start, finish);
      const offset = String(100 * (1 - progress));
      if (path.style.strokeDashoffset !== offset) path.style.strokeDashoffset = offset;
    });
    const index = exchanges.findIndex(event => time >= event.typing && time < event.sent);
    const typing = exchanges[index];
    const question = sample.phases[index]?.question;
    const text = typing ? question.slice(0, Math.ceil(question.length * fraction(time, typing.typing, typing.sent))) : "";
    if (prompt.current!.textContent !== text) prompt.current!.textContent = text;
    const next = checkpoints.findLast(value => value <= time)!;
    if (time < clock.current || next > clock.current) setCue(next);
    clock.current = time;
  }, [sample]);

  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    function preference() { if (motion.matches) paint(end); }
    preference();
    const visibleParts = new Set<Element>();
    function update() { setVisible(visibleParts.size > 0 && !document.hidden); }
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.intersectionRatio >= .28) visibleParts.add(entry.target);
        else visibleParts.delete(entry.target);
      }
      update();
    }, { threshold: .28 });
    observer.observe(graph.current!);
    observer.observe(log.current!);
    document.addEventListener("visibilitychange", update);
    motion.addEventListener("change", preference);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
      motion.removeEventListener("change", preference);
    };
  }, [paint]);

  useEffect(() => {
    if (!playing) return;
    const start = performance.now() - clock.current;
    let frame: number;
    function draw(now: number) {
      const time = Math.min(end, Math.max(clock.current, now - start));
      paint(time);
      if (time < end) frame = requestAnimationFrame(draw);
    }
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [playing, paint]);

  useEffect(() => {
    if (exchanges.some(event => event.sent === cue || event.answered === cue)) {
      const panel = log.current!;
      panel.scrollTop = panel.scrollHeight;
    }
  }, [cue]);

  function seek(time: number) {
    setPaused(time !== 0);
    paint(time);
  }

  const resolved = cue >= 9900;
  return (
    <div className="fm-demo" data-playing={playing}>
      <div className="fm-intro">
        {sample.phases.map(({ title, summary }, i) => <button type="button" key={title}
          aria-label={"Show "+title} onClick={() => {
            seek(exchanges[i].answered);
            if (matchMedia("(max-width:740px)").matches) log.current?.scrollIntoView({block:"center"});
          }}>
          <strong>{title}</strong><span>{summary}</span>
        </button>)}
        <button type="button" className="fm-link" onClick={() => open("scope")}>
          <ListTree size={16}/>All {map.nodes.length} steps <ArrowRight size={14}/>
        </button>
      </div>
      <div className="fm-tree" ref={graph} role="group" aria-label={map.name+" sample decision"}>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path data-draw="150" data-duration="480" d="M45 7 V14"/>
          <path data-draw="630" data-duration="10700" d="M45 14 V89"/>
          {sample.branches.map(({name}, i) => {
            const x = i === 0 ? 22 : 68;
            return <g key={name} data-muted={resolved && i===1}>
              <path data-draw="630" data-duration="1430" d={`M45 14 C45 25 ${x} 22 ${x} 34 V40`}/>
              <path data-draw="2120" data-duration="1120" d={`M${x} 40 V57`}/>
              <path data-draw="5650" data-duration="840" d={`M${x} 57 V65`}/>
            </g>;
          })}
          <path data-draw="9900" data-duration="1570" d="M22 65 C22 78 45 73 45 89"/>
          <path data-draw="11470" data-duration="805" d="M45 89 V97"/>
        </svg>
        <i className="fm-junction" data-show={cue>=630}/>
        <i className="fm-junction fm-end" data-show={cue>=end}/>
        <button type="button" className="fm-tag fm-root" onClick={() => open("scope")}>
          {financial ? <Landmark/> : <Smartphone/>}{sample.subject}
        </button>
        {sample.branches.map(({stage, name, records, checks}, i) => {
          const ready = cue >= (i === 0 ? 7350 : 8120);
          return <div className="fm-branch" key={stage} data-muted={resolved && i===1} style={{left:i===0?"22%":"68%"}}>
            <button type="button" className="fm-tag" data-show={cue>=2060} onClick={() => open(stage)}>
              {financial ? (i===0 ? <ArrowDownLeft/> : <ArrowUpRight/>) : (i===0 ? <Radio/> : <CodeXml/>)}{name}
            </button>
            <ul data-show={cue>=2590}>{records.map(label => <li key={label}>{label}</li>)}</ul>
            <span className="fm-check" data-show={cue>=3430}><Check/>{checks[0]}</span>
            <span className="fm-check fm-last" data-show={cue>=6570}>
              {!ready ? <><LoaderCircle className="fm-running"/>Checking</> :
                <>{i===0 ? <Check/> : <Minus/>}{checks[1]}</>}
            </span>
          </div>;
        })}
        <button type="button" className="fm-tag fm-result" data-show={finished} onClick={() => open("report")}>
          <FileCheck2/>{sample.outcome}
        </button>
      </div>
      <div className="fm-log">
        <header><FolderOpen size={15}/>{sample.subject}<span>{financial ? "Case log" : "Test log"}</span></header>
        <ol ref={log} aria-live="polite">
          {sample.phases.map(({ question, answer, title, stage }, i) => {
            const { sent, answered } = exchanges[i];
            return cue >= sent && <li key={title}>
              <p>{question}</p>
              {cue < answered ? <small className="fm-thinking">Reviewing…</small> :
                <div><button type="button" onClick={()=>open(stage)}>
                  {title} <ChevronRight size={13}/>
                </button>{answer}</div>}
            </li>;
          })}
        </ol>
        <div className="fm-controls">
          <span ref={prompt} aria-hidden="true"/>
          <div className="fm-toolbar">
            <GitBranch size={15}/>
            <div role="group" aria-label="Sample position">
              {exchanges.map(({answered}, i) => <button type="button" key={answered} data-lit={cue>=answered}
                aria-label={"Jump to answer "+(i+1)} onClick={() => seek(answered)}/>)}
            </div>
            <button type="button" title={control} aria-label={control} onClick={() => {
              if (finished) seek(0);
              else setPaused(!paused);
            }}>{finished ? <RotateCcw/> : paused ? <Play/> : <Pause/>}</button>
          </div>
        </div>
      </div>
    </div>
  );
}
