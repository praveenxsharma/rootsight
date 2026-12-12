"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { notes } from "@/data/research";

export function ResearchPage({guide}: {guide: React.ReactNode}) {
  const [index, setIndex] = useState(0);
  const reader = useRef<HTMLElement>(null);
  const note = notes[index];
  const adjacent = (step: number) => notes[(index + step + notes.length) % notes.length];

  useEffect(() => {
    const sync = () => setIndex(Math.max(0, notes.findIndex(item => "#"+item.slug === location.hash)));
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  function returnToReader() {
    reader.current?.focus({ preventScroll:true });
    reader.current?.scrollIntoView({block:"start",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"});
  }

  return <section className="edition journal">
    <header className="edition-mast edition-enter">
      <h1>Research <em>notes.</em></h1>
      <nav aria-label="Browse notes">
        <span className="edition-label">0{index+1} / 0{notes.length}</span>
        <a href={"#"+adjacent(-1).slug} aria-label="Previous note"><ArrowLeft size={18}/></a>
        <a href={"#"+adjacent(1).slug} aria-label="Next note"><ArrowRight size={18}/></a>
      </nav>
    </header>
    <article ref={reader} tabIndex={-1} className="journal-spread" aria-live="polite" aria-atomic="true">
      <div className="journal-photo"><img className="edition-scene" key={note.image}
        src={"/images/"+note.image} alt="" fetchPriority="high"/></div>
      <div key={note.slug} className="edition-enter">
        <span className="edition-label">{note.type}</span>
        <h2>{note.title}</h2>
        {note.paragraphs.map(text => <p key={text}>{text}</p>)}
        <a className="rs-inline" href={"/live-lab?mode="+note.mode}>{note.action} <ArrowUpRight size={15}/></a>
      </div>
    </article>
    <nav className="journal-index" aria-label="Research index">
      <h2>All notes</h2>
      {notes.map((item,i) => <a href={"#"+item.slug} key={item.slug} onClick={returnToReader}
        aria-current={i===index ? "true" : undefined}>
        <span>0{i+1} &nbsp; {item.type}</span>{item.title}<ArrowUpRight size={19} aria-hidden="true"/>
      </a>)}
      {guide}
    </nav>
  </section>;
}
