import { ArrowUpRight, Plus } from "lucide-react";
import { team } from "@/data/founders";

const author = team.find(person => person.id === "vishwash-tank");
const guide = author?.highlights?.find(item => item.title === "API security guide");

export function ResearchNotes() {
  return (
    <div className="rs-reading">
      <details>
        <summary><span>Investigation note</span>What a shared bank account can tell us<Plus aria-hidden="true" size={20}/></summary>
        <p>In the fictional GANDIV case, the first complaint names a recipient account. A second complaint names the same account 14 minutes later. That match gives an investigator a reason to read both files together.</p>
        <p>The next transfer raises a different question. The account sent ₹21,000 after receiving ₹30,000. If it already held money, the outgoing transfer could include funds from before either complaint. The three entries alone cannot show how much of each payment moved on.</p>
        <p>That distinction changes the report. Record the link between the complaints, show the arithmetic, and leave ownership and the source of the outgoing funds as open questions.</p>
        <a className="rs-inline" href="/live-lab?mode=gandiv">Inspect the sample records <ArrowUpRight size={15}/></a>
      </details>
      <details>
        <summary><span>Lab note</span>When an app permission becomes evidence<Plus aria-hidden="true" size={20}/></summary>
        <p>The sample loan app asks to read text messages. That tells the reviewer what the app requests. It leaves two questions open. Did it read any messages? Did those messages leave the device?</p>
        <p>In this fictional test, the sandbox records a transfer of text messages and contacts to an external server. The transfer changes the release decision because the report can now describe what the app sent and where it went.</p>
        <p>A retest needs to revisit the same behaviour. A changed permission list alone would leave the original finding unresolved.</p>
        <a className="rs-inline" href="/live-lab?mode=malware">Open the sample app <ArrowUpRight size={15}/></a>
      </details>
      {author && guide && <a href={guide.source}><span>Guide by {author.name}</span>A beginner’s guide to APIs and security testing with Postman<ArrowUpRight aria-hidden="true" size={20}/></a>}
    </div>
  );
}
