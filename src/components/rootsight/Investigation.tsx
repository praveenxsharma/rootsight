"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDownLeft, ArrowUpRight, FileText, Landmark, X } from "lucide-react";
import { sampleTrail, trailEntries } from "@/data/evidence";
import "./investigation.css";

const findings = [
  ["Jaipur receipt matched", "Reference 7421, the amount and the time all match the 09:12 credit to M-07."],
  ["Ajmer receipt matched", "Reference 3856 links the second receipt to the same account, fourteen minutes later."],
  ["Recipient unknown", "Eight minutes later, ₹21,000 left M-07. The extract omits the beneficiary for reference 9062."],
  ["Two receipts, one account", "Both payments reached M-07 within 14 minutes. The next recipient is still unknown."],
] as const;
const overview = trailEntries.length;

// One strand per ₹1,000. The statement establishes amounts, not which credit funded the debit.
const routes = [
  { x: 19, y: 25, end: 50, target: 41, strands: 18 },
  { x: 19, y: 75, end: 50, target: 63.5, strands: 12 },
  { x: 50, y: 50, end: 81, target: 50, strands: 21 },
];

function TransferMap({selected, select}: {selected:number; select:(index:number)=>void}) {
  const map = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const chart = map.current!;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      chart.setAttribute("data-drawn", "");
      observer.disconnect();
    }, {threshold: .25});
    observer.observe(chart);
    return () => observer.disconnect();
  }, []);

  return <div ref={map} className="rs-transfer-map" role="group" aria-label="Select a transfer or the account">
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" aria-hidden="true">
      {routes.map(({x,y,end,target,strands},i) => {
        const height = strands * 1.5;
        const mid = (x+end)/2;
        const active = selected === i || selected === overview;
        return <g key={i} data-active={active} data-debit={i===2}>
          {Array.from({length:strands},(_,j)=>{
            const offset = (j+.5)*1.5 - height/2;
            const a = y + offset, b = target + offset;
            const d = i === 2
              ? `M${x} ${a} C${mid} ${50+offset*.12} ${mid} ${50+offset*.12} ${end} ${b}`
              : `M${x} ${a} C${mid+offset*.45} ${a} ${mid-offset*.45} ${b} ${end} ${b}`;
            return <path key={j} d={d} className="rs-strand"/>;
          })}
          <path className="rs-terminal" d={`M${x} ${y-height/2}v${height} M${end} ${target-height/2}v${height}`}/>
          <path className="rs-route-hit" strokeWidth={height}
            d={`M${x} ${y} C${mid} ${y} ${mid} ${target} ${end} ${target}`}
            onClick={()=>select(i)}/>
        </g>;
      })}
    </svg>
    {trailEntries.map(({district,record:[,amount,time],ref},i) =>
      <button key={ref} className="rs-transfer" data-debit={!district} aria-pressed={selected===i}
        aria-controls="record-detail" onClick={()=>select(i)}>
        <span>{district || "Unknown"}</span>
        <strong>{amount}</strong>
        <time>{time}</time>
      </button>
    )}
    <button className="rs-account" aria-controls="record-detail" aria-pressed={selected===overview}
      onClick={()=>select(overview)}>
      <span><Landmark size={16}/> M-07</span>
      <strong>{sampleTrail[2][1]} in</strong>
    </button>
  </div>;
}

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
        <small>12 Nov 2026 · Fictional case</small>
        <h2 id="report-title">Two complaints, one recipient.</h2>
        <p>M-07 received two payments 14 minutes apart. Eight minutes later, ₹21,000 left.</p>
        <table>
          <caption>M-07 · Statement extract</caption>
          <thead><tr><th>IST</th><th>Source</th><th>Ref.</th><th>Amount</th></tr></thead>
          <tbody>
            {trailEntries.map(({record:[,amount,time],ref,district}) => (
              <tr key={ref}>
                <td>{time}</td><td>{district || "Debit"}</td><td>{ref.slice(-4)}</td>
                <td>{district ? "+" : "−"}{amount}</td>
              </tr>
            ))}
          </tbody>
          <tfoot><tr><th colSpan={3}>Net change</th><td>+₹9,000</td></tr></tfoot>
        </table>
        <h3>What the records establish</h3>
        <p>Both receipts match credits by time, amount and reference. The extract omits the opening balance, so the source of the debit remains uncertain.</p>
        <h3>Open questions</h3>
        <p>Who controlled M-07? Request the full statement and beneficiary details for the debit ending in 9062.</p>
        <a className="rs-inline" href="/live-lab?mode=financial-intelligence">Inspect in lab <ArrowUpRight size={16}/></a>
      </article>
    </dialog>
  );
}

export function Investigation() {
  const [selected, setSelected] = useState<number>(overview);
  const [report, setReport] = useState(false);
  const [title, note] = findings[selected];

  function select(index:number) {
    setSelected(current => current === index ? overview : index);
  }

  return (
    <section className="rs-investigation" id="live-lab" aria-labelledby="investigation-heading">
      <div className="rs-investigation-heading">
        <small>Financial Intelligence &nbsp; / &nbsp; Fictional case</small>
        <h2 id="investigation-heading">Follow the <em>money.</em></h2>
        <a href="/products/financial-intelligence" className="rs-inline">Explore product <ArrowUpRight size={16}/></a>
      </div>
      <div className="rs-trace-desk">
        <div className="rs-transfer-figure">
          <header><h3>Select a transfer</h3><small>12 Nov 2026 &nbsp;·&nbsp; IST</small></header>
          <TransferMap selected={selected} select={select}/>
        </div>
        <div className="rs-extract" role="group" aria-label="Statement entries for M-07">
          <header><h3>Statement extract</h3><small>Account M-07</small></header>
          <div className="rs-entries">
            <div><span>Time</span><span>Reference</span><span>Amount</span></div>
            {trailEntries.map(({record:[,amount,time],ref,district},i) => (
              <button key={ref} data-debit={!district} aria-pressed={selected===i}
                aria-controls="record-detail" onClick={()=>select(i)}>
                <span>{district ? <ArrowDownLeft size={16}/> : <ArrowUpRight size={16}/>}{time}</span>
                <span>{ref}</span>
                <strong>{district ? "+" : "−"}{amount}</strong>
              </button>
            ))}
          </div>
          <div className="rs-net"><span>Net change</span><strong>+₹9,000</strong></div>
        </div>
        <div className="rs-trace-result">
          <div id="record-detail" aria-live="polite" aria-atomic="true">
            <div key={selected}><h3>{title}</h3><p>{note}</p></div>
          </div>
          <button onClick={()=>setReport(true)} aria-haspopup="dialog"><FileText size={16}/> View report</button>
        </div>
      </div>
      {report && <SampleReport onClose={() => setReport(false)}/>}
    </section>
  );
}
