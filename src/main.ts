// main.ts — CLI of ARA 1373 Indigenous Languages Explorer.
//   bin/ara1373 demo | explore exemplo/rede.json | grafico [out.svg]
//   bin/ara1373 serve | --version   [--lang en|pt|es]
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { demoNetwork, explore, ErroRede } from "./nucleo.ts";
import type { ExploreResult } from "./nucleo.ts";
import { gerarGrafico } from "./grafico.ts";
import { servir, PORTA_PADRAO, VERSAO } from "./servidor.ts";
export { VERSAO };
const TITLES: Record<string, string> = {
  en: "ARA 1373 — Indigenous Languages Explorer (fictional demo, 2026-12-17)",
  pt: "ARA 1373 — Explorador de Línguas Originárias (demo fictícia, 2026-12-17)",
  es: "ARA 1373 — Explorador de Lenguas Originarias (demo ficticia, 2026-12-17)",
};
function show(r: ExploreResult, lang: string): void {
  console.log(TITLES[lang] ?? TITLES.en);
  for (const it of r.items) console.log(`- ${it.title} — ${it.badge} · ${it.meta}`);
  console.log(`path: ${r.path.join(" -> ") || "(none)"} (${r.metrics.path_length} steps)`);
  for (const c of r.curiosity) console.log(`curiosity: ${c}`);
  console.log(`${r.metrics.nodes} nodes · ${r.metrics.edges} links · ${r.metrics.components} components · warnings: ${r.warnings.join(", ")}`);
}
export function main(argv: string[]): number {
  const [cmd, ...rest] = argv;
  const langIdx = rest.indexOf("--lang");
  const lang = langIdx >= 0 ? rest[langIdx + 1] : "en";
  try {
    if (cmd === "--version" || cmd === "version") console.log(`ara1373 ${VERSAO}`);
    else if (cmd === undefined || cmd === "demo") show(explore(demoNetwork()), lang);
    else if (cmd === "explore" || cmd === "explorar") {
      const file = rest.find((x) => !x.startsWith("--") && x !== lang);
      if (!file) throw new ErroRede("usage: ara1373 explore exemplo/rede.json");
      let parsed: unknown;
      try { parsed = JSON.parse(readFileSync(file, "utf-8")); }
      catch (e) { throw new ErroRede(`could not read JSON from ${file}: ${(e as Error).message}`); }
      show(explore(parsed), lang);
    } else if (cmd === "grafico") {
      const out = rest.find((x) => !x.startsWith("--")) ?? "assets/grafico.svg";
      writeFileSync(out, gerarGrafico());
      console.log(`wrote ${out}`);
    } else if (cmd === "serve") servir(PORTA_PADRAO);
    else { console.error("commands: demo | explore <file.json> | grafico [out.svg] | serve | --version [--lang en|pt|es]"); return 2; }
    return 0;
  } catch (e) {
    console.error(`error: ${e instanceof Error ? e.message : String(e)}`);
    return 1;
  }
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main(process.argv.slice(2));
}
