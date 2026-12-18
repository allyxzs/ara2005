import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { I18N, PAGE } from "../src/pagina.ts";

test("trilingual dictionaries share keys", () => {
  const en = Object.keys(I18N.en).sort();
  assert.deepEqual(Object.keys(I18N.pt).sort(), en);
  assert.deepEqual(Object.keys(I18N.es).sort(), en);
  for (const want of ['data-lang="en"', 'data-lang="pt"', 'data-lang="es"', "localStorage"])
    assert.ok(PAGE.includes(want), want);
});

test("readmes exist and cross-link", () => {
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const body = readFileSync(new URL("../" + f, import.meta.url), "utf8");
    assert.ok(body.includes("README.pt-BR.md") && body.includes("README.es.md"), f);
  }
});
