import { ArrowUpRight, Plus } from "lucide-react";
import { team } from "@/data/founders";
import { notes } from "@/data/research";

const author = team.find(person => person.id === "vishwash-tank");
const guide = author?.highlights?.find(item => item.title === "API security guide");

export function GuideLink() {
  return author && guide && <a href={guide.source}><span>Guide by {author.name}</span>A beginner’s guide to APIs and security testing with Postman<ArrowUpRight aria-hidden="true" size={20}/></a>;
}

export function ResearchNotes() {
  return <div className="rs-reading">
    {notes.slice(0,2).map(note => <details key={note.slug}>
      <summary><span>{note.type}</span>{note.title}<Plus aria-hidden="true" size={20}/></summary>
      {note.paragraphs.map(text => <p key={text}>{text}</p>)}
      <a className="rs-inline" href={"/live-lab?mode="+note.mode}>{note.action} <ArrowUpRight size={15}/></a>
    </details>)}
    <GuideLink/>
  </div>;
}
