import { readFileSync, writeFileSync } from "node:fs";
import { compute, DEMO } from "./core.ts";
import type { Result } from "./core.ts";
import { chartSVG } from "./grafico.ts";
import { serve } from "./servidor.ts";

function show(r: Result): void {
  console.log("ARA 2005 — Autonomous Tractor Planner (demo, 2026-12-18)");
  console.log("verdict:", r.verdict);
  for (const mt of r.metrics) console.log(`- ${mt.key}: ${mt.value.toFixed(2)}${mt.unit ? " " + mt.unit : ""}`);
  console.log("warnings:", r.warnings.length ? r.warnings.join(", ") : "none");
}

const cmd = process.argv[2] || "demo";
try {
  if (cmd === "--version" || cmd === "version") console.log("ara2005 1.0.0");
  else if (cmd === "demo") show(compute(DEMO));
  else if (cmd === "plan") {
    const path = process.argv[3];
    if (!path) { console.error("usage: ara2005 plan exemplo/entrada.json"); process.exit(2); }
    show(compute({ ...DEMO, ...JSON.parse(readFileSync(path, "utf8")) }));
  } else if (cmd === "grafico") {
    const out = process.argv[3] || "assets/grafico.svg";
    writeFileSync(out, chartSVG());
    console.log("wrote", out);
  } else if (cmd === "serve") serve();
  else { console.error("commands: demo | plan <file.json> | grafico [out.svg] | serve | --version"); process.exit(2); }
} catch (e) {
  console.error(String(e));
  process.exit(1);
}
