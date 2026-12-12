"use client";

import { useEffect, useRef, useState } from "react";
import { Download, X } from "lucide-react";
import type { Finding } from "@/data/lab";

export type SavedFinding = Finding & { id: string; sample: string; product: string };

type ReportProps = {
  items: SavedFinding[];
  remove: (id: string) => void;
  close: () => void;
  notes: string;
  setNotes: (value: string) => void;
};

export function LabReport({items, remove, close, notes, setNotes}: ReportProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [downloaded, setDownloaded] = useState(false);
  useEffect(() => {
    const el = dialog.current!;
    const trigger = document.activeElement;
    el.showModal();
    return () => {
      el.close();
      if (trigger instanceof HTMLElement) trigger.focus({preventScroll:true});
    };
  }, []);
  function download() {
    const text = [
      "Rootsight / Live lab", "Sample report — fictional records",
      ...items.map((item, i) => [
        (i + 1) + ". " + item.product + " / " + item.sample + " / " + item.label,
        item.title, item.detail, item.source + " → " + item.result, item.note,
      ].join("\n")),
      notes.trim() ? "Review notes\n" + notes.trim() : "",
    ].join("\n\n");
    const url = URL.createObjectURL(new Blob([text], { type:"text/plain;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "rootsight-lab-report.txt";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    setDownloaded(true);
  }
  return <dialog ref={dialog} className="lab-report" aria-labelledby="lab-report-title" onCancel={close}
    onClick={event => { if (event.target === dialog.current) close(); }}>
    <article>
      <header><h2 id="lab-report-title">My report</h2><button aria-label="Close report" onClick={close}><X size={21}/></button></header>
      {items.length === 0 ? <>
        <p>Choose a sample and select “Save finding” to collect evidence from any of the five labs here.</p>
        <button className="rs-pill" onClick={close}>Return to lab</button>
      </> : <>
        <p>Fictional records · Saved in this tab</p>
        {items.map(item => <section key={item.id}>
          <button onClick={() => { remove(item.id); setDownloaded(false); }} aria-label={"Remove " + item.title}>Remove</button>
          <small>{item.product} / {item.sample} / {item.label}</small>
          <h3>{item.title}</h3><p>{item.detail}</p>
          <strong>{item.source} → {item.result}</strong><p>{item.note}</p>
        </section>)}
        <label>Review notes<textarea rows={3} value={notes} maxLength={3000} onChange={e => {setNotes(e.target.value);setDownloaded(false);}} placeholder="What would you check next?"/></label>
        <button className="rs-pill" onClick={download}><Download size={16}/>{downloaded ? "Download again" : "Download report"}</button>
      </>}
    </article>
  </dialog>;
}
