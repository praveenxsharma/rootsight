"use client";

import { useEffect, useRef, useState } from "react";
import { groups, teamLinks } from "@/data/marketing";

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState("");
  const container = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  function close() { setOpen(false); setSection(""); }
  useEffect(()=>{
    if(!open) return;
    function outside(e:Event) {
      if(!container.current?.contains(e.target as Node)) close();
    }
    function key(e:KeyboardEvent) {
      if(e.key==="Escape") {close();toggle.current?.focus();}
    }
    document.addEventListener("keydown",key);
    document.addEventListener("pointerdown",outside);
    document.addEventListener("focusin",outside);
    return ()=>{
      document.removeEventListener("keydown",key);
      document.removeEventListener("pointerdown",outside);
      document.removeEventListener("focusin",outside);
    };
  },[open]);
  return <>
    <a className="rs-skip" href="#main">Skip to content</a>
    <header ref={container} className="folio-nav" data-open={open}>
      <div>
        <button ref={toggle} aria-expanded={open} aria-controls="folio-menu" onClick={()=>open ? close() : setOpen(true)}>{open ? "Close" : "Menu"}</button>
        <a href="/live-lab" onClick={close}>Lab</a>
        <a className="folio-wordmark" href="/" onClick={close}>Rootsight</a>
        <a className="folio-contact" href="/contact" onClick={close}>Contact us</a>
      </div>
      <nav id="folio-menu" aria-label="Main navigation" hidden={!open}>
        {groups.map(g=><div key={g.name}>
          <button aria-expanded={section===g.name} onClick={()=>setSection(section===g.name?"":g.name)}>
            {g.name==="Product"?"Products":g.name} <span>{section===g.name?"−":"+"}</span>
          </button>
          {section===g.name && <div className="folio-links">
            {g.name==="Product" && <a href="/#products" onClick={close}>All products</a>}
            {(g.name==="Solutions"?[...g.links,...teamLinks]:g.links).map(link=>
              <a href={link.href} key={link.href} onClick={close}>{link.title}</a>)}
          </div>}
        </div>)}
        <a href="/company/team" onClick={close}>Our team</a>
        <a href="/contact" onClick={close}>Contact us</a>
      </nav>
    </header>
  </>;
}
