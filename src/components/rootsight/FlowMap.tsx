"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, BrainCircuit, CheckCheck, Clock3, FileCheck2, Files, Globe2, ListChecks, Network, RefreshCcw, ScanLine, ShieldCheck, X } from "lucide-react";
import type { WorkflowMap } from "@/data/readWorkflow";
import "./flow-map.css";

const icons = { scope: Files, first: ScanLine, second: ListChecks, review: CheckCheck, report: FileCheck2, retest: RefreshCcw, timeline: Clock3 };
const layouts = {
  gandiv: { label: "Cross-case money trail", icons: { ...icons, second: Network, review: ListChecks } },
  malware: { label: "Static and runtime comparison", icons },
  osint: { label: "Relationship map", icons: { ...icons, second: Globe2, review: Network } },
  llm: { label: "Model and reviewer feedback", icons: { ...icons, second: BrainCircuit } },
  vapt: { label: "Remediation cycle", icons: { ...icons, report: ShieldCheck } },
};

function connector(a: DOMRect, b: DOMRect, root: DOMRect, vertical: boolean, loop: boolean) {
  const ax = a.left - root.left + a.width / 2, ay = a.top - root.top + a.height / 2;
  const bx = b.left - root.left + b.width / 2, by = b.top - root.top + b.height / 2;
  // Feedback travels on its own track, independent of the path leading into review.
  if (loop) {
    if (vertical) {
      const left = Math.min(a.left, b.left) - root.left;
      return `M${left} ${ay} C${left-34} ${ay} ${left-34} ${by} ${left} ${by}`;
    }
    const bottom = Math.max(a.bottom, b.bottom) - root.top;
    return `M${ax} ${bottom} C${ax} ${bottom+66} ${bx} ${bottom+66} ${bx} ${bottom}`;
  }
  if (vertical) {
    const sign = Math.sign(by - ay);
    const y = ay + sign * a.height / 2, v = by - sign * b.height / 2;
    const mid = (y + v) / 2;
    return `M${ax} ${y} C${ax} ${mid} ${bx} ${mid} ${bx} ${v}`;
  }
  const sign = Math.sign(bx - ax);
  const x = ax + sign * a.width / 2, u = bx - sign * b.width / 2;
  const mid = (x + u) / 2;
  return `M${x} ${ay} C${mid} ${ay} ${mid} ${by} ${u} ${by}`;
}

export function FlowMap({ map }: { map: WorkflowMap }) {
  const layout = layouts[map.mode];
  const graph = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [paths, setPaths] = useState<string[]>([]);
  const [selected, setSelected] = useState<string>();
  const [hover, setHover] = useState<string>();
  const active = map.nodes.find(node => node.id === selected);

  useEffect(() => {
    const root = graph.current!;
    const observer = new ResizeObserver(() => {
      const bounds = root.getBoundingClientRect();
      const vertical = getComputedStyle(root).getPropertyValue("--stack").trim() === "1";
      const box = (id: string) => root.querySelector<HTMLElement>('[data-stage="'+id+'"]')!.getBoundingClientRect();
      setPaths(map.edges.map(({ from, to }) => {
        const a = box(from), b = box(to);
        const loop = (map.mode === "llm" && to === "second" && from === "review") || from === "retest" && to === "review";
        const stacked = map.mode === "vapt" ? Math.abs(a.left - b.left) < 1 : vertical;
        return connector(a, b, bounds, stacked, loop);
      }));
    });
    observer.observe(root);
    root.querySelectorAll("button").forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, [map]);

  const syncPanel = useCallback(() => {
    const panel = dialog.current!;
    const node = map.nodes.find(n => location.hash === "#flow-" + n.id);
    if (!node) {
      panel.close();
      return;
    }
    setSelected(node.id);
    const button = graph.current!.querySelector<HTMLElement>('[data-stage="'+node.id+'"]')!;
    const rect = button.getBoundingClientRect();
    panel.style.setProperty("--dx", rect.left + rect.width / 2 - innerWidth / 2 + "px");
    panel.style.setProperty("--dy", rect.top + rect.height / 2 - innerHeight / 2 + "px");
    if (!panel.open) panel.showModal();
  }, [map]);

  useEffect(() => {
    syncPanel();
    window.addEventListener("hashchange", syncPanel);
    return () => window.removeEventListener("hashchange", syncPanel);
  }, [syncPanel]);

  function open(id: string) {
    // A fragment makes every stage linkable, including from the Mermaid source.
    const hash = "#flow-" + id;
    history.pushState({ ...history.state, rsStage: hash }, "", hash);
    syncPanel();
  }

  function close() {
    if (history.state?.rsStage === location.hash) history.back();
    else {
      history.replaceState(history.state, "", location.pathname + location.search);
      syncPanel();
    }
  }

  return <section className="rs-map" data-mode={map.mode} aria-label={map.name+" workflow"}>
    <header>
      <span><i />{map.name}</span>
      <small>{layout.label}</small>
    </header>
    <div className="rs-graph" ref={graph}>
      <svg aria-hidden="true" width="100%" height="100%">
        {paths.map((path, index) => {
          const { from, to } = map.edges[index];
          return <g key={from+to} data-active={hover === from || hover === to}>
            <path d={path} className="rs-edge" />
            <path d="M-4 -4 0 0 -4 4" fill="none" stroke="var(--mint)" strokeWidth="1.75">
              <animateMotion path={path} rotate="auto" key={path} dur=".01s" keyPoints="0.55;0.55" keyTimes="0;1" calcMode="linear" fill="freeze"/>
            </path>
            <path d={path} pathLength="100" className="rs-current" />
            <path d={path} className="rs-hit" onClick={() => open(to)}
              onMouseEnter={() => setHover(to)} onMouseLeave={() => setHover(undefined)} />
          </g>;
        })}
      </svg>
      {map.nodes.map(({id, title}, index) => {
        const Icon = layout.icons[id as keyof typeof icons];
        return <button type="button" key={id} data-stage={id} aria-haspopup="dialog"
          onMouseEnter={() => setHover(id)} onMouseLeave={() => setHover(undefined)}
          onFocus={() => setHover(id)} onBlur={() => setHover(undefined)}
          onClick={() => open(id)}>
          <span><Icon size={18} strokeWidth={1.6}/><small>0{index+1}</small><ArrowUpRight size={15}/></span>
          {title}
        </button>;
      })}
    </div>
    <p>Choose a stage or connection to explore the evidence and output.</p>
    <dialog ref={dialog} className="rs-stage-panel" aria-labelledby="stage-title"
      onCancel={event => { event.preventDefault(); close(); }}
      onClick={event => { if (event.target === dialog.current) close(); }}>
      <div>
        <header><span>{map.name}</span><button type="button" aria-label="Close stage" onClick={close}><X size={19}/></button></header>
        {active && <>
          <h3 id="stage-title">{active.title}</h3>
          <p>{active.description}</p>
          <footer><small>Output</small>{active.output}</footer>
        </>}
      </div>
    </dialog>
  </section>;
}
