"use client";

import { useState } from "react";
import { ArrowUpRight, Bookmark, Check } from "lucide-react";
import type { LabSample } from "@/data/lab";

// Each prompt is answered by one of the visible records in its sample.
const questions: Record<string, [string, string]> = {
  QuickLoan: ["Which destination received information after the app moved into the background?", "Singapore"],
  ChatPlus: ["Where did text copied in another app go?", "Frankfurt"],
  VaultPay: ["Which service received the signed ledger update?", "Bengaluru"],
  "Northwind Studio": ["Which record confirms the registered entity, beyond a shared mailbox?", "Registry"],
  "Meridian Press": ["Which record links the two editions despite their different titles?", "Catalogue"],
  "Vendor agreement": ["Which clause sets the cancellation notice period?", "Notice"],
  "Alert triage": ["Which entry places the event inside a scheduled service window?", "Context"],
  "Case summary": ["Which note identifies the document still missing from the case?", "Request"],
  "Team workspace": ["Which check still needs follow-up after the retest?", "Exports"],
  "Billing portal": ["Which check shows that address changes can now be traced?", "History"],
  "Account M-07": ["Which entry is a subtotal, rather than a separate transfer?", "Account M-07"],
};

type Props = {
  sample: LabSample;
  active: number;
  saved: boolean[];
  inspect: (index: number) => void;
  pause: () => void;
};

export function LabLog({ sample, active, saved, inspect, pause }: Props) {
  const [challenge, setChallenge] = useState(false);
  const [choice, setChoice] = useState<number | null>(null);
  const [prompt, answer] = questions[sample.name];
  const selected = choice === null ? null : sample.findings[choice];
  const correct = selected?.label === answer;

  function open(index: number) {
    inspect(index);
    document.querySelector(".lab-inspector")?.scrollIntoView({block:"center"});
  }

  return <section className="lab-index" aria-labelledby="log-heading">
    <div>
      <h2 id="log-heading">{challenge ? "Find the evidence" : "Evidence log"}</h2>
      <p>{sample.name} · {sample.findings.length} observations</p>
      <button className="rs-inline" onClick={() => {
        pause();
        setChoice(null);
        setChallenge(!challenge);
      }}>{challenge ? "Back to evidence log" : "Try a challenge"} <ArrowUpRight size={15}/></button>
    </div>
    {challenge ? <div className="lab-question">
      <h3>{prompt}</h3>
      <div role="group" aria-label="Choose the supporting record">
        {sample.findings.map((item,i) => <button key={item.label} aria-pressed={choice === i}
          onClick={() => setChoice(i)}>{item.label}{choice === i && correct && <Check size={16}/>}</button>)}
      </div>
      <div role="status">{selected && <p><strong>{correct ? "Correct." : "Try another record."}</strong> {selected.detail}</p>}</div>
      {choice !== null && <button className="rs-inline" onClick={() => open(choice)}>Inspect this record <ArrowUpRight size={15}/></button>}
    </div> : <ol>{sample.findings.map((entry,i) => <li key={entry.label}>
      <button aria-pressed={i === active} onClick={() => open(i)}>
        <span>0{i+1}</span><strong>{entry.label}</strong><span>{entry.title}</span>
        {saved[i] && <Bookmark size={14} fill="currentColor" aria-label="Saved"/>}
        <ArrowUpRight size={17}/>
      </button>
    </li>)}</ol>}
  </section>;
}
