"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, Plus } from "lucide-react";
import { questions } from "@/data/marketing";

export function FaqList() {
  const [question, setQuestion] = useState("");
  const [contactInstead, setContactInstead] = useState(false);

  function continueQuestion(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const message = question.trim();
    if (!message) return;
    const contactField = document.querySelector<HTMLInputElement>("#contact #rs-name");
    if (contactField) {
      window.dispatchEvent(new CustomEvent("rootsight:prefill-contact", {
        detail: { service: "General Inquiry", message, fromFaq: true },
      }));
      return;
    }
    try {
      sessionStorage.setItem("rootsight:question", message);
      window.location.assign("/contact?faq");
    } catch {
      setContactInstead(true);
    }
  }

  return (
    <div className="rs-faq-list">
      {questions.map(([question, answer]) => (
        <details key={question}>
          <summary>{question}<Plus size={21} aria-hidden="true" /></summary>
          <p>{answer}</p>
        </details>
      ))}
      <form onSubmit={continueQuestion}>
        <label htmlFor="own-question">Ask your own question</label>
        <div>
          <input id="own-question" required maxLength={4000} value={question}
            onChange={event => setQuestion(event.target.value)} placeholder="What would you like to know?" />
          <button className="rs-pill">Continue <ArrowRight size={15} aria-hidden="true" /></button>
        </div>
        {contactInstead && <p role="status">Open the <a className="rs-inline" href="/contact">contact form</a> to send your question.</p>}
      </form>
    </div>
  );
}
