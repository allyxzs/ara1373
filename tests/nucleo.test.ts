import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { demoNetwork, explore, ErroRede } from "../src/nucleo.ts";
import { gerarGrafico } from "../src/grafico.ts";

test("demo network metrics", () => {
  const r = explore(demoNetwork());
  assert.deepEqual(r.metrics, { nodes: 7, edges: 7, components: 2, path_length: 3 });
  assert.equal(r.fictional, true);
});
test("hubs, isolated and strongest link", () => {
  const r = explore(demoNetwork());
  assert.deepEqual(r.hubs, ["b", "c", "e"]);
  assert.deepEqual(r.isolated, ["g"]);
  assert.equal(r.items[0].degree, 4);
  assert.equal(r.strongest_edge?.weight, 5);
});
test("shortest path a->f", () => {
  const r = explore(demoNetwork());
  assert.deepEqual(r.path, ["a", "b", "c", "f"]);
});
test("no path warning", () => {
  const net = demoNetwork(); net.goal = "g";
  const r = explore(net);
  assert.equal(r.path.length, 0);
  assert.ok(r.warnings.includes("no_path"));
});
test("validation rejects bad networks", () => {
  assert.throws(() => explore({ nodes: [], edges: [] }), ErroRede);
  assert.throws(() => explore({ nodes: [{ id: "a", label: "A" }], edges: [{ from: "a", to: "z", weight: 3 }] }), ErroRede);
  assert.throws(() => explore({ nodes: [{ id: "a", label: "A" }, { id: "b", label: "B" }], edges: [{ from: "a", to: "b", weight: 9 }] }), ErroRede);
  assert.throws(() => explore({ nodes: [{ id: "a", label: "A" }, { id: "a", label: "A2" }], edges: [] }), ErroRede);
});
test("example file explores like the demo", () => {
  const raw = JSON.parse(readFileSync(new URL("../exemplo/rede.json", import.meta.url), "utf-8"));
  assert.deepEqual(explore(raw).metrics, explore(demoNetwork()).metrics);
});
test("chart is deterministic svg", () => {
  assert.equal(gerarGrafico(), gerarGrafico());
  assert.ok(gerarGrafico().startsWith("<svg"));
});
