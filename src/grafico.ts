// grafico.ts — deterministic SVG: degree per demo node, hubs first.
import { demoNetwork, explore } from "./nucleo.ts";
export function gerarGrafico(): string {
  const r = explore(demoNetwork());
  const max = Math.max(1, ...r.items.map((i) => i.degree ?? 0));
  const h = 130 + r.items.length * 64;
  const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  let bars = "";
  r.items.forEach((it, i) => {
    const y = 90 + i * 64;
    const w = Math.round(((it.degree ?? 0) / max) * 520);
    bars += `<text x="40" y="${y}" fill="#9fd8cb" font-size="15">${esc(it.title)}</text><rect x="40" y="${y + 10}" width="${w}" height="26" rx="13" fill="#2dd4bf"/><text x="${52 + w}" y="${y + 29}" fill="#e6fff8" font-size="15" font-weight="700">${it.degree} links</text>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 ${h}" font-family="sans-serif"><rect width="760" height="${h}" rx="24" fill="#021714"/><text x="40" y="52" fill="#e6fff8" font-size="24" font-weight="800">ARA 1373 — node connections (fictional demo)</text>${bars}</svg>\n`;
}
