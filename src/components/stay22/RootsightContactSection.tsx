"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { ArrowUpRight, CheckCircle2, Mail, ShieldCheck, Loader2 } from "lucide-react";

const SERVICE_OPTIONS = [
  "Malware Analyzer",
  "OSINT Pipeline",
  "LLM Automation",
  "VAPT Services",
  "General Inquiry",
] as const;

export function RootsightContactSection() {
  const [selectedService, setSelectedService] = useState<string>("Malware Analyzer");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorText, setErrorText] = useState("");

  const nameInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let focusFrame = 0;
    const onPrefill = (event: Event) => {
      const custom = event as CustomEvent<{ service?: string; message?: string; fromFaq?: boolean }>;
      if (custom.detail?.service) {
        setSelectedService(custom.detail.service);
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
          service: selectedService,
          message,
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
      confetti({
        particleCount: 45,
        spread: 55,
        origin: { y: 0.75 },
        colors: ["#ffb200", "#262222", "#10b981", "#f2e4d8"],
      });
    } catch (err) {
      setStatus("error");
      setErrorText(err instanceof Error ? err.message : "Something went wrong.");
    }
  };

  return (
    <section
      id="contact"
      className="pt-24 pb-14 md:pt-24 md:pb-16 bg-[#f2e4d8] text-[#262222] border-b border-[#262222]/10 relative z-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5 space-y-4">
            <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-[#262222]/60">
              <span className="w-2 h-2 rounded-full bg-[#ffb200]" />
              Start a Conversation
            </span>

            <h2
              className="rs-scroll-heading font-heading text-3xl sm:text-5xl font-normal leading-[0.98] tracking-tight text-[#262222]"
              style={{ fontFamily: "'Exposure', Georgia, serif" }}
            >
              Let’s talk{" "}
              <em
                className="font-serif italic font-normal"
                style={{ fontFamily: "'Exposure', Georgia, serif", fontStyle: "italic" }}
              >
                security
              </em>{" "}
              or AI.
            </h2>

            <p className="text-sm sm:text-base text-[#262222]/80 leading-relaxed font-medium">
              Tell us what you need. A founder will reply.
            </p>

            <div className="pt-3 space-y-2.5 border-t border-[#262222]/10">
              <div className="flex items-center gap-3 text-sm font-semibold text-[#262222]">
                <span className="w-8 h-8 rounded-full bg-[#262222] text-[#ffb200] flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </span>
                <a href="mailto:contact@rootsight.in" className="hover:underline font-mono">
                  contact@rootsight.in
                </a>
              </div>
              <div className="flex items-center gap-3 text-xs sm:text-sm font-medium text-[#262222]/75">
                <span className="w-8 h-8 rounded-full bg-[#ffb200]/25 text-[#262222] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </span>
                <span>NDA-protected • Startup India (DPIIT) Registered</span>
              </div>
            </div>
          </div>

          {/* Right Minimalist Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35 }}
            className="lg:col-span-7 rounded-[26px] bg-[#faf4ec] border border-[#262222]/10 p-6 sm:p-8 shadow-xl"
          >
            {status === "success" ? (
              <div className="py-12 text-center space-y-5">
                <div className="w-14 h-14 rounded-full bg-[#10b981]/15 text-[#10b981] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3
                  className="font-heading text-3xl sm:text-4xl text-[#262222]"
                  style={{ fontFamily: "'Exposure', Georgia, serif" }}
                >
                  Brief received.
                </h3>
                <p className="text-sm sm:text-base text-[#262222]/75 max-w-md mx-auto">
                  We’ll reply by email about <strong>{selectedService}</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="stay22-btn-primary text-xs cursor-pointer"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Service Selector Pills */}
                <div className="space-y-2.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#262222]/65">
                    What can we help you with?
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {SERVICE_OPTIONS.map((service) => {
                      const active = selectedService === service;
                      return (
                        <button
                          key={service}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setSelectedService(service)}
                          className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold border transition-all cursor-pointer ${
                            active
                              ? "bg-[#262222] text-[#ffb200] border-[#262222] shadow-sm"
                              : "bg-white text-[#262222]/80 border-[#262222]/15 hover:border-[#262222]"
                          }`}
                        >
                          {service}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Name & Email */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="rs-name" className="block text-xs font-bold text-[#262222]/75">
                      Your Name
                    </label>
                    <input
                      ref={nameInput}
                      id="rs-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Aarav Mehta"
                      className="w-full rounded-xl bg-white border border-[#262222]/15 px-4 py-3 text-sm text-[#262222] placeholder:text-[#262222]/35 focus:outline-none focus:border-[#ffb200] transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="rs-email" className="block text-xs font-bold text-[#262222]/75">
                      Work or Agency Email
                    </label>
                    <input
                      id="rs-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="w-full rounded-xl bg-white border border-[#262222]/15 px-4 py-3 text-sm text-[#262222] placeholder:text-[#262222]/35 focus:outline-none focus:border-[#ffb200] transition-colors"
                    />
                  </div>
                </div>

                {/* Message / Problem Statement */}
                <div className="space-y-1.5">
                  <label htmlFor="rs-message" className="block text-xs font-bold text-[#262222]/75">
                    Tell us what you need
                  </label>
                  <textarea
                    id="rs-message"
                    required
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="A brief description of your project"
                    className="w-full rounded-2xl bg-white border border-[#262222]/15 px-4 py-3 text-sm text-[#262222] placeholder:text-[#262222]/35 focus:outline-none focus:border-[#ffb200] transition-colors resize-none"
                  />
                </div>

                {status === "error" && (
                  <p className="text-xs font-semibold text-[#c53030]">{errorText}</p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <span className="text-xs text-[#262222]/55">
                    Confidential inquiry.
                  </span>
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="stay22-btn-yellow inline-flex items-center gap-2 shadow-md hover:scale-[1.02] transition-all cursor-pointer disabled:opacity-60"
                  >
                    {status === "submitting" ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Request</span>
                        <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
