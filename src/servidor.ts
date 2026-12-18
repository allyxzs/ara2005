import { createServer } from "node:http";
import { compute, DEMO } from "./core.ts";
import { PAGE } from "./pagina.ts";

export function makeServer() {
  return createServer((req, res) => {
    const send = (code: number, type: string, body: string) => {
      res.writeHead(code, { "Content-Type": type });
      res.end(body);
    };
    if (req.url === "/api/health") return send(200, "application/json", JSON.stringify({ ok: true, agente: "ara2005", porta: 20050 }));
    if (req.url === "/api/demo") return send(200, "application/json", JSON.stringify(compute(DEMO)));
    if (req.url === "/api/plan" && req.method === "POST") {
      let raw = "";
      req.on("data", (c) => (raw += c));
      req.on("end", () => {
        try {
          const input = { ...DEMO, ...JSON.parse(raw || "{}") };
          send(200, "application/json", JSON.stringify(compute(input)));
        } catch (e) {
          send(400, "application/json", JSON.stringify({ error: String(e) }));
        }
      });
      return;
    }
    if (req.url === "/" || req.url === "/index.html") return send(200, "text/html; charset=utf-8", PAGE);
    return send(404, "application/json", JSON.stringify({ error: "not found" }));
  });
}

export function serve(): void {
  makeServer().listen(20050, "127.0.0.1", () =>
    console.log("ARA 2005 Autonomous Tractor Planner at http://127.0.0.1:20050"));
}
