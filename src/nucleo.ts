// nucleo.ts — graph exploration over a network YOU describe.
// Demo nodes/edges are fictional and labelled; this code makes no claims
// about real language families, peoples or vocabulary.
export interface NodeIn { id: string; label: string; region?: string }
export interface EdgeIn { from: string; to: string; kind?: string; weight: number }
export interface NetworkIn { nodes: NodeIn[]; edges: EdgeIn[]; start?: string; goal?: string; fictional?: boolean }
export class ErroRede extends Error {}

export function demoNetwork(): NetworkIn {
  return {
    fictional: true, start: "a", goal: "f",
    nodes: [
      { id: "a", label: "Example Language A (fictional)", region: "north (fictional)" },
      { id: "b", label: "Example Language B (fictional)", region: "north (fictional)" },
      { id: "c", label: "Example Language C (fictional)", region: "central (fictional)" },
      { id: "d", label: "Example Language D (fictional)", region: "east (fictional)" },
      { id: "e", label: "Example Language E (fictional)", region: "south (fictional)" },
      { id: "f", label: "Example Language F (fictional)", region: "south (fictional)" },
      { id: "g", label: "Example Language G (fictional)", region: "island (fictional)" },
    ],
    edges: [
      { from: "a", to: "b", kind: "shared_theme (fictional)", weight: 4 },
      { from: "b", to: "c", kind: "geography (fictional)", weight: 3 },
      { from: "c", to: "d", kind: "contact (fictional)", weight: 5 },
      { from: "b", to: "e", kind: "shared_theme (fictional)", weight: 2 },
      { from: "e", to: "c", kind: "geography (fictional)", weight: 3 },
      { from: "c", to: "f", kind: "contact (fictional)", weight: 4 },
      { from: "e", to: "f", kind: "shared_theme (fictional)", weight: 5 },
    ],
  };
}

function validate(input: unknown): NetworkIn {
  if (!input || typeof input !== "object") throw new ErroRede("input must be a JSON object");
  const net = input as NetworkIn;
  if (!Array.isArray(net.nodes) || net.nodes.length === 0) throw new ErroRede("nodes must be a non-empty array");
  if (!Array.isArray(net.edges)) throw new ErroRede("edges must be an array");
  const ids = new Set<string>();
  for (const nd of net.nodes) {
    if (!nd.id || ids.has(nd.id)) throw new ErroRede("node ids must be present and unique");
    ids.add(nd.id);
  }
  for (const e of net.edges) {
    if (!ids.has(e.from) || !ids.has(e.to)) throw new ErroRede(`edge references unknown node: ${e.from}-${e.to}`);
    if (e.from === e.to) throw new ErroRede("self-loops are not allowed");
    if (!(e.weight >= 1 && e.weight <= 5)) throw new ErroRede("edge weight must be 1..5");
  }
  for (const k of ["start", "goal"] as const) {
    if (net[k] !== undefined && !ids.has(net[k])) throw new ErroRede(`${k} is not a node id`);
  }
  return net;
}

export function explore(input: unknown) {
  const net = validate(input);
  const adj = new Map<string, { to: string; weight: number; kind: string }[]>();
  for (const nd of net.nodes) adj.set(nd.id, []);
  for (const e of net.edges) {
    adj.get(e.from)!.push({ to: e.to, weight: e.weight, kind: e.kind ?? "" });
    adj.get(e.to)!.push({ to: e.from, weight: e.weight, kind: e.kind ?? "" });
  }
  // Connected components (BFS).
  const seen = new Set<string>();
  const components: string[][] = [];
  for (const nd of net.nodes) {
    if (seen.has(nd.id)) continue;
    const comp: string[] = [];
    const queue = [nd.id]; seen.add(nd.id);
    while (queue.length) {
      const cur = queue.shift()!; comp.push(cur);
      for (const nb of adj.get(cur)!) if (!seen.has(nb.to)) { seen.add(nb.to); queue.push(nb.to); }
    }
    components.push(comp.sort());
  }
  const degree = new Map(net.nodes.map((nd) => [nd.id, adj.get(nd.id)!.length]));
  const isolated = net.nodes.filter((nd) => degree.get(nd.id) === 0).map((nd) => nd.id);
  const hubs = [...degree.entries()].filter(([, d]) => d >= 3).map(([id]) => id).sort();
  const strongest = net.edges.length
    ? [...net.edges].sort((x, y) => y.weight - x.weight || `${x.from}${x.to}`.localeCompare(`${y.from}${y.to}`))[0]
    : null;
  // Shortest path start -> goal (BFS, unweighted).
  let path: string[] = [];
  if (net.start && net.goal) {
    const prev = new Map<string, string | null>([[net.start, null]]);
    const queue = [net.start];
    while (queue.length) {
      const cur = queue.shift()!;
      if (cur === net.goal) break;
      for (const nb of [...adj.get(cur)!].sort((x, y) => x.to.localeCompare(y.to))) {
        if (!prev.has(nb.to)) { prev.set(nb.to, cur); queue.push(nb.to); }
      }
    }
    if (prev.has(net.goal)) {
      let cur: string | null = net.goal;
      while (cur) { path.unshift(cur); cur = prev.get(cur) ?? null; }
    }
  }
  const warnings = ["fictional_data"];
  if (isolated.length) warnings.push("isolated_node");
  if (components.length > 1) warnings.push("multiple_components");
  if (net.start && net.goal && path.length === 0) warnings.push("no_path");
  const label = new Map(net.nodes.map((nd) => [nd.id, nd.label || nd.id]));
  const items = [...net.nodes]
    .sort((x, y) => (degree.get(y.id)! - degree.get(x.id)!) || x.id.localeCompare(y.id))
    .map((nd) => ({
      title: nd.label || nd.id,
      meta: `${nd.region ?? ""} · id ${nd.id}${isolated.includes(nd.id) ? " · isolated" : ""}${hubs.includes(nd.id) ? " · hub" : ""}`,
      badge: `${degree.get(nd.id)} links`,
      degree: degree.get(nd.id),
    }));
  return {
    agent: "ara1373", fictional: true,
    metrics: {
      nodes: net.nodes.length, edges: net.edges.length,
      components: components.length, path_length: path.length ? path.length - 1 : 0,
    },
    items, warnings, components, isolated, hubs,
    strongest_edge: strongest ? { ...strongest, from_label: label.get(strongest.from), to_label: label.get(strongest.to) } : null,
    path, path_labels: path.map((id) => label.get(id)),
    curiosity: [
      hubs.length ? `Hub node(s) in YOUR network: ${hubs.map((h) => label.get(h)).join(", ")}` : "No hub node (degree >= 3) in your network.",
      isolated.length ? `Isolated node(s): ${isolated.map((h) => label.get(h)).join(", ")} — missing links or a genuinely separate component?` : "Every node connects to at least one other.",
      strongest ? `Strongest link you recorded: ${label.get(strongest.from)} — ${label.get(strongest.to)} (weight ${strongest.weight}, ${strongest.kind || "kind not recorded"}).` : "No links recorded yet.",
    ],
  };
}
export type ExploreResult = ReturnType<typeof explore>;
