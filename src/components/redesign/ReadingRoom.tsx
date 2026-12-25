import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { notes } from "@/data/research";
import { team } from "@/data/founders";
import { FaqList } from "@/components/rootsight/FaqList";
import { GuideLink } from "@/components/rootsight/ResearchNotes";
export function ReadingRoom() {
  return (
    <section className="dr-library dr-band" id="research">
      <div className="dr-section-head">
        <div>
          <p className="dr-tag">01 / Dispatches</p>
          <h2>From the field.</h2>
        </div>
        <a href="/research">
          All notes <ArrowUpRight size={17} />
        </a>
      </div>
      <div className="dr-notes">
        {notes.slice(0, 3).map((note, i) => (
          <a key={note.slug} href={"/research#" + note.slug}>
            <span className="dr-tag">
              Note 0{i + 1} / {note.type}
            </span>
            <Image
              src={"/images/" + note.image}
              width={560}
              height={270}
              sizes="(max-width: 650px) 90vw, 29vw"
              loading="lazy"
              alt=""
            />
            <h3>{note.title}</h3>
            <p>{note.paragraphs[0]}</p>
            <span className="dr-read">
              Read note <ArrowUpRight size={16} />
            </span>
          </a>
        ))}
      </div>
      <div className="dr-guide">
        <GuideLink />
      </div>
    </section>
  );
}
export function Practice() {
  return (
    <section className="dr-method dr-band" id="why-rootsight">
      <div>
        <p className="dr-tag">03 / Practice</p>
        <h2>
          Work where the <em>evidence lives.</em>
        </h2>
        <a href="/company/about">
          Our approach <ArrowUpRight size={17} />
        </a>
      </div>
      <div className="dr-rules">
        {[
          [
            "01",
            "Keep evidence on-site.",
            "On-site, air-gapped and private cloud deployments keep sensitive records in your environment.",
          ],
          [
            "02",
            "Keep the reference.",
            "Compare a finding with its source before deciding what it means.",
          ],
          [
            "03",
            "Keep a reviewer in the loop.",
            "Explore fictional cases in the live lab, without supplying case files.",
          ],
        ].map(([n, t, d]) => (
          <article key={n}>
            <span className="dr-tag">{n}</span>
            <div>
              <h3>{t}</h3>
              <p>{d}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
export function PeopleQuestions() {
  return (
    <>
      <section className="dr-team dr-band" id="team">
        <div className="dr-section-head">
          <div>
            <p className="dr-tag">04 / People</p>
            <h2>Meet the team.</h2>
          </div>
          <a href="/company/team">
            Full profiles <ArrowUpRight size={17} />
          </a>
        </div>
        <div className="dr-people">
          {team.map((p) => (
            <a
              key={p.id}
              href={p.linkedin}
              aria-label={p.name + " on LinkedIn"}
            >
              {p.photo ? (
                <Image
                  width={96}
                  height={96}
                  sizes="90px"
                  loading="lazy"
                  alt=""
                  src={p.photo}
                />
              ) : (
                <span>{p.initials}</span>
              )}
              <h3>{p.name}</h3>
              <p>{p.role}</p>
            </a>
          ))}
        </div>
      </section>
      <section className="dr-question dr-band" id="faq">
        <div>
          <p className="dr-tag">05 / Support</p>
          <h2>Good questions.</h2>
        </div>
        <FaqList />
      </section>
    </>
  );
}
