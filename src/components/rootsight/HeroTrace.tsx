"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Play, X } from "lucide-react";
import { ParticleField } from "./ParticleField";

const steps = [
  ["An unexpected permission", "A sample loan app asks to read text messages. Why does it need access?"],
  ["A connection overseas", "In a sandbox, the app sends messages and contacts to an external server."],
  ["A release decision", "The report links the data transfer to the app. The team can block release until a retest confirms the fix."],
];

export function HeroTrace() {
  const [step, setStep] = useState(-1);
  const trigger = useRef<HTMLButtonElement>(null);
  const open = step >= 0;
  const last = step === steps.length - 1;

  const controls = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (open) controls.current?.querySelector<HTMLElement>(":scope > :last-child")?.focus({ preventScroll: true });
  }, [open, last]);

  function close() {
    setStep(-1);
    trigger.current?.focus({ preventScroll: true });
  }

  return <div className="rs-hero-art" data-tracing={open}
    onKeyDown={e => { if (open && e.key === "Escape") close(); }}>
    <ParticleField paused={open}/>
    <span aria-hidden="true" className="rs-art-corner"/>
    <button className="rs-trace-trigger" ref={trigger} aria-expanded={open}
      aria-controls="sample-trace" onClick={() => open ? close() : setStep(0)}>
      {open ? <X size={16}/> : <Play size={12} fill="currentColor"/>}
      {open ? "Close trace" : "Try a sample trace"}
    </button>
    <div id="sample-trace" hidden={!open}>
      {open && <>
        <div aria-live="polite" aria-atomic="true">
          <small>Sample investigation &nbsp; / &nbsp; 0{step + 1} of 03</small>
          <div className="rs-trace-scale" aria-hidden="true">
            {steps.map(([title],i) => <span key={title} data-lit={step >= i}/>)}
          </div>
          <div key={step} className="rs-trace-copy">
            <strong>{steps[step][0]}</strong>
            <p>{steps[step][1]}</p>
          </div>
        </div>
        <div className="rs-trace-nav" ref={controls}>
          {step > 0 && <button aria-label="Previous step" onClick={() => setStep(step - 1)}><ArrowLeft size={16}/></button>}
          {last ? <a href="/live-lab?mode=malware">Open lab <ArrowUpRight size={15}/></a>
            : <button onClick={() => setStep(step + 1)}>Next <ArrowRight size={15}/></button>}
        </div>
      </>}
    </div>
  </div>;
}
