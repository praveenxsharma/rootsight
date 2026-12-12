"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, CheckCircle2, Loader2, Mail, MapPin, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/data/content";

import { products } from "@/data/marketing";
import { ContactPostcard, type ContactPurpose } from "@/components/rootsight/ContactPostcard";

const SERVICE_OPTIONS = [...products.map(product => product.name), "General Inquiry"];
const briefs = {
  malware: ["App platform", ["Android", "iOS", "Multiple platforms"], "What behaviour would you like us to check?", "For example, where does the app send location data?"],
  osint: ["Public sources", ["Domains", "Public accounts", "Company records", "Several sources"], "What connection are you trying to verify?", "Describe the types of records you need to compare."],
  llm: ["Deployment preference", ["Private cloud", "On premises", "Air-gapped"], "Which task would you like to automate?", "Describe the documents you receive and the output you need."],
  vapt: ["Review scope", ["Web application", "Mobile application", "API", "Infrastructure"], "What should the review cover?", "Describe the release timeline and whether you need a retest."],
  "financial-intelligence": ["Area of interest", ["Sample walkthrough", "Team training", "Offline deployment"], "How would your team use Financial Intelligence?", "Describe your workflow without including personal or case details."],
  general: ["Topic", ["Product demo", "Partnership", "Other"], "Tell us what you need", "A brief description of your project"],
} as const;

export function RootsightContactSection({initialService = "Malware Analyzer", initialMessage = "", purpose}: {initialService?: string; initialMessage?: string; purpose?: ContactPurpose} = {}) {
  const [selectedService, setSelectedService] = useState<string>(initialService);
  const [detail, setDetail] = useState("");
  const selectedProduct = products.find(product => product.name === selectedService);
  const mode = selectedProduct?.mode ?? "general";
  const [detailLabel, choices, question, hint] = briefs[mode];
  const prefix = detail ? detailLabel + ": " + detail + "\n\n" : "";
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState(initialMessage);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorText, setErrorText] = useState("");

  const nameInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (window.location.pathname !== "/contact" || !new URLSearchParams(window.location.search).has("faq")) return;
    try {
      const question = sessionStorage.getItem("rootsight:question");
      sessionStorage.removeItem("rootsight:question");
      if (question) setMessage(question);
    } catch {
      // The contact form still works when storage is unavailable.
    }
  }, []);

  useEffect(() => {
    let focusFrame = 0;
    const onPrefill = (event: Event) => {
      const custom = event as CustomEvent<{ service?: string; message?: string; fromFaq?: boolean }>;
      if (custom.detail?.service) {
        setSelectedService(custom.detail.service);
        setDetail("");
      }
      if (custom.detail?.message) {
        const next = custom.detail.message;
        setMessage(current => {
          if (!custom.detail.fromFaq || !current.trim()) return next;
          if (current === next || current.endsWith(`\n\n${next}`)) return current;
          return `${current.trimEnd()}\n\n${next}`;
        });
      }
      setStatus("idle");
      if (custom.detail.fromFaq) {
        cancelAnimationFrame(focusFrame);
        focusFrame = requestAnimationFrame(() => {
          nameInput.current?.focus({ preventScroll: true });
          nameInput.current?.scrollIntoView({
            block: "center",
            behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
          });
        });
      }
    };

    window.addEventListener("rootsight:prefill-contact", onPrefill);
    return () => {
      window.removeEventListener("rootsight:prefill-contact", onPrefill);
      cancelAnimationFrame(focusFrame);
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorText("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          service: selectedProduct?.slug ?? selectedService,
          message: prefix + message,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Unable to send request right now.");
      }

      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
      setDetail("");
    } catch (err) {
      setStatus("error");
      setErrorText(err instanceof Error ? err.message : "Something went wrong.");
    }
  };

  return (
    <section className={purpose ? "rs-contact contact-page edition" : "rs-section rs-contact"} id="contact">
      {purpose ? <ContactPostcard purpose={purpose}/> : <div className="rs-section-head">
        <h2>Let’s talk security or AI.</h2>
        <p>Tell us what you need. A founder will reply by email.</p>
        <address className="rs-contact-details">
          <a href={`mailto:${SITE_CONFIG.email}`}><Mail size={17} aria-hidden="true" />{SITE_CONFIG.email}</a>
          <a href={`tel:${SITE_CONFIG.phone}`}><Phone size={17} aria-hidden="true" />{SITE_CONFIG.phoneDisplay}</a>
          <div><MapPin size={17} aria-hidden="true" /><span>{SITE_CONFIG.streetAddress}<br />{SITE_CONFIG.location}</span></div>
        </address>
      </div>}
      <div className="rs-contact-panel" data-reveal>
        {status === "success" ? (
          <div className="rs-contact-success" role="status">
            <CheckCircle2 size={26} aria-hidden="true" />
            <h3>Brief received.</h3>
            <p>We’ll reply by email about <strong>{selectedService}</strong>.</p>
            <button type="button" className="rs-pill" onClick={() => setStatus("idle")}>Send another inquiry</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} aria-label="Contact Rootsight">
            {purpose && <h2>{purpose === "demo" ? "Request a walkthrough" : purpose === "disclosure" ? "Responsible disclosure" : "Send a message"}</h2>}
            <fieldset>
              <legend>What can we help you with?</legend>
              <div className="rs-contact-options">
                {SERVICE_OPTIONS.map(service => (
                  <button type="button" key={service} aria-pressed={selectedService === service}
                    onClick={() => {
                      if (service !== selectedService) setDetail("");
                      setSelectedService(service);
                    }}>{service}</button>
                ))}
              </div>
            </fieldset>
            <label className="rs-service-detail" key={mode}>
              {detailLabel} <span>(optional)</span>
              <select value={detail} onChange={event => setDetail(event.target.value)}>
                <option value="">Choose an option</option>
                {choices.map(choice => <option key={choice}>{choice}</option>)}
              </select>
            </label>
            <div className="rs-contact-fields">
              <label>
                Your name
                <input ref={nameInput} id="rs-name" autoComplete="name" maxLength={100} required
                  value={name} onChange={event => setName(event.target.value)} />
              </label>
              <label>
                Work or agency email
                <input type="email" id="rs-email" autoComplete="email" maxLength={254} required
                  value={email} onChange={event => setEmail(event.target.value)} />
              </label>
            </div>
            <label>
              {purpose === "disclosure" ? "What did you observe?" : question}
              <textarea id="rs-message" maxLength={4000 - prefix.length} required rows={4}
                value={message} onChange={event => setMessage(event.target.value)}
                placeholder={purpose === "disclosure" ? "Leave out credentials and personal data." : hint} />
            </label>
            {message.length + prefix.length > 4000 && <p role="alert" className="rs-contact-error">Please shorten your message by {message.length + prefix.length - 4000} characters.</p>}
            {status === "error" && <p role="alert" className="rs-contact-error">{errorText}</p>}
            <button type="submit" disabled={status === "submitting" || message.length + prefix.length > 4000} className="rs-pill">
              {status === "submitting" ? <>Sending… <Loader2 size={16} className="animate-spin" aria-hidden="true" /></> :
                <>Submit request <ArrowRight size={16} aria-hidden="true" /></>}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
