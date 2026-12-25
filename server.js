// Exam Hall: serves the app, keeps your progress in data/progress.json, and asks Claude to mark your answers.
// It listens on this computer only, so your API key and your progress stay private.
import http from "node:http";
import { readFile, writeFile, rename, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import Anthropic from "@anthropic-ai/sdk";

const ROOT = path.dirname(fileURLToPath(import.meta.url)), PUBLIC = path.join(ROOT, "public");
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".png": "image/png", ".webmanifest": "application/manifest+json" };
const text = { type: "string" }, num = { type: "number" };
const obj = p => ({ type: "object", properties: p, required: Object.keys(p), additionalProperties: false });
const list = items => ({ type: "array", items });
const corrections = list(obj({ wrong: text, better: text, why: text }));
const SCHEMAS = {
  lookup: obj({ translation: text, definition: text }),
  mark: obj({ level: text, ielts: text, summary: text, summary_translated: text, criteria: list(obj({ name: text, comment: text })), corrections, improved: text, next: text }),
  mock: obj({ items: list(obj({ criteria: list(obj({ name: text, band: num, comment: text })), summary_translated: text, corrections })) })
};
const fail = (status, code, message) => Object.assign(new Error(message), { status, code });

export async function askClaude({ kind, prompt }) {
  if (!Object.hasOwn(SCHEMAS, kind) || typeof prompt !== "string" || !prompt || prompt.length > 80_000) throw fail(400, "bad_request", "Bad request");
  try {
    const r = await new Anthropic().beta.messages.create({
      model: process.env.CLAUDE_MODEL || "claude-opus-5-6",
      max_tokens: 16000,
      output_config: { effort: kind === "lookup" ? "low" : "medium", format: { type: "json_schema", schema: SCHEMAS[kind] } },
      betas: ["server-side-fallback-2026-07-01"], fallbacks: "default",
      messages: [{ role: "user", content: prompt }]
    });
    if (r.stop_reason !== "end_turn") throw fail(502, "no_answer", "Claude stopped early: " + r.stop_reason);
    return JSON.parse(r.content.filter(b => b.type === "text").map(b => b.text).join(""));
  } catch (e) {
    if (e.status && e.code) throw e;
    if (e instanceof Anthropic.AuthenticationError || /authentication method|api key|credential/i.test(e.message)) throw fail(503, "no_key", "No working API key");
    if (e instanceof Anthropic.RateLimitError) throw fail(429, "rate_limited", "Rate limited");
    if (/credit balance/i.test(e.message)) throw fail(402, "no_credit", "No credit");
    console.error("Claude request failed:", e.message);
    throw fail(502, "failed", "Claude request failed");
  }
}

async function body(req, max) {
  if (!/^application\/json\b/.test(req.headers["content-type"] || "")) throw fail(415, "bad_request", "JSON only");
  const parts = []; let size = 0;
  for await (const c of req) { if ((size += c.length) > max) throw fail(413, "too_large", "Too large"); parts.push(c); }
  try { return JSON.parse(Buffer.concat(parts)); } catch { throw fail(400, "bad_request", "Invalid JSON"); }
}

export function createApp({ dataDir = path.join(ROOT, "data"), ask = askClaude } = {}) {
  const file = path.join(dataDir, "progress.json"); let queue = Promise.resolve();
  const load = async () => { try { return JSON.parse(await readFile(file, "utf8")); } catch (e) { if (e.code === "ENOENT") return null; throw e; } };
  const store = data => (queue = queue.catch(() => {}).then(async () => { await mkdir(dataDir, { recursive: true }); await writeFile(file + ".tmp", JSON.stringify(data)); await rename(file + ".tmp", file); }));
  return http.createServer(async (req, res) => {
    const json = (status, data) => { res.writeHead(status, { "Content-Type": "application/json", "Cache-Control": "no-store" }); res.end(JSON.stringify(data)); };
    try {
      // refuse other host names, so that another website cannot reach this server through your browser
      if (!/^(localhost|127\.0\.0\.1)(:\d+)?$/.test(req.headers.host || "")) throw fail(403, "forbidden", "Forbidden");
      const url = decodeURIComponent(new URL(req.url, "http://localhost").pathname), route = req.method + " " + url;
      if (route === "GET /api/progress") return json(200, { saved: await load() });
      if (route === "PUT /api/progress") { const d = await body(req, 5e6); if (!d || typeof d !== "object" || typeof d.t !== "number") throw fail(400, "bad_request", "Bad progress"); await store(d); return json(200, { ok: true }); }
      if (route === "POST /api/claude") return json(200, await ask(await body(req, 5e5)));
      const f = path.join(PUBLIC, url === "/" ? "index.html" : url), type = TYPES[path.extname(f)];
      if (req.method !== "GET" || !type || !f.startsWith(PUBLIC + path.sep)) throw fail(404, "not_found", "Not found");
      const data = await readFile(f).catch(() => { throw fail(404, "not_found", "Not found"); });
      res.writeHead(200, { "Content-Type": type, "Cache-Control": "no-cache", "X-Content-Type-Options": "nosniff" }); res.end(data);
    } catch (e) {
      if (!e.status) console.error(e);
      json(e.status || 500, { code: e.code || "failed", message: e.status ? e.message : "Something went wrong" });
    }
  });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const port = Number(process.env.PORT) || 3000;
  createApp().listen(port, "127.0.0.1", () => console.log(`Exam Hall is running. Open http://localhost:${port}`))
    .on("error", e => { console.error(e.code === "EADDRINUSE" ? `Port ${port} is in use. Set another PORT in the .env file.` : e.message); process.exit(1); });
}
