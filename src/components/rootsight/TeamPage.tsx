"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Plus, X } from "lucide-react";
import { team, type Member } from "@/data/founders";

function Portrait({person}: {person: Member}) {
  return person.photo ? <img src={person.photo} width="400" height="400" alt=""/> : <span className="people-monogram" aria-hidden="true">{person.initials}</span>;
}

export function TeamPage() {
  const modal = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const person = team[index];

  useEffect(() => {
    const member = team.findIndex(item => location.hash === "#" + item.id);
    if (member < 0) return;
    setIndex(member);
    modal.current?.showModal();
  }, []);

  function change(direction: number) {
    setIndex(current => (current + direction + team.length) % team.length);
    modal.current?.scrollTo(0, 0);
  }

  return <section className="edition people">
    <header className="edition-mast edition-enter">
      <h1>Our <em>team.</em></h1>
      <p>Based in Jaipur.</p>
    </header>
    <div className="people-strip">
      {team.map((member, i) => <article id={member.id} key={member.id}>
        <button type="button" aria-haspopup="dialog" onClick={() => {
          setIndex(i);
          modal.current?.showModal();
          modal.current?.scrollTo(0, 0);
        }}>
          <span className="people-frame">
            <Portrait person={member}/>
            <span className="people-more"><Plus size={18} aria-hidden="true"/></span>
          </span>
          <span className="people-caption"><strong>{member.name}</strong><span>{member.role}</span></span>
        </button>
      </article>)}
    </div>
    <div className="people-line">
      <a href="/company/about">Why Rootsight <ArrowRight size={16}/></a>
      <a href="/contact">Contact the team <ArrowUpRight size={16}/></a>
    </div>
    <dialog ref={modal} className="people-modal" aria-labelledby="person-name"
      onClick={e => {if (e.target === modal.current) modal.current.close();}}
      onKeyDown={e => {
        if (e.altKey || e.ctrlKey || e.metaKey) return;
        if (e.key==="ArrowRight") change(1);
        if (e.key==="ArrowLeft") change(-1);
      }}>
      <div>
        <header>
          <button type="button" aria-label="Close profile" onClick={() => modal.current?.close()}><X size={17}/></button>
          <span className="edition-label">{index+1} / {team.length}</span>
          <button type="button" aria-label="Previous profile" onClick={() => change(-1)}><ArrowLeft size={17}/></button>
          <button type="button" aria-label="Next profile" onClick={() => change(1)}><ArrowRight size={17}/></button>
        </header>
        <div className="person" key={person.id} aria-live="polite">
          <div><Portrait person={person}/></div>
          <div>
            <h2 id="person-name">{person.name}</h2>
            <strong>{person.role}</strong>
            <p>{person.description}</p>
            <a href={person.linkedin} className="rs-inline">LinkedIn <ArrowUpRight size={15}/></a>
            {person.highlights?.map(item => <section key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <a href={item.source} className="rs-inline">{item.sourceLabel} <ArrowUpRight size={15}/></a>
            </section>)}
          </div>
        </div>
      </div>
    </dialog>
  </section>;
}
