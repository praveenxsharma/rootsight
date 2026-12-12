"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { RootsightLogo } from "@/components/RootsightLogo";
import { groups, demoHref, teamLinks } from "@/data/marketing";
import { MenuPreview, SolutionPreview } from "./MenuPreview";

export function SiteNav({ darkHeader }: { darkHeader: boolean }) {
  const [active, setActive] = useState<number | null>(null);
  const [mobile, setMobile] = useState(false);
  const [overOpening, setOverOpening] = useState(false);
  const [floating, setFloating] = useState(false);
  const header = useRef<HTMLElement>(null);
  const triggers = useRef<(HTMLButtonElement | null)[]>([]);
  const mobileToggle = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const focusMenu = useRef(false);
  const open = mobile || active !== null;

  function close() {
    setActive(null);
    setMobile(false);
  }

  useEffect(() => {
    const opening = document.querySelector(".rs-opening");
    const observer = opening && new IntersectionObserver(([entry]) => {
      setOverOpening(entry.isIntersecting);
    }, { rootMargin: "-64px 0px 0px" });
    if (opening) observer?.observe(opening);
    const narrow = matchMedia("(max-width: 960px)");

    function syncScroll() {
      setFloating(window.scrollY > 72);
    }

    function handleOutside(event: PointerEvent) {
      if (!header.current?.contains(event.target as Node)) close();
    }

    function onRestore(event: PageTransitionEvent) {
      if (event.persisted) close();
      syncScroll();
    }
    syncScroll();
    window.addEventListener("pageshow", onRestore);
    window.addEventListener("scroll", syncScroll, { passive: true });
    window.addEventListener("resize", syncScroll);
    narrow.addEventListener("change", close);
    document.addEventListener("pointerdown", handleOutside);
    return () => {
      observer?.disconnect();
      window.removeEventListener("pageshow", onRestore);
      window.removeEventListener("scroll", syncScroll);
      window.removeEventListener("resize", syncScroll);
      narrow.removeEventListener("change", close);
      document.removeEventListener("pointerdown", handleOutside);
    };
  }, []);

  useEffect(() => {
    if (!open) return;

    function handleEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      const trigger = mobile ? mobileToggle.current : triggers.current[active ?? 0];
      close();
      trigger?.focus();
    }

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [active, mobile, open]);

  useEffect(() => {
    if (active === null || !focusMenu.current) return;
    focusMenu.current = false;
    menu.current?.querySelector("a")?.focus();
  }, [active]);

  const menuGroup = active === null ? undefined : groups[active];

  return (
    <>
      <a className="rs-skip" href="#main">Skip to content</a>
      <header ref={header} className="rs-top" data-floating={floating} data-light={(!darkHeader || (floating && !overOpening)) && !open}
        data-open={open}
        onMouseLeave={() => {
          if (!mobile && !menu.current?.contains(document.activeElement)) setActive(null);
        }}
        onBlur={event => {
          if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget as Node)) close();
        }}>
        <div className="rs-track" aria-hidden="true"><i/><b/></div>
        <div className="rs-topline">
          <a href="/" className="rs-brand" aria-label="Rootsight home">
            <RootsightLogo size={31} color="currentColor" accentEye={false} /> Rootsight
          </a>
          <nav className="rs-desktop-links" aria-label="Main navigation">
            {groups.map((group, index) => (
              <button key={group.name} ref={element => { triggers.current[index] = element; }}
                aria-expanded={active === index} aria-controls={active === index ? "rs-mega" : undefined}
                onPointerEnter={event => { if (event.pointerType === "mouse") setActive(index); }}
                onKeyDown={event => {
                  if (event.key !== "ArrowDown") return;
                  event.preventDefault();
                  if (active === index) menu.current?.querySelector("a")?.focus();
                  else { focusMenu.current = true; setActive(index); }
                }}
                onClick={event => {
                  if (event.detail === 0 || !matchMedia("(hover: hover)").matches) {
                    focusMenu.current = event.detail === 0 && active !== index;
                    setActive(active === index ? null : index);
                  } else setActive(index);
                }}>
                {group.name}<ChevronDown size={14} aria-hidden="true" />
              </button>
            ))}
          </nav>
          <div className="rs-top-actions">
            <a className="rs-text-link" href="/live-lab">Live lab</a>
            <a className="rs-text-link rs-contact-link" href="/contact">Contact us</a>
            <a className="rs-pill" href={demoHref}>Book a demo</a>
            <button className="rs-menu-toggle" aria-label={mobile ? "Close navigation" : "Open navigation"}
              aria-expanded={mobile} aria-controls={mobile ? "rs-mobile-menu" : undefined}
              ref={mobileToggle} onClick={() => { setMobile(!mobile); setActive(null); }}>
              {mobile ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </button>
          </div>
        </div>
        {mobile && (
          <nav id="rs-mobile-menu" className="rs-mobile-links" aria-label="Mobile navigation">
            {groups.map((group, index) => (
              <div key={group.name}>
                <button aria-expanded={active === index} onClick={() => setActive(active === index ? null : index)}>
                  {group.name}<ChevronDown size={18} aria-hidden="true" />
                </button>
                {active === index && <div className="rs-mobile-sub">
                  {(group.name === "Solutions" ? [...group.links, ...teamLinks] : group.links).map(link => (
                    <a key={link.href} href={link.href}>{link.title}<ArrowUpRight size={15} aria-hidden="true" /></a>
                  ))}
                </div>}
              </div>
            ))}
            <a href="/contact">Contact us<ArrowUpRight size={18} aria-hidden="true" /></a>
          </nav>
        )}
        {menuGroup && !mobile && (
          <div key={menuGroup.name} ref={menu} className="rs-mega" id="rs-mega" data-product={menuGroup.name === "Product"} data-solutions={menuGroup.name === "Solutions"}>
            <div className="rs-mega-grid" style={{ gridTemplateColumns: `repeat(${menuGroup.links.length}, minmax(0, 1fr))` }}>
              {menuGroup.links.map(link => (
                <a key={link.href} href={link.href} className="rs-mega-item">
                  {link.illustration ? <SolutionPreview mode={link.illustration}/> : <span className="rs-mega-caption">{link.caption}</span>}
                  {link.preview && <MenuPreview mode={link.preview} />}
                  <strong>{link.title}<span className="rs-mega-arrow"><ArrowUpRight size={16} aria-hidden="true" /></span></strong>
                  <p>{link.detail}</p>
                </a>
              ))}
            </div>
            {menuGroup.name === "Solutions" ? <div className="rs-menu-foot">
              By team
              {teamLinks.map(link => <a key={link.href} href={link.href}>{link.title} <ArrowRight size={14} aria-hidden="true"/></a>)}
            </div> : <div className="rs-menu-foot">
              Startup India (DPIIT) Registered
              <a href="/company/about">Why Rootsight <ArrowRight size={14} aria-hidden="true" /></a>
            </div>}
          </div>
        )}
      </header>
    </>
  );
}
