"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, LoaderCircle, X } from "lucide-react";
import styles from "./rootsight.module.css";

export function ContactDialog({ open, service, onClose }: { open: boolean; service: string; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [error, setError] = useState("");

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      setStatus("idle");
      setError("");
      dialog.showModal();
      const previous = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => { document.body.style.overflow = previous; };
    }
    dialog.close();
  }, [open]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    setStatus("sending");
    setError("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(fields)),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to send. Please try again.");
      if (data.provider === "dev-log") {
        throw new Error("Email delivery is not connected in this preview. Please email contact@rootsight.in directly.");
      }
      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Unable to send. Please email us directly.");
    }
  }

  return (
    <dialog ref={dialogRef} className={styles.contactDialog} aria-labelledby="contact-title" onCancel={onClose} onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
      <div className={styles.dialogInner}>
        <button type="button" className={styles.dialogClose} onClick={onClose} aria-label="Close contact form"><X size={21} /></button>
        {status === "success" ? (
          <div className={styles.contactSuccess} role="status">
            <span><Check size={30} /></span>
            <p className={styles.eyebrow}>MESSAGE RECEIVED</p>
            <h2 id="contact-title">You’re on our radar.</h2>
            <p>Our team will be in touch at the email you provided.</p>
            <button type="button" className={styles.darkButton} onClick={onClose}>Back to Rootsight <ArrowUpRight size={18} /></button>
          </div>
        ) : (
          <>
            <p className={styles.eyebrow}>START A CONVERSATION</p>
            <h2 id="contact-title">What’s your<br />next challenge?</h2>
            <p className={styles.dialogIntro}>A direct line to the people building your solution.</p>
            <form onSubmit={handleSubmit}>
              <div className={styles.formRow}>
                <label>Your name<input name="name" autoComplete="name" placeholder="Alex Morgan" required maxLength={120} /></label>
                <label>Email address<input name="email" type="email" autoComplete="email" placeholder="alex@company.com" required maxLength={254} /></label>
              </div>
              <label>I’m interested in<select key={service} name="service" defaultValue={service || "General inquiry"}>
                <option>General inquiry</option><option>Malware analysis</option><option>OSINT intelligence</option><option>AI automation</option><option>Security testing</option>
              </select></label>
              <label>A little about your project<textarea name="message" rows={3} placeholder="What would you like to solve?" required maxLength={5000} /></label>
              {status === "error" && <p className={styles.formError} role="alert">{error}</p>}
              <button type="submit" disabled={status === "sending"} className={styles.darkButton}>{status === "sending" ? <>Sending <LoaderCircle size={18} className={styles.spinner} /></> : <>Send message <ArrowUpRight size={18} /></>}</button>
            </form>
            <a className={styles.directEmail} href="mailto:contact@rootsight.in">Or email contact@rootsight.in <ArrowUpRight size={14} /></a>
          </>
        )}
      </div>
    </dialog>
  );
}
