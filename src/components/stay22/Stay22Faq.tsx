"use client";

import { FaqRotor } from "./FaqRotor";
import { useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { ArrowRight, CornerDownRight, MoveHorizontal } from "lucide-react";
import "./faq.css";

const entries = [
  {
    topic: "App data",
    question: "Where does my app send data?",
    answer: "We inspect the code, then run the app in an isolated environment. The report shows which servers it contacted and what it sent during the test.",
    photo: "/images/desk-studio-real.jpg",
  },
  {
    topic: "Privacy",
    question: "Can our data stay on-site?",
    answer: "Yes. We support on-premises and air-gapped deployments. You can also run a private deployment in your own cloud.",
    photo: "/images/tech-datacenter-radar.jpg",
  },
  {
    topic: "Testing",
    question: "What happens after a security test?",
    answer: "You get verified findings, a risk rating for each issue, and recommended fixes. Once your team makes the changes, we retest them.",
    photo: "/images/tech-investigator-osint.jpg",
  },
];

export function Stay22Faq() {
  const [active, setActive] = useState(0);
  const [ready, setReady] = useState(false);
  const [question, setQuestion] = useState("");
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const destinations: Record<string, number> = {
      ArrowLeft: (index + entries.length - 1) % entries.length,
      ArrowRight: (index + 1) % entries.length,
      Home: 0,
      End: entries.length - 1,
    };
    const next = destinations[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  function continueQuestion(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const message = question.trim();
    if (!message) return;
    window.dispatchEvent(new CustomEvent("rootsight:prefill-contact", {
      detail: { service: "General Inquiry", message, fromFaq: true },
    }));
  }

  return (
    <section id="faq" className="rs-questions" aria-labelledby="rs-questions-title">
      <div className="rs-rotor-floor" aria-hidden="true" />
      <div className="rs-questions-layout">
        <header className="rs-questions-intro">
          <h2 id="rs-questions-title">What’s on <br />your <em>mind?</em></h2>
        </header>

        <div className="rs-rotor-unit" data-ready={ready}>
          <div className="rs-rotor-stage">
            <FaqRotor entries={entries} active={active} onSelect={setActive} onReady={setReady} />
            {entries.map((entry, index) => (
              <div key={entry.topic} id={`rs-answer-${index}`} role="tabpanel"
                aria-labelledby={`rs-topic-${index}`} tabIndex={0} hidden={index !== active}
                className="rs-rotor-reading">
                <h3>{entry.question}</h3>
                <p>{entry.answer}</p>
              </div>
            ))}
          </div>
          <div className="rs-rotor-controls">
            <div role="tablist" aria-label="Question topics" className="rs-rotor-tabs">
              {entries.map(({ topic }, index) => (
                <button type="button" key={topic} role="tab" id={`rs-topic-${index}`}
                  ref={node => { tabs.current[index] = node; }}
                  aria-selected={active === index} aria-controls={`rs-answer-${index}`}
                  tabIndex={active === index ? 0 : -1}
                  onClick={() => setActive(index)} onKeyDown={event => navigate(event, index)}>
                  {topic}
                </button>
              ))}
            </div>
            {ready && <span className="rs-rotor-hint"><MoveHorizontal aria-hidden="true" /> Drag to rotate</span>}
          </div>
        </div>

        <form className="rs-ask-form" onSubmit={continueQuestion}>
          <label htmlFor="rs-own-question"><CornerDownRight aria-hidden="true" /> Ask your own question</label>
          <div className="rs-ask-line">
            <input id="rs-own-question" type="text" required value={question}
              onChange={event => setQuestion(event.target.value)} placeholder="Write your question…" />
            <button type="submit" aria-label="Continue to contact with your question" disabled={!question.trim()}>
              Continue <ArrowRight aria-hidden="true" />
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
