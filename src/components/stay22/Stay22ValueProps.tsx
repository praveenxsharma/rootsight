"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { RiveAnimation } from "./RiveAnimation";
import { Fit, Alignment } from "@rive-app/react-canvas";
import { MalwareOsintLiveVisual, LlmVaptLiveVisual } from "./MinimalCardVisuals";
import { KineticClock } from "./KineticClock";
import { RackEngraving } from "./RackEngraving";
import { RootsightHubDiagram } from "./RootsightHubDiagram";

const INTEL_TICKER_ITEMS = [
  "Decompilation",
  "Sandbox analysis",
  "App traffic",
  "Identity graphs",
  "Public records",
];

const AUTOMATION_VAPT_TICKER_ITEMS = [
  "Private AI",
  "Triage",
  "Web & mobile testing",
  "API audits",
  "Cloud security",
];

export function Stay22ValueProps() {
  const oneReasonRef = useRef<HTMLElement>(null);
  const columnsRef = useRef<HTMLElement>(null);

  // Stacking cards refs
  const card1Ref = useRef<HTMLElement>(null);
  const placeholder0Ref = useRef<HTMLDivElement>(null);
  const card2Ref = useRef<HTMLElement>(null);
  const placeholder1Ref = useRef<HTMLDivElement>(null);

  const [card1Height, setCard1Height] = useState(680);
  const [card2Height, setCard2Height] = useState(680);

  const [firstFocus, setFirstFocus] = useState(0);
  const [secondFocus, setSecondFocus] = useState(0);

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const focusAt = (top: number, height: number) => {
      if (motionPreference.matches) return 0;
      const travel = (window.innerHeight * 0.78 - top) / Math.max(height, window.innerHeight * 0.7);
      return Math.min(2, Math.max(0, Math.floor(travel * 3)));
    };
    const updateHeights = () => {
      if (card1Ref.current) {
        setCard1Height(card1Ref.current.offsetHeight);
      }
      if (card2Ref.current) {
        setCard2Height(card2Ref.current.offsetHeight);
      }
    };

    updateHeights();
    window.addEventListener("resize", updateHeights);

    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          // Card 1 scroll progress calculation based on placeholder 0
          if (placeholder0Ref.current && card1Ref.current) {
            const p0Rect = placeholder0Ref.current.getBoundingClientRect();
            setFirstFocus(focusAt(p0Rect.top, p0Rect.height));
            const stickyTop = 96;
            const scrolled = stickyTop - p0Rect.top;
            const totalDistance = Math.max(1, placeholder0Ref.current.offsetHeight);
            const progress1 = Math.min(1, Math.max(0, scrolled / totalDistance));

            const scale1 = 1 - progress1 * 0.05;
            const translateY1 = -progress1 * 16;
            const brightness1 = 1 - progress1 * 0.12;

            const tilt = motionPreference.matches ? 0 : -5 * progress1;
            card1Ref.current.style.transform = `perspective(1400px) translateY(${translateY1}px) rotateX(${tilt}deg) scale(${scale1})`;
            card1Ref.current.style.filter = `brightness(${brightness1})`;
          }

          // Card 2 scroll progress calculation based on placeholder 1
          if (placeholder1Ref.current && card2Ref.current) {
            const p1Rect = placeholder1Ref.current.getBoundingClientRect();
            setSecondFocus(focusAt(p1Rect.top, p1Rect.height));
            const stickyTop2 = 104;
            const scrolled2 = stickyTop2 - p1Rect.top;
            const totalDistance2 = Math.max(1, placeholder1Ref.current.offsetHeight);
            const progress2 = Math.min(1, Math.max(0, scrolled2 / totalDistance2));

            const scale2 = 1 - progress2 * 0.04;
            const translateY2 = -progress2 * 12;

            // As the second card crosses the viewport, its leading edge settles onto the stack.
            const entry = Math.min(1, Math.max(0, (p1Rect.top - stickyTop2) / Math.max(1, window.innerHeight - stickyTop2)));
            const tilt = motionPreference.matches ? 0 : entry * 12;
            card2Ref.current.style.transform = `perspective(1400px) translateY(${translateY2}px) rotateX(${tilt}deg) scale(${scale2})`;
          }

          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("resize", updateHeights);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div className="bg-[#f2e4d8] text-[#262222] relative w-full">
      {/* ========================================================
          SECTION 1: Step through.
          ======================================================== */}
      <section id="step-through" className="py-14 md:py-20 text-center px-6 relative z-10">
        <div className="rs-threshold">
          <div className="flex flex-col items-center md:items-start">
          <h2
            className="font-heading text-4xl sm:text-5xl md:text-6xl font-normal leading-[0.95] tracking-tight text-[#262222]"
            style={{ fontFamily: "'Exposure', Georgia, serif" }}
          >
            Step through.
          </h2>

          <nav className="mt-6 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="#live-lab"
              className="stay22-btn-yellow rs-lab-trace flex items-center gap-2 group shadow-lg hover:scale-105 transition-all"
            >
              <span>Try the lab</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>

            <a
              href="#contact"
              className="stay22-btn-primary flex items-center gap-2 group shadow-lg hover:scale-105 transition-all"
            >
              <span>Book a Demo</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
          </nav>
          </div>
          <KineticClock />
        </div>
      </section>

      {/* ========================================================
          SECTION 2: Your Cyber & AI Partner & STACKED CARDS
          ======================================================== */}
      <section id="solutions" className="py-12 md:py-16 px-4 sm:px-8 lg:px-10 border-t border-[#262222]/10 relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-10 md:mb-12">
          <h2
            className="font-heading text-3xl sm:text-5xl md:text-6xl font-normal leading-[0.95] tracking-tight text-[#262222]"
            style={{ fontFamily: "'Exposure', Georgia, serif" }}
          >
            Your{" "}
            <em
              className="font-serif italic font-normal text-[#262222]"
              style={{ fontFamily: "'Exposure', Georgia, serif", fontStyle: "italic" }}
            >
              cyber &amp; AI
            </em>{" "}
            partner.
          </h2>
        </div>

        {/* ====================================================
            AUTHENTIC STAY22 STACKED CONTENT GRID (pb-row-stacked-content)
            ==================================================== */}
        <div
          className="pb-row-stacked-content max-w-7xl mx-auto grid grid-cols-1 relative"
          style={{
            gridTemplateRows: `repeat(2, auto)`,
          }}
        >
          {/* CARD 1 (Malware Analyzer & OSINT Pipeline): Fits cleanly on one viewport */}
          <article
            ref={card1Ref}
            id="creators"
            className="pb-row-stacked-content__content rounded-[28px] md:rounded-[32px] bg-[#ffb200] text-[#2a2626] p-5 sm:p-7 md:p-9 shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-6 items-center z-10 will-change-transform"
            style={{
              gridColumn: "1",
              gridRow: "1 / span 2",
              position: "sticky",
              top: `min(86px, calc(100svh - ${card1Height + 16}px))`,
              alignSelf: "start",
              transformOrigin: "top center",
              transition: "transform 0.08s ease-out, filter 0.08s ease-out",
            }}
          >
            <div className="min-w-0 lg:col-span-6 space-y-3.5 flex flex-col justify-between">
              <div className="space-y-2.5">
                <span className="inline-block text-[11px] font-extrabold uppercase tracking-widest bg-black/10 px-3 py-1 rounded-full">
                  Malware &amp; OSINT
                </span>
                <h3
                  className="font-heading text-2xl sm:text-4xl font-normal leading-[1.06]"
                  style={{ fontFamily: "'Exposure', Georgia, serif" }}
                >
                  Follow the{" "}
                  <em className="font-serif italic">data.</em>
                </h3>
                <p className="text-sm sm:text-base text-[#2a2626]/85 leading-relaxed font-medium">
                  App traffic and public records in one report.
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                <a
                  href="#products"
                  className="inline-flex items-center px-3 py-1 rounded-full border border-[#2a2626]/40 text-[11px] font-extrabold uppercase tracking-wide hover:bg-[#2a2626] hover:text-[#ffb200] transition-colors"
                >
                  Static &amp; Dynamic Lab
                </a>
                <a
                  href="#products"
                  className="inline-flex items-center px-3 py-1 rounded-full border border-[#2a2626]/40 text-[11px] font-extrabold uppercase tracking-wide hover:bg-[#2a2626] hover:text-[#ffb200] transition-colors"
                >
                  App Data-Flow
                </a>
                <a
                  href="#products"
                  className="inline-flex items-center px-3 py-1 rounded-full border border-[#2a2626]/40 text-[11px] font-extrabold uppercase tracking-wide hover:bg-[#2a2626] hover:text-[#ffb200] transition-colors"
                >
                  OSINT Pipeline
                </a>
              </div>

              {/* Running Horizontal Marquee Ticker 1 */}
              <div className="w-full overflow-hidden py-2 border-y border-black/10">
                <div className="animate-ticker flex items-center gap-6 whitespace-nowrap">
                  {[...INTEL_TICKER_ITEMS, ...INTEL_TICKER_ITEMS, ...INTEL_TICKER_ITEMS, ...INTEL_TICKER_ITEMS].map((name, i) => (
                    <span
                      key={i}
                      aria-hidden={i >= INTEL_TICKER_ITEMS.length}
                      className="text-xs sm:text-sm font-bold text-[#2a2626]/80 flex items-center gap-3"
                    >
                      <span>{name}</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-black/30" />
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <a
                  href="#live-lab"
                  className="inline-flex items-center gap-2 bg-[#2a2626] text-[#f2e4d8] hover:bg-black px-5 py-2.5 rounded-full font-bold text-xs sm:text-sm tracking-tight transition-all shadow-md hover:scale-105"
                >
                  <span>Open the lab</span>
                  <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                </a>
              </div>
            </div>

            {/* Right Media: Bespoke live-animated Malware & OSINT telemetry visual */}
            <div className="min-w-0 lg:col-span-6 relative flex justify-center items-center">
              <MalwareOsintLiveVisual focus={firstFocus} />
            </div>
          </article>

          {/* PLACEHOLDER 0: Reserves scroll track height for Card 1 */}
          <div
            ref={placeholder0Ref}
            id="placeholder0"
            className="pb-row-stacked-content__placeholder pointer-events-none"
            style={{
              gridColumn: "1",
              gridRow: "1 / span 1",
              height: `${card1Height + 60}px`,
              visibility: "hidden",
            }}
            aria-hidden="true"
          />

          {/* CARD 2 (LLM Workflow Automation & VAPT Services): Fits cleanly on one viewport */}
          <article
            ref={card2Ref}
            id="platforms"
            className="pb-row-stacked-content__content rounded-[28px] md:rounded-[32px] bg-[#2a2626] text-[#f2e4d8] p-5 sm:p-7 md:p-9 shadow-[0_-25px_60px_rgba(0,0,0,0.55)] overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-6 items-center z-20 will-change-transform"
            style={{
              gridColumn: "1",
              gridRow: "2 / span 1",
              position: "sticky",
              top: `min(94px, calc(100svh - ${card2Height + 16}px))`,
              alignSelf: "start",
              transformOrigin: "top center",
              transition: "transform 0.08s ease-out",
            }}
          >
            <div className="min-w-0 lg:col-span-6 space-y-3.5 flex flex-col justify-between order-2 lg:order-1">
              <div className="space-y-2.5">
                <span className="inline-block text-[11px] font-extrabold uppercase tracking-widest bg-white/10 text-[#ffb200] px-3 py-1 rounded-full">
                  LLM automation &amp; VAPT
                </span>
                <h3
                  className="font-heading text-2xl sm:text-4xl font-normal leading-[1.06] text-white"
                  style={{ fontFamily: "'Exposure', Georgia, serif" }}
                >
                  Test systems. <em className="font-serif italic text-[#ffb200]">Automate triage.</em>
                </h3>
                <p className="text-sm sm:text-base text-white/80 leading-relaxed font-medium">
                  Private AI and hands-on security testing.
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {[
                  { label: "Custom LLM Agents", href: "#live-lab" },
                  { label: "Workflow AI", href: "#live-lab" },
                  { label: "Web & Mobile VAPT", href: "#products" },
                  { label: "API & Cloud Audits", href: "#products" },
                ].map((item, idx) => (
                  <a
                    key={idx}
                    href={item.href}
                    className="inline-flex items-center px-3 py-1 rounded-full border border-white/20 text-[11px] font-extrabold uppercase tracking-wide text-white hover:bg-white hover:text-[#2a2626] transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
              </div>

              {/* Running Horizontal Marquee Ticker 2 */}
              <div className="w-full overflow-hidden py-2 border-y border-white/10">
                <div className="animate-ticker flex items-center gap-6 whitespace-nowrap">
                  {[...AUTOMATION_VAPT_TICKER_ITEMS, ...AUTOMATION_VAPT_TICKER_ITEMS, ...AUTOMATION_VAPT_TICKER_ITEMS, ...AUTOMATION_VAPT_TICKER_ITEMS].map((name, i) => (
                    <span
                      key={i}
                      aria-hidden={i >= AUTOMATION_VAPT_TICKER_ITEMS.length}
                      className="text-xs sm:text-sm font-bold text-white/80 flex items-center gap-3"
                    >
                      <span className="text-[#ffb200]">{name}</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-white/30" />
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 bg-[#ffb200] text-[#2a2626] hover:bg-[#ffa000] px-5 py-2.5 rounded-full font-bold text-xs sm:text-sm tracking-tight transition-all shadow-md hover:scale-105"
                >
                  <span>Talk to our team</span>
                  <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                </a>
              </div>
            </div>

            {/* Right Media: Bespoke live-animated LLM Automation & VAPT visual */}
            <div className="min-w-0 lg:col-span-6 order-1 lg:order-2 relative flex justify-center items-center">
              <LlmVaptLiveVisual focus={secondFocus} />
            </div>
          </article>

          {/* PLACEHOLDER 1: Reserves scroll track height for Card 2 */}
          <div
            ref={placeholder1Ref}
            id="placeholder1"
            className="pb-row-stacked-content__placeholder pointer-events-none"
            style={{
              gridColumn: "1",
              gridRow: "2 / span 1",
              height: `${card2Height + 45}px`,
              visibility: "hidden",
            }}
            aria-hidden="true"
          />
        </div>
      </section>

      {/* ========================================================
          SECTION 3: From discovery to remediation (Interactive onereason.riv)
          ======================================================== */}
      <section
        ref={oneReasonRef}
        id="discovery"
        className="pb-row-text-media-shape pb-14 md:pb-16 px-4 sm:px-8 lg:px-10 border-t border-[#262222]/10 bg-[#eadecc] relative z-30 shadow-[0_-25px_60px_rgba(0,0,0,0.2)]"
      >
        <div className="rs-discovery-intro">
          <div className="rs-discovery-copy">
            <h2>From discovery<br />to <em>remediation</em></h2>
            <nav aria-label="Discovery">
              <a href="#products" className="stay22-btn-yellow">
                Explore Solutions <ArrowRight aria-hidden="true" />
              </a>
              <a href="#contact" className="rs-discovery-link">
                Discuss your project <ArrowUpRight aria-hidden="true" />
              </a>
            </nav>
          </div>
          <RackEngraving />
        </div>

        {/* Custom Animated Rootsight Hub-and-Spoke Diagram (replaces travel onereason.riv) */}
        <RootsightHubDiagram />
      </section>

      {/* ========================================================
          SECTION 4: How we work (human.riv, lucrative.riv, effortless.riv)
          ======================================================== */}
      <section
        ref={columnsRef}
        id="why-rootsight"
        className="pt-20 pb-14 md:pt-24 md:pb-16 px-4 sm:px-8 lg:px-10 border-t border-[#262222]/10 relative z-30 bg-[#f2e4d8]"
      >
        <div className="max-w-4xl mx-auto text-center mb-10">
          <h2
            className="font-heading text-3xl sm:text-5xl font-normal leading-[0.95] tracking-tight text-[#262222]"
            style={{ fontFamily: "'Exposure', Georgia, serif" }}
          >
            How we work
          </h2>
        </div>

        {/* 3 Compact Feature Cards fitting cleanly on one screen */}
        <div className="rs-depth-grid max-w-7xl mx-auto grid gap-6 md:grid-cols-3">
          {/* Column 1: Deep Visibility (human.riv) */}
          <div className="rs-depth-surface group rounded-[26px] bg-[#faf4ec] border border-[#262222]/10 p-5 sm:p-6 flex flex-col justify-between shadow-sm hover:shadow-2xl hover:border-[#ffb200] transition-all duration-300">
            <div>
              <div className="w-full h-44 sm:h-48 rounded-2xl overflow-hidden mb-4 bg-[#f2e4d8]/40 border border-[#262222]/5 flex items-center justify-center p-2 relative">
                <RiveAnimation
                  src="/stay22/human.riv"
                  stateMachines="State Machine 1"
                  fit={Fit.Contain}
                  alignment={Alignment.Center}
                  autoplay={true}
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              <h3
                className="font-heading text-2xl sm:text-3xl font-normal text-[#262222] tracking-tight mb-2"
                style={{ fontFamily: "'Exposure', Georgia, serif" }}
              >
                Deep Visibility
              </h3>
              <p className="text-sm text-[#262222]/80 leading-relaxed font-medium">
                Trace app traffic and connect public findings.
              </p>
            </div>

          </div>

          {/* Column 2: Security First (lucrative.riv) */}
          <div className="rs-depth-surface group rounded-[26px] bg-[#faf4ec] border border-[#262222]/10 p-5 sm:p-6 flex flex-col justify-between shadow-sm hover:shadow-2xl hover:border-[#ffb200] transition-all duration-300">
            <div>
              <div className="w-full h-44 sm:h-48 rounded-2xl overflow-hidden mb-4 bg-[#f2e4d8]/40 border border-[#262222]/5 flex items-center justify-center p-2 relative">
                <RiveAnimation
                  src="/stay22/lucrative.riv"
                  stateMachines="State Machine 1"
                  fit={Fit.Contain}
                  alignment={Alignment.Center}
                  autoplay={true}
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              <h3
                className="font-heading text-2xl sm:text-3xl font-normal text-[#262222] tracking-tight mb-2"
                style={{ fontFamily: "'Exposure', Georgia, serif" }}
              >
                Security First
              </h3>
              <p className="text-sm text-[#262222]/80 leading-relaxed font-medium">
                Manual and automated testing, with private deployment options.
              </p>
            </div>

          </div>

          {/* Column 3: Effortless AI (effortless.riv) */}
          <div className="rs-depth-surface group rounded-[26px] bg-[#faf4ec] border border-[#262222]/10 p-5 sm:p-6 flex flex-col justify-between shadow-sm hover:shadow-2xl hover:border-[#ffb200] transition-all duration-300">
            <div>
              <div className="w-full h-44 sm:h-48 rounded-2xl overflow-hidden mb-4 bg-[#f2e4d8]/40 border border-[#262222]/5 flex items-center justify-center p-2 relative">
                <RiveAnimation
                  src="/stay22/effortless.riv"
                  stateMachines="State Machine 1"
                  fit={Fit.Contain}
                  alignment={Alignment.Center}
                  autoplay={true}
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              <h3
                className="font-heading text-2xl sm:text-3xl font-normal text-[#262222] tracking-tight mb-2"
                style={{ fontFamily: "'Exposure', Georgia, serif" }}
              >
                Effortless AI
              </h3>
              <p className="text-sm text-[#262222]/80 leading-relaxed font-medium">
                Private LLM workflows for repetitive tasks.
              </p>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
