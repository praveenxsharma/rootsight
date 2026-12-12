import { readFile } from "node:fs/promises";
import path from "node:path";
import type { Product } from "./marketing";

// Read the small, authored Mermaid subset used by the product maps. The %% lines
// below each node also keep the explanation in the standalone download.
export async function readWorkflow(product: Product) {
  const file = product.slug + ".mmd";
  const source = (await readFile(path.join(process.cwd(), "public/workflows", file), "utf8")).replaceAll("\r", "");
  const nodes = Array.from(source.matchAll(/^ +([a-z]+)\["(.+)"\]\n +%% (.+)\n +%% Output: (.+)$/gm),
    ([, id, title, description, output]) => ({ id, title, description, output }));
  const edges = Array.from(source.matchAll(/^ +([a-z]+) --> ([a-z]+)$/gm), ([, from, to]) => ({ from, to }));
  const ids = new Set(nodes.map(node => node.id));
  if (nodes.length !== ids.size || !["scope","first","second","review","report"].every(id => ids.has(id)) ||
      nodes.some(node => !edges.some(e => e.from === node.id || e.to === node.id)) ||
      edges.some(edge => !ids.has(edge.from) || !ids.has(edge.to))) {
    throw new Error("Invalid product diagram in " + file);
  }
  return { nodes, edges, mode: product.mode, name: product.name };
}

export type WorkflowMap = Awaited<ReturnType<typeof readWorkflow>>;
