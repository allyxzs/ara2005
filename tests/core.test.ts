import { test } from "node:test";
import assert from "node:assert/strict";
import { compute, DEMO } from "../src/core.ts";
import { chartSVG } from "../src/grafico.ts";

test("demo verdict and metrics", () => {
  const r = compute(DEMO);
  assert.equal(r.verdict, "efficient");
  assert.equal(r.metrics.length, 6);
  assert.ok(Math.abs(r.metrics[0].value - 113.0) < 0.011);
});

test("invalid input throws", () => {
  assert.throws(() => compute({ ...DEMO, area_ha: 0 }));
});

test("chart deterministic", () => {
  assert.equal(chartSVG(), chartSVG());
});
