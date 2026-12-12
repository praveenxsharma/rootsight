"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";

const CASE_STUDIES = [
  {
    id: 1,
    author: "Malware analysis",
    job: "Third-party app review",
    quote: "We found a third-party SDK sending user telemetry to an undocumented endpoint before release.",
    bgColor: "#2a2626",
    textColor: "#f2e4d8",
    metricBadge: "Static + Dynamic Data-Flow",
  },
  {
    id: 2,
    author: "OSINT investigation",
    job: "Public records and linked accounts",
    quote: "The pipeline linked public accounts and domains into one investigation report.",
    bgColor: "#ffb200",
    textColor: "#2a2626",
    metricBadge: "Automated Target Profiling",
  },
  {
    id: 3,
    author: "LLM automation",
    job: "Private workflow deployment",
    quote: "A private LLM workflow streamlined document review, alert triage, and reporting.",
    bgColor: "#786ddc",
    textColor: "#f2e4d8",
    metricBadge: "Tailored LLM Workflows",
  },
  {
    id: 4,
    author: "Penetration testing",
    job: "Pre-launch security review",
    quote: "Manual testing uncovered linked security flaws. The team received fixes and a retest.",
    bgColor: "#de69a5",
    textColor: "#f2e4d8",
    metricBadge: "Full-Stack VAPT Assurance",
  },
];

const STATS = [
  {
    value: "Static + Dyn",
    label: "Dual-layer malware inspection",
    sub: "Inspect app code and trace outbound traffic.",
  },
  {
    value: "10x",
    label: "Faster OSINT profiling",
    sub: "Bring public evidence into one report.",
  },
  {
    value: "Custom",
    label: "LLM workflow automation",
    sub: "Automate repetitive work with private LLMs.",
  },
  {
    value: "360°",
    label: "Manual + automated VAPT",
    sub: "Testing and retesting across your stack.",
  },
];

export function Stay22CaseStudies() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const [direction, setDirection] = useState(1);

  const prevSlide = () => {
    setDirection(-1);
    setCurrentSlide((curr) => (curr === 0 ? CASE_STUDIES.length - 1 : curr - 1));
  };

  const nextSlide = () => {
    setDirection(1);
    setCurrentSlide((curr) => (curr === CASE_STUDIES.length - 1 ? 0 : curr + 1));
  };

  return (
    <section id="case-studies" className="pt-24 pb-14 md:pt-24 md:pb-16 bg-[#FAF4EC] border-b border-[#262222]/10 relative z-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section Header with Carousel Navigation Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#262222]/60">
              Case studies
            </span>
            <h2
              className="rs-scroll-heading font-heading text-3xl sm:text-5xl font-normal leading-[0.95] tracking-tight text-[#262222]"
              style={{ fontFamily: "'Exposure', Georgia, serif" }}
            >
              Proven in the field
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous Case Study"
              className="w-10 h-10 rounded-full border border-[#262222]/20 flex items-center justify-center hover:bg-[#ffb200] hover:text-[#262222] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next Case Study"
              className="w-10 h-10 rounded-full border border-[#262222]/20 flex items-center justify-center hover:bg-[#ffb200] hover:text-[#262222] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Compact Case Studies Carousel Container */}
        <div data-direction={direction} className="rs-case-viewport relative overflow-hidden rounded-[26px] shadow-xl min-h-[300px] sm:min-h-[320px] mb-10">
          {CASE_STUDIES.map((item, index) => {
            const isActive = index === currentSlide;
            return (
              <div
                key={item.id}
                inert={!isActive}
                data-active={isActive}
                className={`rs-case-leaf absolute inset-0 transition-opacity duration-700 p-6 sm:p-10 lg:p-12 flex flex-col justify-between ${
                  isActive ? "opacity-100 z-10 pointer-events-auto" : "opacity-0 z-0 pointer-events-none"
                }`}
                style={{ backgroundColor: item.bgColor, color: item.textColor }}
              >
                {/* Subtle architectural dot texture */}
                <div
                  className="absolute inset-0 opacity-[0.07] pointer-events-none"
                  style={{
                    backgroundImage: "radial-gradient(currentColor 1px, transparent 1px)",
                    backgroundSize: "24px 24px",
                  }}
                />
                <div className="rs-case-contours" aria-hidden="true" />

                <div className="relative z-10 flex justify-between items-center">
                  <span className="inline-block px-3.5 py-1 rounded-full bg-white/10 text-[11px] font-bold uppercase tracking-wider backdrop-blur-md">
                    {item.metricBadge}
                  </span>
                  <span className="text-xs font-mono opacity-60">
                    0{item.id} / 0{CASE_STUDIES.length}
                  </span>
                </div>

                <div className="relative z-10 max-w-4xl my-auto py-4">
                  <p
                    className="font-heading text-xl sm:text-3xl md:text-4xl font-normal leading-[1.18] tracking-tight"
                    style={{ fontFamily: "'Exposure', Georgia, serif" }}
                  >
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="relative z-10 pt-4 border-t border-current/15 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h4 className="text-base sm:text-lg font-bold">{item.author}</h4>
                    <p className="text-xs sm:text-sm opacity-80">{item.job}</p>
                  </div>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold hover:underline"
                  >
                    <span>Book a walkthrough</span>
                    <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Compact 4-Column Metric Grid */}
        <div className="pt-8 border-t border-[#262222]/10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {STATS.map((stat, i) => (
              <div key={i} className="space-y-1.5">
                <div
                  className="font-heading text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-[#262222]"
                  style={{ fontFamily: "'Exposure', Georgia, serif" }}
                >
                  {stat.value}
                </div>
                <div className="text-sm sm:text-base font-bold text-[#262222]">
                  {stat.label}
                </div>
                <p className="text-xs text-[#262222]/70 leading-relaxed font-medium">
                  {stat.sub}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
