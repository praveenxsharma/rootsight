"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, FileText, X } from "lucide-react";
import { sampleTrail } from "@/data/evidence";
import "./investigation.css";

const stages = [
  ["Evidence collected", "Two districts record separate complaints. One person reports losing ₹18,000. The other reports ₹12,000."],
  ["Analysis", "Both transfers went to account M-07, just 14 minutes apart. Together they account for ₹30,000 in incoming funds."],
  ["Findings", "At 09:34, ₹21,000 moved on. The three transfers add up to a net increase of ₹9,000 in M-07."],
  ["Final report", "The shared account connects the complaints. The bank records still need to establish who controlled it and where the next transfer went."],
];
const selectedRecord = [0, 2, 3, 2];
const scrollMode = "(min-width: 901px) and (min-height: 660px) and (prefers-reduced-motion: no-preference)";
const incoming = "M27 24 C34 24 29 50 37 50 M27 76 C34 76 29 50 37 50";
const outgoing = "M63 50H73";

function SampleReport({ onClose }: { onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = dialog.current!;
    const trigger = document.activeElement;
    el.showModal();
    return () => {
      el.close();
      if (trigger instanceof HTMLElement) trigger.focus({ preventScroll: true });
    };
  }, []);
  return (
    <dialog className="rs-report" aria-labelledby="report-title" ref={dialog}
      onCancel={onClose} onClick={event => { if (event.target === dialog.current) onClose(); }}>
      <article>
        <header>
          <span>Rootsight &nbsp; / &nbsp; Financial Intelligence</span>
          <button aria-label="Close report" onClick={onClose}><X size={20}/></button>
        </header>
        <small>Sample report · Fictional records</small>
        <h2 id="report-title">Two complaints, one recipient.</h2>
        <p>Two transfers from different districts reached account M-07 within 14 minutes. A third transfer left that account eight minutes later.</p>
        <table>
          <caption>Transfer history</caption>
          <thead><tr><th>Time</th><th>Record</th><th>Amount</th></tr></thead>
          <tbody>
            {[0, 1, 3].map(i => {
              const [name, amount, time] = sampleTrail[i];
              return <tr key={name}><td>{time}</td><td>{name}</td><td>{i === 3 ? "−" : "+"}{amount}</td></tr>;
            })}
          </tbody>
          <tfoot><tr><th colSpan={2}>Net change in sample</th><td>₹9,000</td></tr></tfoot>
        </table>
        <h3>What the records establish</h3>
        <p>M-07 received both payments. The ₹9,000 difference covers only these three transfers. The account’s opening balance and other activity are unknown.</p>
        <h3>Open questions</h3>
        <p>Who controlled M-07? Which account received the outgoing payment? Compare the original statements and transfer references before attributing either transaction.</p>
        <a className="rs-inline" href="/live-lab?mode=financial-intelligence">Inspect the records in Financial Intelligence <ArrowUpRight size={16}/></a>
      </article>
    </dialog>
  );
}

export function Investigation() {
  const [stage, setStage] = useState(0);
  const [record, setRecord] = useState(0);
  const [report, setReport] = useState(false);
  const steps = useRef<HTMLOListElement>(null);
  const [label, amount, time, note] = sampleTrail[record];

  function select(index: number) {
    setStage(index);
    setRecord(selectedRecord[index]);
  }

  useEffect(() => {
    const list = steps.current!;
    const desktop = matchMedia(scrollMode);
    // Observe the narrative at the reading line. The page always scrolls natively.
    let observer: IntersectionObserver | undefined;
    function watch() {
      observer?.disconnect();
      if (!desktop.matches) return;
      const line = Math.round(innerHeight * .5);
      observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) select(Number((entry.target as HTMLElement).dataset.step));
        }
      }, { rootMargin: "-" + line + "px 0px -" + (innerHeight - line - 1) + "px 0px" });
      for (const item of list.children) observer.observe(item);
    }
    watch();
    desktop.addEventListener("change", watch);
    window.addEventListener("resize", watch);
    return () => {
      observer?.disconnect();
      desktop.removeEventListener("change", watch);
      window.removeEventListener("resize", watch);
    };
  }, []);

  function advance(index: number) {
    const list = steps.current!;
    if (matchMedia(scrollMode).matches) {
      list.children[index].scrollIntoView({ block: "center" });
    } else {
      select(index);
      if (list.getBoundingClientRect().top < 70) list.scrollIntoView({ block: "start" });
    }
  }

  return (
    <section className="rs-investigation" id="live-lab" aria-labelledby="investigation-heading">
      <div className="rs-investigation-heading">
        <small>Financial Intelligence &nbsp; / &nbsp; Sample investigation</small>
        <h2 id="investigation-heading">Follow the money.</h2>
        <a href="/live-lab" className="rs-inline">Explore all five labs <ArrowUpRight size={16}/></a>
      </div>
      <div className="rs-investigation-body">
        <ol ref={steps} className="rs-narrative">
          {stages.map(([title, text], i) => (
            <li key={title} data-step={i} data-current={stage === i}>
              <h3><button aria-current={stage === i ? "step" : undefined} onClick={() => advance(i)}>
                <span>0{i + 1}</span>{title}
              </button></h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
        <div className="rs-stage-summary" aria-live="polite">
          <h3>{stages[stage][0]}</h3>
          <p>{stages[stage][1]}</p>
        </div>
        <div className="rs-evidence-view">
          <div className="rs-evidence-toolbar">
            <small>Fictional records</small>
            <button onClick={() => setReport(true)} aria-haspopup="dialog"><FileText size={15}/> View report</button>
          </div>
          <div className="rs-money-map" aria-label="Select a record to inspect">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" fill="none">
              <path d={incoming + " " + outgoing}/>
              {stage >= 1 && <path className="rs-ink" d={incoming}/>}
              {stage >= 2 && <path className="rs-ink" d={outgoing}/>}
            </svg>
            {sampleTrail.map(([title, value], i) => (
              <button key={title} onClick={() => setRecord(i)} aria-pressed={record === i}
                data-active={i <= stage + 1} aria-controls="record-detail">
                {title}<strong>{value}</strong>
              </button>
            ))}
          </div>
          <div className="rs-evidence-detail" id="record-detail" aria-live="polite" aria-atomic="true">
            <div key={record}><strong>{time} &nbsp; / &nbsp; {label} &nbsp; / &nbsp; {amount}</strong><p>{note}</p></div>
          </div>
          <div className="rs-evidence-actions">
            <button aria-label="Previous stage" disabled={stage === 0} onClick={() => advance(stage - 1)}><ArrowLeft size={17}/></button>
            {stage === 3 ? <button onClick={() => setReport(true)}>Read final report <ArrowUpRight size={16}/></button>
              : <button onClick={() => advance(stage + 1)}>Next stage <ArrowRight size={16}/></button>}
          </div>
        </div>
      </div>
      {report && <SampleReport onClose={() => setReport(false)}/>}
    </section>
  );
}
