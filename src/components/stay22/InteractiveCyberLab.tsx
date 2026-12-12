"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Bookmark, Check, ChevronDown, FileText, Pause, Play, RotateCcw } from "lucide-react";
import { labSamples, labTypes, type LabMode } from "@/data/lab";
import { products } from "@/data/marketing";
import { LabLog } from "../rootsight/LabLog";
import { LabVisual } from "../rootsight/LabVisual";
import { LabReport, type SavedFinding } from "../rootsight/LabReport";
import "../rootsight/live-lab.css";

const records = products.flatMap(product =>
  labSamples[product.mode].flatMap((sample, n) => sample.findings.map((entry, index) => ({
    ...entry, product: product.name, sample: sample.name, id: [product.mode, n, index].join("-"),
  })))
);
const storageKey = "rootsight:lab-report:v1";
const pickMode = (value?: string | null) => products.find(product => product.mode === value)?.mode;

export function InteractiveCyberLab({ initialMode = "malware" }: { initialMode?: LabMode }) {
  const [mode, setMode] = useState(initialMode);
  const [sampleIndex, setSampleIndex] = useState(0);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [saved, setSaved] = useState<SavedFinding[]>([]);
  const [notes, setNotes] = useState("");
  const [report, setReport] = useState(false);
  const [restored, setRestored] = useState(false);
  const product = products.find(p => p.mode === mode)!;
  const samples = labSamples[mode];
  const sample = samples[sampleIndex];
  const entries = sample.findings;
  const current = entries[active];
  const [picker, visual, source, result] = labTypes[mode];
  const last = active === entries.length - 1;
  const itemId = [mode, sampleIndex, active].join("-");
  const isSaved = saved.some(item => item.id === itemId);

  useEffect(() => {
    window.dispatchEvent(new CustomEvent("rootsight:prefill-contact", { detail: {service: product.name} }));
  }, [product.name]);

  useEffect(() => {
    try {
      const data = JSON.parse(sessionStorage.getItem(storageKey) || "{}");
      if (Array.isArray(data.ids)) setSaved(data.ids.map((id: string) => records.find(entry => entry.id === id)).filter(Boolean));
      if (typeof data.notes === "string") setNotes(data.notes.slice(0,3000));
    } catch { /* The lab also works with tab storage disabled. */ }
    setRestored(true);
  }, []);

  useEffect(() => {
    if (!restored) return;
    try {
      sessionStorage.setItem(storageKey, JSON.stringify({ ids: saved.map(item => item.id), notes }));
    } catch { /* Keep the report available in memory. */ }
  }, [saved, notes, restored]);

  function reset(nextMode: LabMode, nextSample = 0) {
    setPlaying(false);
    setActive(0);
    setSampleIndex(nextSample);
    setMode(nextMode);
  }

  function switchLab(nextMode: LabMode) {
    if (nextMode === mode) return;
    const url = new URL(location.href);
    url.hash = "";
    url.searchParams.set("mode", nextMode);
    history.pushState(null, "", url);
    reset(nextMode);
  }

  useEffect(() => {
    function syncLocation() {
      const legacy = location.hash.startsWith("#lab-") && pickMode(location.hash.slice(5));
      reset(legacy || pickMode(new URLSearchParams(location.search).get("mode")) || initialMode);
    }
    const selectLab = (event: Event) => {
      const requested = pickMode((event as CustomEvent).detail?.mode);
      if (requested) reset(requested);
    };
    syncLocation();
    window.addEventListener("rootsight:select-lab", selectLab);
    window.addEventListener("popstate", syncLocation);
    return () => {
      window.removeEventListener("rootsight:select-lab", selectLab);
      window.removeEventListener("popstate", syncLocation);
    };
  }, [initialMode]);

  useEffect(() => {
    if (!playing) return;
    if (last) { setPlaying(false); return; }
    const timer = window.setTimeout(() => setActive(active + 1), 3400);
    const pause = () => { if (document.hidden) setPlaying(false); };
    document.addEventListener("visibilitychange", pause);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", pause);
    };
  }, [playing, active, last]);

  function inspect(index: number) {
    setPlaying(false);
    setActive(index);
  }
  function toggleSave() {
    setPlaying(false);
    setSaved(items => isSaved ? items.filter(item => item.id !== itemId)
      : [...items, records.find(item => item.id === itemId)!]);
  }
  function discuss() {
    setPlaying(false);
    window.dispatchEvent(new CustomEvent("rootsight:prefill-contact", { detail: {service: product.name} }));
    document.getElementById("contact")?.scrollIntoView();
  }

  return <section className="live-studio" id="live-lab" aria-labelledby="lab-heading">
    <header className="lab-heading">
      <div><h1 id="lab-heading">Live lab.</h1><p>Explore fictional cases and build your own evidence report.</p></div>
      <button className="rs-pill rs-outline" onClick={() => { setPlaying(false); setReport(true); }} aria-haspopup="dialog">
        <FileText size={16}/> My report <span>{saved.length}</span>
      </button>
    </header>
    <div className="lab-tabs" role="group" aria-label="Choose a lab">
      {products.map(p => <button key={p.mode} aria-pressed={mode === p.mode} onClick={() => switchLab(p.mode)}>{p.name}</button>)}
    </div>
    <label className="lab-mobile-select">
      <select value={mode} aria-label="Choose a lab" onChange={e => switchLab(e.target.value as LabMode)}>
        {products.map(p => <option key={p.mode} value={p.mode}>{p.name}</option>)}
      </select>
      <ChevronDown size={18}/>
    </label>

    <div className="lab-workspace">
      <div className="lab-stage">
        <div className="lab-tools">
          {samples.length > 1 ? <label>
            <select aria-label={picker} value={sampleIndex} onChange={e => reset(mode, Number(e.target.value))}>
              {samples.map((entry, i) => <option value={i} key={entry.name}>{entry.name}</option>)}
            </select><ChevronDown size={16}/>
          </label> : <span>{sample.name}</span>}
          <span>{sample.caption}</span>
        </div>
        <div className="lab-visual" key={sample.name}>
          <LabVisual mode={mode} sample={sample} active={active} select={inspect}/>
        </div>
        <div className="lab-transport">
          <button className="lab-play" onClick={() => { if (last) setActive(0); setPlaying(!playing); }}>
            {playing ? <Pause size={14}/> : last ? <RotateCcw size={14}/> : <Play fill="currentColor" size={12}/>}
            {playing ? "Pause" : last ? "Replay" : active ? "Resume" : "Play trace"}
          </button>
          <div className="lab-track">
            {entries.map((entry,i) => <button key={entry.label} data-done={i <= active} aria-label={"Inspect " + entry.label}
              aria-current={active === i ? "step" : undefined} onClick={() => inspect(i)}/>)}
          </div>
          <button aria-label="Previous finding" disabled={active === 0} onClick={() => inspect(active-1)}><ArrowLeft size={18}/></button>
          <button aria-label="Next finding" disabled={last} onClick={() => inspect(active+1)}><ArrowRight size={18}/></button>
        </div>
      </div>
      <section className="lab-inspector" aria-label="Finding">
        <header><span>{visual}</span><span>0{active+1} / 0{entries.length}</span></header>
        <div aria-live={playing ? "off" : "polite"} aria-atomic="true">
          <div key={itemId} className="lab-finding">
            <h2>{current.title}</h2><p>{current.detail}</p>
            <dl>
              <div><dt>{mode === "malware" ? "Destination" : "Record"}</dt><dd>{current.label}</dd></div>
              <div><dt>{source}</dt><dd>{current.source}</dd></div>
              <div><dt>{result}</dt><dd>{current.result}</dd></div>
              <div><dt>{mode === "llm" ? "Citation" : mode === "financial-intelligence" ? "Entry" : "Review"}</dt><dd>{current.note}</dd></div>
            </dl>
          </div>
        </div>
        <div className="lab-inspector-actions">
          <button className="rs-pill" onClick={toggleSave} aria-pressed={isSaved}>
            {isSaved ? <Check size={16}/> : <Bookmark size={15}/>} {isSaved ? "Saved to report" : "Save finding"}
          </button>
          <button className="rs-inline" onClick={discuss}>Discuss this case <ArrowUpRight size={15}/></button>
        </div>
      </section>
    </div>
    <LabLog key={sample.name} sample={sample} active={active} inspect={inspect} pause={() => setPlaying(false)}
      saved={entries.map((_, i) => saved.some(item => item.id === [mode, sampleIndex, i].join("-")))}/>
    {report && <LabReport items={saved} remove={id => setSaved(items => items.filter(item => item.id !== id))}
      close={() => setReport(false)} notes={notes} setNotes={setNotes}/>}
  </section>;
}
