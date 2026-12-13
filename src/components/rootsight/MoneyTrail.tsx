"use client";

import { useEffect, useRef, useState } from "react";
import { Download, X } from "lucide-react";
import { trailEntries } from "@/data/evidence";
import "./money-trail.css";

function downloadEntries() {
  const rows = [
    ["Case","Date","Time (IST)","Account","Reference","Credit INR","Debit INR","Source","Review"],
    ...trailEntries.map(({record:[label,amount,time],ref,district}) => {
      const value = amount.replace(/[^0-9]/g,"");
      return ["Fictional reconstruction","2026-11-12",time,"M-07",ref,district ? value : "",district ? "" : value,
        district ? label+" / "+district : "Statement", district ? "Matched" : "Recipient unknown"];
    }),
  ];
  const csv = rows.map(row => row.join(",")).join("\r\n");
  const url = URL.createObjectURL(new Blob(["\ufeff",csv], {type:"text/csv;charset=utf-8"}));
  const link = document.createElement("a");
  link.href = url;
  link.download = "rootsight-fictional-m07.csv";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function Statement({line, select}: {line: number; select: (index:number)=>void}) {
  return <div className="mt-ledger" role="group" aria-label="Select a statement entry">
    <header><strong>Account M-07</strong><span>12 Nov 2026 · IST</span></header>
    <div><span>Time</span><span>Reference</span><span>Amount</span></div>
    {trailEntries.map(({record:[label,amount,time],ref,district},i) =>
      <button key={label} aria-pressed={line === i} onClick={()=>select(i)}>
        <span>{time}</span><span>{ref}</span><span>{district?"+":"−"}{amount}</span>
      </button>)}
  </div>;
}

export function CaseFile({initial, close}: {initial:number; close:()=>void}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [line, setLine] = useState(initial);
  const {record:[label,amount,time],district} = trailEntries[line];
  useEffect(()=>{
    const el = ref.current!;
    el.showModal();
    return () => el.close();
  },[]);
  return <dialog ref={ref} className="mt-file" aria-labelledby="mt-file-heading" onCancel={close}
    onClick={e=>{ if(e.target===ref.current) close(); }}>
    <article>
      <header><h2 id="mt-file-heading">Case file · Fictional records</h2>
        <button aria-label="Close case file" onClick={close}><X size={19}/></button></header>
      <Statement line={line} select={setLine}/>
      <div aria-live="polite">
        <h3>{district ? label+" · "+district : "Beneficiary unknown"}</h3>
        <p>{district
          ? "The "+amount+" receipt and the "+time+" credit share the same reference. Both complaints point to M-07."
          : "The debit is confirmed. Ask the bank for the full statement, opening balance and beneficiary details before linking it to the two credits."}</p>
      </div>
      <footer><span>Net change <b>+₹9,000</b></span>
        <button onClick={downloadEntries}><Download size={15}/> Export CSV</button></footer>
    </article>
  </dialog>;
}
