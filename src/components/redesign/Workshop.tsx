"use client";
import { useMemo, useState } from "react";
import { ArrowRight, ArrowUpRight, Search, X } from "lucide-react";
import { products } from "@/data/marketing";
export function Workshop() {
  const [query, setQuery] = useState("");
  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) =>
      [p.name, p.intro, p.field, p.title].some((t) =>
        t.toLowerCase().includes(q),
      ),
    );
  }, [query]);
  return (
    <section id="products" className="dr-band fj-catalog">
      <div className="dr-section-head">
        <div>
          <p className="dr-tag">02 / Service index</p>
          <h2>The toolkit.</h2>
        </div>
        <a href="/walkthroughs">
          Interactive walkthroughs <ArrowUpRight size={17} />
        </a>
      </div>
      <div className="fj-filter">
        <label htmlFor="fj-find">
          <Search size={17} /> Find a workflow
        </label>
        <input
          type="search"
          id="fj-find"
          placeholder="Try “private”, “malware” or “security”"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        {query && (
          <button
            type="button"
            aria-label="Clear workflow search"
            onClick={() => setQuery("")}
          >
            <X size={17} />
          </button>
        )}
      </div>
      <p className="fj-count" role="status">
        {matches.length} of {products.length} workflows
      </p>
      <ol className="fj-index">
        {matches.map((p) => (
          <li key={p.slug}>
            <span className="dr-tag">Nº 0{products.indexOf(p) + 1}</span>
            <div>
              <p className="dr-tag">{p.field}</p>
              <h3>
                <a href={"/products/" + p.slug}>{p.name}</a>
              </h3>
              <p>{p.intro}</p>
            </div>
            <a
              className="fj-arrow"
              aria-label={"Read about " + p.name}
              href={"/products/" + p.slug}
            >
              <ArrowRight size={21} />
            </a>
          </li>
        ))}
      </ol>
      {!matches.length && (
        <p className="fj-empty">
          No matching workflow.{" "}
          <button onClick={() => setQuery("")}>Show all five</button>
        </p>
      )}
    </section>
  );
}
