import test from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import { readFileSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { createApp } from "../server.js";

const src = ["vocab", "lessons", "practice", "mock", "mock2", "mock3", "mini"].map(n => readFileSync(new URL(`../docs/${n}.js`, import.meta.url), "utf8")).join("\n");
const { VOCAB, TOPICS, IELTS } = new Function(src + ";return {VOCAB,TOPICS,IELTS}")();

test("every word is complete and unique", () => {
  assert.equal(VOCAB.length, 500); assert.equal(TOPICS.length, 25);
  for (const v of VOCAB) for (const k of ["w", "pos", "ipa", "lv", "def", "ex", "ar", "fr", "es", "tr"]) assert.ok(v[k], `${v.w}: ${k}`);
  assert.equal(new Set(VOCAB.map(v => v.w)).size, 500);
});

test("every IELTS-style test has the right number of answerable questions", () => {
  assert.equal(Object.keys(IELTS).length, 6);
  for (const [v, M] of Object.entries(IELTS)) {
    for (const s of ["listening", "reading"]) {
      const groups = M[s].parts.flatMap(p => p.groups.map(g => [p, g]));
      assert.equal(groups.reduce((n, [, g]) => n + g.qs.length, 0), M.mini ? 6 : 40, `${v} ${s}`);
      for (const [p, g] of groups) for (const q of g.qs) {
        const text = (p.text || p.lines.map(l => l[1])).join(" ").toLowerCase(); assert.ok(q.e, q.q);
        if (q.k === "sel") assert.ok(g.opts.includes(q.a), q.q);
        if (q.k === "gap") { assert.ok(q.a.some(a => text.includes(a)), q.q); assert.equal(q.q.split("______").length, 2, q.q); }
        if (q.k === "tf") assert.ok((q.o || ["True", "False", "Not Given"]).includes(q.a), q.q);
        if (q.k === "mc") assert.equal(new Set(q.o).size, 4, q.q);
      }
      for (const p of M[s].parts) for (const g of p.gloss) for (const l of ["ar", "fr", "es", "tr"]) assert.ok(g[l], g.w);
    }
    if (M.mini) { assert.equal(M.listening.min + M.reading.min, 10); continue; }
    M.writing.parts.forEach(w => assert.ok(w.model.split(/\s+/).length >= w.words, `${v} ${w.title}`));
    const c = M.writing.parts[0].chart; for (const [, d] of c.series) assert.equal(d.length, c.years.length);
    if (c.type === "bar") c.years.forEach((_, i) => assert.ok(c.series.every(x => x[1][i] <= 50)));
    assert.equal(M.speaking.steps.length, 14); assert.equal(M.speaking.steps.filter(x => x[3]).length, 1);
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
const ex = new Function(["vocab", "lessons", "practice", "mock", "mock2", "mock3", "mini", "toefl", "toefl2", "toefl3", "toeflmini", "det", "det2", "det3", "detmini", "lesson"].map(n => readFileSync(new URL(`../docs/${n}.js`, import.meta.url), "utf8")).join("\n") +
  ";return {FULL,SCENES,sceneSVG,blanks,choices,chipsOf,sentencesOf,scoreItem,levelOf,stagedLevel,detScore,sameText,closeness,READING,LISTENING,MOCK,VOCAB,others,alike}")();
const routesOf = p => p.alt ? Object.values(p.alt) : [p.blocks], itemsOf = bs => bs.flatMap(b => b.items);
const everyItem = Object.values(ex.FULL).flatMap(f => f.parts.flatMap(p => routesOf(p).flatMap(itemsOf)));

test("the new mock exams have the right parts and lengths", () => {
  const points = (id, sec, r) => ex.FULL[id].parts.filter(p => p.sec === sec).flatMap(p => itemsOf(p.alt ? p.alt[r] : p.blocks)).reduce((n, i) => n + (i.k === "write" || i.k === "speak" ? 1 : ex.scoreItem(i, null)[1]), 0);
  for (const id of ["toefl", "toefl2", "toefl3"]) { for (const r of ["hard", "easy"]) assert.deepEqual(["reading", "listening", "writing", "speaking"].map(s => points(id, s, r)), [50, 47, 12, 11], id); assert.deepEqual(ex.FULL[id].parts.map(p => [p.id, (p.blocks || p.alt.hard).reduce((n, b) => n + b.secs, 0)]), ex.FULL.toefl.parts.map(p => [p.id, (p.blocks || p.alt.hard).reduce((n, b) => n + b.secs, 0)])); }
  const minis = Object.keys(ex.FULL).filter(k => ex.FULL[k].mini); assert.equal(minis.length, 6);
  for (const id of minis) { assert.deepEqual(["reading", "listening", "writing"].map(s => points(id, s)), ex.FULL[id].id === "det" ? [26, 8, 0] : [15, 6, 4], id); assert.equal(ex.FULL[id].parts.reduce((n, p) => n + p.blocks.reduce((k, b) => k + b.secs, 0), 0), 600); }
  const shape = f => f.parts.map(p => [p.id, p.title, p.blocks.map(b => [b.secs, b.prep, b.items.map(i => i.k).join()])]);
  for (const id of ["det2", "det3"]) assert.deepEqual(shape(ex.FULL[id]), shape(ex.FULL.det), id);
  const seen = Object.values(ex.FULL).flatMap(f => f.parts.flatMap(p => routesOf(p).flatMap(itemsOf))).filter(i => i.scene).map(i => i.scene); assert.equal(new Set(seen).size, seen.length);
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
  const mc = Object.values(IELTS).flatMap(M => ["listening", "reading"].flatMap(s => M[s].parts.flatMap(p => p.groups.flatMap(g => g.qs)))).filter(q => q.k === "mc");
  assert.ok(mc.filter(q => q.o[0].length > Math.max(...q.o.slice(1).map(o => o.length))).length / mc.length <= .4);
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

const P = new Function(["vocab", "lessons", "practice", "mock", "mock2", "mock3", "mini", "toefl", "toefl2", "toefl3", "toeflmini", "det", "det2", "det3", "detmini", "lesson", "plan"].map(n => readFileSync(new URL(`../docs/${n}.js`, import.meta.url), "utf8")).join("\n") + ";return {bank,noted,isOpen,dueMistakes,examNotes,phasesOf,planDay,daysTo,dayAfter,minutesOf,weakest,PATH,FULL,GOAL_MIN,blanks,FIXED}")();

test("every question can come back from the mistakes notebook", () => {
  const B = P.bank(); assert.ok(B.size > 400, String(B.size));
  for (const [id, q] of B) {
    const s = q.step(); assert.equal(s.mid, id); assert.ok(q.tag && q.src && /^#[a-z0-9-]+$/.test(q.href), id);
    if (s.k === "pick") { assert.ok(s.o.includes(s.a), id); assert.equal(new Set(s.o).size, s.o.length, id); assert.ok(s.o.length >= 2 && s.o.every(Boolean), id); assert.ok(s.q || s.word || s.ask, id); }
    else { assert.equal(s.k, "type", id); assert.ok(s.ok.length && s.ok.every(Boolean) && s.a, id); assert.ok(s.q || s.say, id); }
    assert.doesNotMatch(s.q || "", /[[\]{}|]/, id);
  }
});

test("a mistake leaves the notebook after three right answers on different days", () => {
  let m = P.noted(undefined, true, "2026-03-01", 1); assert.equal(m, undefined);
  m = P.noted(m, false, "2026-03-01", 1); assert.deepEqual(m, { n: 1, b: 0, d: "2026-03-01", t: 1 });
  m = P.noted(m, true, "2026-03-01", 2); assert.equal(m.d, "2026-03-03"); assert.equal(P.noted(m, true, "2026-03-01", 3), m, "a second try on one day does not count");
  m = P.noted(m, true, "2026-03-03", 4); assert.equal(m.d, "2026-03-10"); assert.ok(P.isOpen(m));
  const fixed = P.noted(m, true, "2026-03-10", 5); assert.ok(!P.isOpen(fixed)); assert.deepEqual(P.dueMistakes({ a: fixed, b: m }, "2026-04-01"), ["b"]);
  const again = P.noted(m, false, "2026-03-10", 5); assert.deepEqual([again.n, again.b], [2, 0]);
});

test("mock exams put answered questions in the notebook, not empty ones", () => {
  for (const [ex, f] of Object.entries(P.FULL)) {
    const items = f.parts.flatMap(p => (p.blocks || Object.values(p.alt).flat()).flatMap(b => b.items));
    assert.deepEqual(P.examNotes(ex, items, () => undefined), []);
    const wrong = P.examNotes(ex, items, it => it.qs ? it.qs.map(() => "zz") : it.k === "ctw" || it.k === "drop" ? Array(30).fill("zz").slice(0, (it.t.match(/[[{]/g) || []).length) : it.k === "build" ? ["zz"] : "zz");
    assert.ok(wrong.length > (f.mini ? 20 : 40), ex); for (const [id, ok] of wrong) { assert.ok(P.bank().has(id), id); assert.equal(ok, false, id); }
  }
});

test("the plan phases always add up to the days left", () => {
  for (let n = 1; n <= 400; n++) for (const g of [0, 1, n >> 1, n - 1]) {
    const f = P.phasesOf("2026-01-01", P.dayAfter("2026-01-01", n), P.dayAfter("2026-01-01", g));
    assert.equal(f.list.reduce((s, p) => s + p.days, 0), n); assert.ok(f.list.every(p => p.days >= 0)); assert.ok(f.list[f.at].days > 0, `${n} ${g}`);
  }
});

// a student who does the whole plan every day they study
function study(days, goal, skip = () => false, weak = "") {
  const from = "2026-01-01", date = P.dayAfter(from, days), done = {}, log = []; let last, lastMini, lastSh;
  for (let i = 0; i < days; i++) {
    const now = P.dayAfter(from, i), p = P.planDay({ now, date, from, goal, progress: k => done[k] || 0, due: i ? 12 : 0, miss: i > 2 ? 4 : 0, weak, mini: { on: false, last: lastMini }, mock: { href: "#mock", on: false, last }, shadow: i > 3 && { last: lastSh }, again: "practice-r1" }); log.push(p);
    if (!skip(i)) for (const t of p.tasks) { if (t.k === "mock") last = now; if (t.k === "mini") lastMini = now; if (t.k === "shadow") lastSh = now; if (t.k === "path") done[t.key] = t.key.startsWith("words-") ? Math.min(1, (done[t.key] || 0) + t.x / 4) : 1; }
  }
  return { log, left: P.PATH.flatMap(u => u.nodes).filter(k => k !== "mock" && (done[k] || 0) < 1) };
}
test("the daily plan is never empty or too long, and finishes the path in time", () => {
  for (const goal of [20, 50, 80, 120]) for (const days of [1, 2, 5, 14, 60, 150]) {
    const { log } = study(days, goal); log.forEach((p, i) => { const m = p.tasks.reduce((n, t) => n + t.m, 0); assert.ok(p.tasks.length >= 1, `${goal} ${days} ${i}`); assert.ok(m <= P.GOAL_MIN[goal] * 1.5 + 45, `${goal} ${days} ${i}: ${m}`); assert.equal(new Set(p.tasks.map(t => t.h)).size, p.tasks.length); });
  }
  for (const goal of [20, 50, 80, 120]) for (let days = 20; days <= 260; days += 6) { const s = study(days, goal); if (s.log[0].need <= P.GOAL_MIN[goal] * 1.5) assert.deepEqual(s.left, [], `${goal} ${days}: "on time" must be true`); }
  assert.deepEqual(study(90, 80, i => i % 7 === 6).left, [], "one free day a week");
  const s = study(60, 80, () => false, "listening"), mocks = s.log.map((p, i) => p.tasks.some(t => t.k === "mock") ? i : -1).filter(i => i >= 0);
  assert.ok(mocks.length >= 2 && mocks.every((x, i) => !i || x - mocks[i - 1] >= 7), mocks.join()); assert.ok(s.log.slice(0, 3).some(p => p.tasks.some(t => t.weak)));
  const sh = s.log.map((p, i) => p.tasks.some(t => t.k === "shadow") ? i : -1).filter(i => i >= 0); assert.ok(sh.length >= 8 && sh.every((x, i) => !i || x - sh[i - 1] >= 3), sh.join());
});

test("the plan works without a date, on the exam day and after it", () => {
  const f = { now: "2026-05-01", from: "2026-05-01", goal: 50, progress: () => 0, due: 0, miss: 0, weak: "", mock: { href: "#mock", on: false } };
  assert.ok(P.planDay({ ...f, date: "" }).tasks.length >= 2); assert.deepEqual(P.planDay({ ...f, date: "2026-05-01" }).tasks, []); assert.deepEqual(P.planDay({ ...f, date: "2026-04-01" }).tasks, []);
  assert.ok(P.planDay({ ...f, date: "", progress: () => 1 }).tasks.length >= 2);
});

test("shadowing talks are complete, and speech is compared fairly", () => {
  const { SHADOW, plain, spoken, heardOf, isClear } = new Function(readFileSync(new URL("../docs/shadow.js", import.meta.url), "utf8") + ";return {SHADOW,plain,spoken,heardOf,isClear}")();
  assert.equal(SHADOW.length, 8); assert.equal(new Set(SHADOW.map(t => t.id)).size, 8);
  for (const t of SHADOW) {
    assert.equal(t.lines.length, 6, t.id); assert.ok(t.tip && t.focus);
    for (const l of t.lines) {
      for (const k of ["en", "ar", "fr", "es", "tr"]) assert.ok(l[k], l.en); assert.equal(l.en.split("*").length % 2, 1, l.en); assert.match(l.en, /\*/);
      const p = plain(l.en); assert.doesNotMatch(p, /[*\/|]|  /); assert.ok(p.split(" ").length <= 20, p); assert.equal(spoken(p).length, p.split(" ").length, p);
      assert.ok(heardOf(p, p).every(Boolean)); assert.ok(heardOf(p, p.toLowerCase().replace(/[.,?]/g, "")).every(Boolean)); assert.ok(!heardOf(p, "").some(Boolean));
    }
  }
  const h = (a, b) => heardOf(a, b).map(Number).join("");
  assert.equal(h("I couldn't come, but it's fine.", "I could not come but it is fine"), "111111"); assert.equal(h("I'm sure you can't.", "i am sure you cannot"), "1111");
  assert.equal(h("First, send it by email.", "1st send it by e-mail"), "11111"); assert.equal(h("She opened a school", "she open a school"), "1011"); assert.equal(h("They constructor two", "they constructor to"), "111");
  assert.equal(h("I can see their point", "um I can I can see there point yes"), "11111"); assert.equal(heardOf("cook every day", "day every cook").filter(Boolean).length, 1);
  assert.ok(isClear([1, 1, 1, 1, 0])); assert.ok(!isClear([1, 1, 1, 0]));
});

test("the scholarship hub keeps only good data and gives the right advice", () => {
  const H = new Function(readFileSync(new URL("../docs/hub.js", import.meta.url), "utf8") + ";return {PROGRAMMES,PAPERS,TOPSCORE,webLink,hubClean,hubAll,hubMerge,hubSort,hubScore,hubExam,hubIcs}")();
  const { EXAMS } = new Function(readFileSync(new URL("../docs/lessons.js", import.meta.url), "utf8") + ";return {EXAMS}")();
  assert.deepEqual(Object.keys(H.TOPSCORE).sort(), EXAMS.map(e => e.id).sort());
  for (const p of H.PROGRAMMES) { assert.ok(p.name && p.place && p.what && p.when, p.id); assert.ok(p.url.startsWith("https://") && H.webLink(p.url), p.url); }
  assert.equal(H.webLink("javascript:alert(1)"), ""); assert.equal(H.webLink("data:text/html,x"), ""); assert.equal(H.webLink(" www.daad.de/a "), "https://www.daad.de/a"); assert.equal(H.webLink("hello"), "");
  const x = H.hubClean({ t: 1, name: " A ", due: "2027-02-30", exam: "constructor", need: "6.5", url: "javascript:1", stage: "zz", papers: { cv: true, evil: 1 }, extra: 1 });
  assert.deepEqual(x, { t: 1, name: "A", place: "", due: "", exam: "ielts", need: 6.5, url: "", note: "", stage: "plan", papers: { cv: 1 } });
  assert.equal(H.hubClean({ t: 1, name: "" }), null); assert.equal(H.hubClean({ name: "x" }), null); assert.equal(H.hubClean({ t: 1, name: "x", need: 10 }).need, 0); assert.deepEqual(Object.keys(H.hubAll({ s1: x, "__bad": x, s2: null })), ["s1"]); assert.deepEqual(H.hubAll([1]), {});
  const gone = H.hubMerge({ s1: x }, { s1: { gone: 1, t: 2 } }); assert.ok(gone.s1.gone); assert.ok(H.hubMerge(gone, { s1: x }).s1.gone); assert.equal(H.hubSort(gone).length, 0);
  const mk = (name, due, stage) => ({ ...x, name, due, stage }); assert.deepEqual(H.hubSort({ a: mk("a", "", "plan"), b: mk("b", "2027-05-01", "plan"), c: mk("c", "2027-01-01", "sent"), d: mk("d", "2027-02-01", "plan") }).map(e => e[0]), ["d", "b", "a", "c"]); assert.deepEqual(H.hubSort({ a: mk("a", "", "plan"), b: mk("b", "2027-05-01", "plan"), d: mk("d", "2027-02-01", "plan") }, "2027-03-01").map(e => e[0]), ["b", "a", "d"]);
  const s = (exam, need, last) => H.hubScore({ exam, need }, last); assert.equal(s("ielts", 0, 6).k, "none"); assert.equal(s("toefl", 90, 5).k, "old"); assert.equal(s("pte", 60).k, "other"); assert.equal(s("ielts", 7, null).k, "untested"); assert.equal(s("ielts", 6.5, 6.5).k, "ready"); assert.deepEqual(s("ielts", 7, 6.5), { k: "near", last: 6.5, gap: .5 });
  const e = (due, date, p = {}) => H.hubExam({ due, papers: p }, date, "2027-01-01"); assert.deepEqual([e("2027-03-01", "2027-03-02"), e("2027-03-01", "2027-02-20"), e("2027-03-01", "2027-02-01"), e("2027-03-01", ""), e("2026-12-01", ""), e("2027-03-01", "", { english: 1 })], ["late", "tight", "ok", "unset", "none", "done"]);
  const c = H.hubIcs("s1", { name: "Fonds, d'études; é".repeat(9), due: "2027-12-31", url: "https://a.org/" }, "20270101T000000Z"); assert.match(c, /DTSTART;VALUE=DATE:20271231\r\nDTEND;VALUE=DATE:20280101/); assert.ok(c.split("\r\n").every(l => Buffer.byteLength(l) <= 75)); assert.equal(c.split("BEGIN:VALARM").length, 3);
});

test("writing samples, slips and the self-marking questions are right", () => {
  const read = n => readFileSync(new URL(`../docs/${n}.js`, import.meta.url), "utf8"), file = read("marking");
  const R = new Function(["vocab", "lessons", "practice", "marking"].map(read).join("\n") + ";return {WRITING,SAMPLES,SLIPS,ASK,POINTS,sampleText,firstLook,selfMark}")(), text = new Function(read("i18n") + ";return UI_TEXT")();
  assert.doesNotMatch(file, /\(\?<[=!]/, "older iPhones cannot read a look-behind");
  for (const w of R.WRITING) {
    assert.deepEqual(R.SAMPLES[w.id].map(s => s.lv), ["B1", "B2"]); assert.deepEqual(R.firstLook(w.model, { min: w.words, formal: true }).slips, [], w.id);
    for (const s of R.SAMPLES[w.id]) { assert.ok(s.notes.length >= 4 && s.notes.every(n => /^[+-]./.test(n)) && s.notes.some(n => n[0] === "+") && s.notes.some(n => n[0] === "-")); for (const m of s.text.matchAll(/[{}]/g)) assert.ok(m); assert.equal(s.text.split("{").length, (s.text.match(/\{[^{}|]+\|[^{}|]+\}/g) || []).length + 1, w.id + s.lv); }
    assert.ok(R.sampleText(R.SAMPLES[w.id][1].text).split(/\s+/).length >= w.words, w.id + " B2 is long enough");
  }
  const bad = "i think informations are important. He don't like it. it is more better. We discussed about it in the other hand. I am agree, despite of a error. She explain me the the book since five years. Much people listen music and did a mistake becouse it depends of peoples. According to me you must to go.";
  const f = t => R.firstLook(t).slips.map(s => s.better), all = bad.split(/(?<=\.) /).flatMap(f);
  for (const x of ["I", "information", "doesn't", "better", "discussed", "on the other hand", "agree", "despite", "an error", "explain to me", "the", "for five years", "many people", "listen to music", "made a mistake", "because", "depends on", "people", "in my opinion", "must"]) assert.ok(all.some(y => y.toLowerCase().includes(x.toLowerCase())), x + " in " + all);
  for (const ok of ["We met at 9 a.m. in Room 2. A university is a European idea, and a one-year course is useful.", "Do what you can to help. On the other hand, it is what it is. I know that that is hard.", "I have lived here since two years ago."]) assert.deepEqual(f(ok), [], ok);
  assert.deepEqual(R.firstLook("").slips, []); assert.equal(R.firstLook("a b").n, 2); assert.deepEqual(R.firstLook("It's fine and I don't mind.", { formal: true }).short, ["It's", "don't"]);
  for (const k of ["writing", "speaking"]) for (const [n, list] of R.ASK[k]) { assert.equal(list.length, 4); for (const s of [n, ...list]) assert.ok(text.includes("\n" + s + "|"), s); }
  for (const [, , why] of R.SLIPS) assert.ok(text.includes("\n" + why + "|"), why);
  assert.equal(R.selfMark("writing", [1, 1, 1]), null); assert.equal(R.selfMark("writing", [1, null, 1, 1]), null); assert.equal(R.selfMark("speaking", [2, 2, 2]).score, 6); assert.equal(R.selfMark("writing", [2, 2, 2, 2], "ielts", true).score, 5.5);
  for (const e in R.POINTS) { let last = 0; for (let i = 0; i <= 12; i++) { const a = [0, 1, 2, 3].map(j => Math.min(3, Math.floor((i + j) / 4))), r = R.selfMark("writing", a, e); assert.ok(r.score >= last, e + i); last = r.score; } }
});
