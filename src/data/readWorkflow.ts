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
  // Stages are authored in reading order. A return edge indicates a review cycle.
  const order = nodes.map(node => node.id);
  const edges = Array.from(source.matchAll(/^ +([a-z]+) --> ([a-z]+)$/gm),
    ([, from, to]) => ({ from, to, loop: order.indexOf(to) < order.indexOf(from) }));
  const ids = new Set(nodes.map(node => node.id));
  if (nodes.length !== ids.size || !["scope","first","second","review","report"].every(id => ids.has(id)) ||
      nodes.some(node => !edges.some(e => e.from === node.id || e.to === node.id)) ||
      edges.some(edge => !ids.has(edge.from) || !ids.has(edge.to))) {
    throw new Error("Invalid product diagram in " + file);
  }
  const columns = new Map<string, number>();
  for (const node of nodes) {
    const inputs = edges.filter(edge => edge.to === node.id && !edge.loop);
    columns.set(node.id, 1 + Math.max(0, ...inputs.map(edge => columns.get(edge.from)!)));
  }
  const stages = nodes.map(node => {
    const column = columns.get(node.id)!;
    const peers = nodes.filter(n => columns.get(n.id) === column);
    if (peers.length > 2) throw new Error("Too many parallel stages in " + file);
    const lane = peers.length === 1 ? "1 / 3" : String(peers.indexOf(node) + 1);
    return { ...node, column, lane };
  });
  return { nodes: stages, edges, mode: product.mode, name: product.name, file, width: Math.max(...columns.values()) };
}

export type WorkflowMap = Awaited<ReturnType<typeof readWorkflow>>;
