"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { RootsightLogo } from "@/components/RootsightLogo";
import { demoHref, groups, teamLinks } from "@/data/marketing";

export function Masthead() {
  const [panel, setPanel] = useState<number | null>(null);
  const [mobile, setMobile] = useState(false);
  const header = useRef<HTMLElement>(null);
  const triggers = useRef<(HTMLButtonElement | null)[]>([]);
  const toggle = useRef<HTMLButtonElement>(null);
  const close = () => {
    setPanel(null);
    setMobile(false);
  };
  useEffect(() => {
    const outside = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) close();
    };
    const breakpoint = matchMedia("(max-width:860px)");
    breakpoint.addEventListener("change", close);
    document.addEventListener("pointerdown", outside);
    return () => {
      breakpoint.removeEventListener("change", close);
      document.removeEventListener("pointerdown", outside);
    };
  }, []);
  const links = panel === null ? [] : groups[panel].links;
  return (
    <>
      <a className="dr-skip" href="#main">
        Skip to content
      </a>
      <header
        className="dr-top"
        ref={header}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            (mobile
              ? toggle.current
              : panel !== null
                ? triggers.current[panel]
                : null
            )?.focus();
            close();
          }
        }}
        onBlur={(e) => {
          if (
            e.relatedTarget &&
            !e.currentTarget.contains(e.relatedTarget as Node)
          )
            close();
        }}
      >
        <div className="dr-bar">
          <a className="dr-brand" href="/" aria-label="Rootsight home">
            <RootsightLogo size={32} color="currentColor" accentEye={false} />
            ROOTSIGHT
          </a>
          <nav className="dr-desk" aria-label="Main menu">
            {groups.map((g, i) => (
              <button
                key={g.name}
                ref={(el) => {
                  triggers.current[i] = el;
                }}
                aria-expanded={panel === i}
                aria-controls={panel === i ? "dr-panel" : undefined}
                onClick={(e) => {
                  setPanel(panel === i ? null : i);
                  if (e.detail === 0 && panel !== i)
                    requestAnimationFrame(() =>
                      header.current
                        ?.querySelector<HTMLAnchorElement>("#dr-panel a")
                        ?.focus(),
                    );
                }}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    setPanel(i);
                    requestAnimationFrame(() =>
                      header.current
                        ?.querySelector<HTMLAnchorElement>("#dr-panel a")
                        ?.focus(),
                    );
                  }
                }}
              >
                {g.name}
                <ChevronDown size={13} />
              </button>
            ))}
          </nav>
          <a className="dr-talk" href={demoHref} aria-label="Book a demo">
            <span className="dr-talk-long">Book a demo</span>
            <span className="dr-talk-short" aria-hidden="true">Demo</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <button
            className="dr-toggle"
            ref={toggle}
            aria-label={mobile ? "Close navigation" : "Open navigation"}
            aria-expanded={mobile}
            aria-controls={mobile ? "dr-mobile" : undefined}
            onClick={() => {
              setMobile(!mobile);
              setPanel(null);
            }}
          >
            {mobile ? <X /> : <Menu />}
          </button>
        </div>
        {panel !== null && !mobile && (
          <div className="dr-panel" id="dr-panel">
            <div>
              <small className="dr-tag">Directory / 0{panel + 1}</small>
              <h2>{groups[panel].name}</h2>
            </div>
            <div className="dr-menu-links">
              {links.map((l) => (
                <a key={l.href} href={l.href}>
                  <span>
                    <b>{l.title}</b>
                    <small>{l.detail}</small>
                  </span>
                  <ArrowUpRight size={17} />
                </a>
              ))}
              {groups[panel].name === "Solutions" &&
                teamLinks.map((l) => (
                  <a key={l.href} href={l.href}>
                    {l.title}
                    <ArrowUpRight size={15} />
                  </a>
                ))}
            </div>
          </div>
        )}
        {mobile && (
          <nav id="dr-mobile" className="dr-mobile" aria-label="Mobile menu">
            {groups.map((g, i) => (
              <div key={g.name}>
                <button
                  aria-expanded={panel === i}
                  aria-controls={panel === i ? "dr-mob-links" : undefined}
                  onClick={() => setPanel(panel === i ? null : i)}
                >
                  {g.name}
                  <ChevronDown size={17} />
                </button>
                {panel === i && (
                  <div id="dr-mob-links">
                    {(g.name === "Solutions"
                      ? [...g.links, ...teamLinks]
                      : g.links
                    ).map((l) => (
                      <a href={l.href} key={l.href}>
                        {l.title}
                        <ArrowUpRight size={14} />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <a href="/live-lab">
              Live lab <ArrowUpRight size={15} />
            </a>
            <a href="/contact">
              Contact us <ArrowUpRight size={15} />
            </a>
          </nav>
        )}
      </header>
    </>
  );
}
