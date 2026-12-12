"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Scan } from "lucide-react";
import { TeamSculpture } from "./TeamSculpture";
import "./team.css";

import { team, type Member } from "@/data/founders";

function MemberCard({ member }: { member: Member }) {
  const [signed, setSigned] = useState(false);
  return (
    <article id={member.id} className="rs-team-card" style={{ "--metal": member.color } as CSSProperties}>
      <button type="button" className="rs-team-optic" aria-label={`Reveal ${member.name}’s initials`}
        aria-pressed={signed} onClick={() => setSigned(value => !value)}>
        <span className="rs-team-monogram" aria-hidden="true">{member.initials}</span>
        <TeamSculpture shape={member.shape} initials={member.initials} color={member.color} selected={signed} />
        <span className="rs-team-cross" aria-hidden="true"><Scan size={15} /></span>
      </button>
      <div className="rs-team-bio">
        <h3>{member.name}</h3>
        <p className="rs-team-role">{member.role}</p>
        <p className="rs-team-focus">{member.description}</p>
        <a href={member.linkedin} target="_blank" rel="noopener noreferrer"
          aria-label={`${member.name} on LinkedIn`}>LinkedIn <ArrowUpRight aria-hidden="true" size={15} /></a>
      </div>
    </article>
  );
}

export function RootsightFounders() {
  const rail = useRef<HTMLDivElement>(null);
  const [ends,setEnds] = useState({ start: true, end: true });
  useEffect(() => {
    const el = rail.current!;
    const sync = () => {
      const start = el.scrollLeft < 2, end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 2;
      setEnds(old => old.start === start && old.end === end ? old : { start,end });
    };
    const observer = new ResizeObserver(sync);
    observer.observe(el);
    el.addEventListener("scroll",sync,{passive:true});
    sync();
    return () => { observer.disconnect(); el.removeEventListener("scroll",sync); };
  }, []);
  function step(direction: number) {
    const el = rail.current!;
    const cards = Array.from(el.children) as HTMLElement[];
    const stride = cards[1].offsetLeft-cards[0].offsetLeft;
    el.scrollBy({ left: stride*direction, behavior:matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant":"smooth" });
  }
  return (
    <section id="team" className="rs-team" aria-labelledby="rs-team-title">
      <div className="rs-team-inner">
        <header className="rs-team-heading">
          <div>
            <h2 id="rs-team-title">The <em>minds</em> behind Rootsight</h2>
            <p>Select a sculpture to reveal its initials.</p>
          </div>
          <a href="#contact">Talk to the team <ArrowUpRight aria-hidden="true" size={16}/></a>
        </header>
        <div className="rs-team-rail" id="rs-team-members" ref={rail}>
          {team.map(member => <MemberCard key={member.id} member={member} />)}
        </div>
        {!(ends.start && ends.end) && (
          <nav className="rs-team-controls" aria-label="Team cards">
            <button type="button" disabled={ends.start} aria-controls="rs-team-members" aria-label="Previous team member" onClick={()=>step(-1)}><ArrowLeft /></button>
            <button type="button" disabled={ends.end} aria-controls="rs-team-members" aria-label="Next team member" onClick={()=>step(1)}><ArrowRight /></button>
          </nav>
        )}
      </div>
    </section>
  );
}
