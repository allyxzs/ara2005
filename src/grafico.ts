import { compute, DEMO } from "./core.ts";

// Deterministic bar chart of the demo metrics.
export function chartSVG(): string {
  const r = compute(DEMO);
  const max = Math.max(1, ...r.metrics.map((x) => x.value));
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 420"><rect width="760" height="420" fill="#070b14"/>`;
  s += `<text x="36" y="46" font-family="sans-serif" font-size="24" font-weight="bold" fill="#eef4ff">ARA 2005 — Autonomous Tractor Planner</text>`;
  r.metrics.forEach((mt, i) => {
    const y = 80 + i * 52;
    const w = Math.max(2, (mt.value / max) * 430);
    s += `<text x="36" y="${y + 20}" font-family="sans-serif" font-size="15" fill="#a9bcd4">${mt.key}</text>`;
    s += `<rect x="250" y="${y}" width="${w.toFixed(2)}" height="26" rx="8" fill="#34d399"/>`;
    s += `<text x="${(262 + w).toFixed(2)}" y="${y + 20}" font-family="sans-serif" font-size="15" fill="#eef4ff">${mt.value.toFixed(2)} ${mt.unit}</text>`;
  });
  return s + `</svg>\n`;
}
