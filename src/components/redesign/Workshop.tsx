"use client";
import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Activity,
  Fingerprint,
  FileText,
  ShieldCheck,
  GitBranch,
} from "lucide-react";
import { products } from "@/data/marketing";
const icons = [Activity, Fingerprint, FileText, ShieldCheck, GitBranch];
export function Workshop() {
  const [index, choose] = useState(0);
  const product = products[index];
  const Mark = icons[index];
  return (
    <section
      className="dr-work dr-band"
      id="products"
      aria-labelledby="cap-title"
    >
      <div className="dr-section-head">
        <div>
          <p className="dr-tag">01 / Capabilities</p>
          <h2 id="cap-title">Investigation toolkit.</h2>
        </div>
        <a href="/walkthroughs">
          Guided walkthroughs <ArrowUpRight size={17} />
        </a>
      </div>
      <div className="dr-drawer">
        <div
          role="group"
          aria-label="Choose a capability"
          className="dr-choices"
        >
          {products.map((p, i) => {
            const Icon = icons[i];
            return (
              <button
                type="button"
                key={p.slug}
                aria-pressed={i === index}
                aria-controls="dr-file"
                onClick={() => choose(i)}
              >
                <span className="dr-ordinal">0{i + 1}</span>
                <Icon size={20} />
                <b>{p.name}</b>
                <span aria-hidden="true" className="dr-next">
                  ↗
                </span>
              </button>
            );
          })}
        </div>
        <article
          id="dr-file"
          aria-live="polite"
          aria-atomic="true"
          className="dr-file"
        >
          <div>
            <span className="dr-tag">
              File 0{index + 1} / {product.field}
            </span>
            <Mark size={23} />
          </div>
          <h3>{product.title}</h3>
          <p>{product.intro}</p>
          <ul>
            {product.records.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
          <a href={"/products/" + product.slug}>
            Explore {product.name} <ArrowRight size={16} />
          </a>
        </article>
      </div>
    </section>
  );
}
