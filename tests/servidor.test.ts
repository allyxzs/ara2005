import { test } from "node:test";
import assert from "node:assert/strict";
import { makeServer } from "../src/servidor.ts";

test("health, demo, post and page", async () => {
  const server = makeServer();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address() as { port: number };
  const base = `http://127.0.0.1:${addr.port}`;
  try {
    const health = await (await fetch(base + "/api/health")).json() as any;
    assert.equal(health.agente, "ara2005");
    assert.equal(health.porta, 20050);
    const demo = await (await fetch(base + "/api/demo")).json() as any;
    assert.ok(demo.metrics.length > 0);
    const post = await fetch(base + "/api/plan", { method: "POST", headers: { "Content-Type": "application/json" }, body: "{}" });
    assert.equal(post.status, 200);
    const page = await (await fetch(base + "/")).text();
    assert.ok(page.includes("ARA 2005"));
  } finally {
    server.close();
  }
});
