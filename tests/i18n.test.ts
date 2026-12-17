import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { I18N, paginaHtml } from "../src/pagina.ts";

test("en/pt/es dictionaries have identical keys", () => {
  const en = Object.keys(I18N.en).sort();
  assert.deepEqual(Object.keys(I18N.pt).sort(), en);
  assert.deepEqual(Object.keys(I18N.es).sort(), en);
  assert.ok(en.length >= 20);
});
test("page has selector, saved preference and english default", () => {
  const html = paginaHtml();
  for (const frag of ['data-lang="en"', 'data-lang="pt"', 'data-lang="es"', "localStorage", "ara1373-lang", '||"en"']) {
    assert.ok(html.includes(frag), `page missing ${frag}`);
  }
});
test("readmes exist and link each other", () => {
  const en = readFileSync(new URL("../README.md", import.meta.url), "utf-8");
  const pt = readFileSync(new URL("../README.pt-BR.md", import.meta.url), "utf-8");
  const es = readFileSync(new URL("../README.es.md", import.meta.url), "utf-8");
  assert.ok(en.includes("README.pt-BR.md") && en.includes("README.es.md"));
  assert.ok(pt.includes("README.md") && es.includes("README.md"));
  assert.ok(en.includes("assets/demo.gif"));
});
