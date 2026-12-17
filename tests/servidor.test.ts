import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { criarServidor } from "../src/servidor.ts";
import { demoNetwork } from "../src/nucleo.ts";
let server: ReturnType<typeof criarServidor>;
let base = "";
before(async () => {
  server = criarServidor();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  base = `http://127.0.0.1:${typeof addr === "object" && addr ? addr.port : 0}`;
});
after(() => server.close());
test("health", async () => {
  const r = await fetch(`${base}/api/health`);
  assert.deepEqual(await r.json(), { ok: true, agente: "ara1373", porta: 13730 });
});
test("demo and explore endpoints", async () => {
  const demo = await (await fetch(`${base}/api/demo`)).json();
  assert.equal(demo.fictional, true);
  assert.equal(demo.metrics.nodes, 7);
  const r = await fetch(`${base}/api/explore`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(demoNetwork()) });
  assert.equal(r.status, 200);
  assert.deepEqual((await r.json()).path, ["a", "b", "c", "f"]);
});
test("bad input is 400 and page serves", async () => {
  const bad = await fetch(`${base}/api/explore`, { method: "POST", body: "{bad" });
  assert.equal(bad.status, 400);
  const page = await fetch(`${base}/`);
  assert.equal(page.status, 200);
  assert.ok((await page.text()).includes("ARA 1373"));
});
