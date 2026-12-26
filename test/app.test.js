import test from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import { readFileSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { createApp } from "../server.js";

const src = ["vocab", "lessons", "practice", "mock"].map(n => readFileSync(new URL(`../docs/${n}.js`, import.meta.url), "utf8")).join("\n");
const { VOCAB, TOPICS, MOCK } = new Function(src + ";return {VOCAB,TOPICS,MOCK}")();

test("every word is complete and unique", () => {
  assert.equal(VOCAB.length, 500); assert.equal(TOPICS.length, 25);
  for (const v of VOCAB) for (const k of ["w", "pos", "ipa", "lv", "def", "ex", "ar", "fr", "es", "tr"]) assert.ok(v[k], `${v.w}: ${k}`);
  assert.equal(new Set(VOCAB.map(v => v.w)).size, 500);
});

test("the mock exam has 40 answerable questions per section", () => {
  for (const s of ["listening", "reading"]) {
    const groups = MOCK[s].parts.flatMap(p => p.groups.map(g => [p, g]));
    assert.equal(groups.reduce((n, [, g]) => n + g.qs.length, 0), 40);
    for (const [p, g] of groups) for (const q of g.qs) {
      const text = (p.text || p.lines.map(l => l[1])).join(" ").toLowerCase();
      if (q.k === "sel") assert.ok(g.opts.includes(q.a), q.q);
      if (q.k === "gap") assert.ok(q.a.some(a => text.includes(a)), q.q);
    }
  }
});

test("the server saves progress, serves files and stays private", async t => {
  const app = createApp({ dataDir: mkdtempSync(path.join(tmpdir(), "eh-")), ask: async b => ({ echo: b.kind }) });
  await new Promise(r => app.listen(0, "127.0.0.1", r)); t.after(() => app.close());
  const { port } = app.address(), base = `http://127.0.0.1:${port}`, J = { "Content-Type": "application/json" };
  assert.equal((await (await fetch(base + "/api/progress")).json()).saved, null);
  assert.equal((await fetch(base + "/api/progress", { method: "PUT", headers: J, body: '{"t":5}' })).status, 200);
  assert.equal((await (await fetch(base + "/api/progress")).json()).saved.t, 5);
  assert.equal((await fetch(base + "/api/progress", { method: "PUT", headers: J, body: '"x"' })).status, 400);
  assert.equal((await fetch(base + "/api/claude", { method: "POST", body: "{}" })).status, 415);
  assert.deepEqual(await (await fetch(base + "/api/claude", { method: "POST", headers: J, body: '{"kind":"mark"}' })).json(), { echo: "mark" });
  assert.equal((await fetch(base + "/")).status, 200);
  const raw = (p, host) => new Promise(r => http.get({ port, host: "127.0.0.1", path: p, headers: host ? { host } : {} }, x => { x.resume(); r(x.statusCode); }));
  assert.equal(await raw("/..%2fserver.js"), 404);
  assert.equal(await raw("/.env"), 404);
  assert.equal(await raw("/", "evil.example"), 403);
});

test("the phone copy lists every file the app needs", async () => {
  const { readFile, readdir } = await import("node:fs/promises"), dir = new URL("../docs/", import.meta.url);
  const sw = await readFile(new URL("sw.js", dir), "utf8");
  for (const f of [...await readdir(dir), ...(await readdir(new URL("fonts/", dir))).map(f => "fonts/" + f)]) if (/\.(js|css|woff2)$/.test(f) && f !== "sw.js") if (!sw.includes(`"${f}"`)) throw new Error(f + " is missing in sw.js");
});

test("every interface text has its four translations", () => {
  const i18n = readFileSync(new URL("../docs/i18n.js", import.meta.url), "utf8"), slots = t => (t.match(/\{[nx]\}/g) || []).sort().join();
  const { UI_TEXT, UI_LANGS } = new Function(i18n + ";return {UI_TEXT,UI_LANGS}")(), lines = UI_TEXT.trim().split("\n").map(l => l.split("|"));
  assert.equal(Object.keys(UI_LANGS).length, 5); assert.equal(new Set(lines.map(l => l[0])).size, lines.length);
  for (const l of lines) { assert.equal(l.length, 5, l[0]); for (const t of l) { assert.ok(t.trim(), l[0]); assert.equal(slots(t), slots(l[0]), l[0]); } }
});
