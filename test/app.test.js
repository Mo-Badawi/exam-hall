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

/* ---------- the TOEFL iBT and Duolingo-style mock exams ---------- */
const ex = new Function(["vocab", "lessons", "practice", "mock", "toefl", "det", "lesson"].map(n => readFileSync(new URL(`../docs/${n}.js`, import.meta.url), "utf8")).join("\n") +
  ";return {FULL,SCENES,sceneSVG,blanks,choices,chipsOf,sentencesOf,scoreItem,levelOf,stagedLevel,detScore,sameText,closeness,READING,LISTENING,MOCK,VOCAB,others,alike}")();
const routesOf = p => p.alt ? Object.values(p.alt) : [p.blocks], itemsOf = bs => bs.flatMap(b => b.items);
const everyItem = Object.values(ex.FULL).flatMap(f => f.parts.flatMap(p => routesOf(p).flatMap(itemsOf)));

test("the new mock exams have the right parts and lengths", () => {
  const points = (id, sec, r) => ex.FULL[id].parts.filter(p => p.sec === sec).flatMap(p => itemsOf(p.alt ? p.alt[r] : p.blocks)).reduce((n, i) => n + (i.k === "write" || i.k === "speak" ? 1 : ex.scoreItem(i, null)[1]), 0);
  for (const r of ["hard", "easy"]) assert.deepEqual(["reading", "listening", "writing", "speaking"].map(s => points("toefl", s, r)), [50, 47, 12, 11]);
  assert.deepEqual(ex.FULL.det.parts.map(p => p.id), ["rs", "fb", "rc", "ir", "lt", "il", "wp", "iw", "sp", "is", "ws", "ss"]);
  for (const f of Object.values(ex.FULL)) for (const p of f.parts) { assert.ok(p.how.length && p.title && f.secs.includes(p.sec)); for (const bs of routesOf(p)) for (const b of bs) assert.ok(b.secs > 0 && b.items.length); }
  for (const f of Object.values(ex.FULL)) for (const p of f.parts) for (const bs of routesOf(p)) { const ids = itemsOf(bs).map(i => i.id); assert.equal(new Set(ids).size, ids.length); }
});

test("every task in the new mock exams can be answered", () => {
  for (const it of everyItem) {
    for (const q of it.qs || []) { if (q.k === "mc") { assert.equal(q.o.length, 4, q.q); assert.equal(new Set(q.o).size, 4, q.q); } else assert.ok(q.a.length); assert.ok(q.e, q.q); }
    if (it.k === "ctw") assert.ok(ex.blanks(it.t).length && !/[\[\]]/.test(it.t.replace(/[A-Za-z]*\[[a-z/]+\]/g, "")), it.t);
    if (it.k === "drop") for (const o of ex.choices(it.t)) assert.equal(new Set(o).size, 4, o[0]);
    if (it.k === "spot") assert.ok(it.text.flatMap(ex.sentencesOf).includes(it.a), it.a);
    if (it.k === "build") for (const a of it.a) { const c = ex.chipsOf(it), used = []; for (const w of a.filter(x => !/^[.?!]$/.test(x))) { const i = c.findIndex((x, n) => x === w && !used.includes(n)); assert.ok(i >= 0, w); used.push(i); } assert.deepEqual(ex.scoreItem(it, used), [1, 1]); }
    if (it.k === "type" || it.k === "repeat") assert.deepEqual(ex.scoreItem(it, it.lines[0][1]), [1, 1]);
    if (it.scene) assert.match(ex.sceneSVG(it.scene), /^<svg/);
    if (it.k === "write") assert.ok(it.model.split(/\s+/).length >= it.words * .9, it.q);
  }
});

test("the longest option is not a clue to the answer", () => {
  for (const [id, f] of Object.entries(ex.FULL)) {
    const qs = f.parts.flatMap(p => routesOf(p).flatMap(itemsOf)).flatMap(i => i.qs || []).filter(q => q.k === "mc");
    assert.ok(qs.filter(q => q.o[0].length > Math.max(...q.o.slice(1).map(o => o.length))).length / qs.length <= .4, id);
  }
});

test("scores run from the lowest to the highest", () => {
  assert.equal(ex.detScore(ex.levelOf(0)), 10); assert.equal(ex.detScore(ex.levelOf(1)), 160);
  assert.equal(ex.stagedLevel(1, "hard"), 6); assert.equal(ex.stagedLevel(1, "easy"), 4); assert.equal(ex.stagedLevel(0, "easy"), 1);
  for (const f of [ex.levelOf, p => ex.stagedLevel(p, "hard"), p => ex.stagedLevel(p, "easy")]) for (let p = 0; p < 1; p += .01) assert.ok(f(p + .01) >= f(p) - 1e-9);
  assert.equal(ex.closeness("She forgot her umbrella.", "she forgot her umbrella"), 1); assert.equal(ex.closeness("She forgot her umbrella.", ""), 0);
});

test("wrong answers never mean the same as the right one", () => {
  for (const v of ex.VOCAB) for (const l of ["ar", "fr", "es", "tr"]) { const o = ex.others(v, l, Math.random); assert.equal(o.length, 3); assert.ok(!o.some(x => ex.alike(v, x)), v.w); }
});
