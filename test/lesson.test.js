import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const src = ["vocab", "lessons", "practice", "mock", "lesson"].map(n => readFileSync(new URL(`../public/${n}.js`, import.meta.url), "utf8")).join("\n");
const L = new Function(src + ";return {VOCAB,TOPICS,GRAMMAR,USE,READING,LISTENING,WRITING,SPEAKING,SKILLS,LANGS,LEVELTEST,PATH,nodeInfo,wordLesson,reviewLesson,grammarLesson,useLesson,levelLesson,levelFrom,streaks}")();

function check(steps, name) {
  for (const s of steps) {
    if (s.k === "pick") {
      assert.ok(s.o.includes(s.a), `${name}: answer missing for ${s.a}`);
      assert.equal(new Set(s.o).size, s.o.length, `${name}: repeated option in ${s.o}`);
      assert.ok(s.o.length >= 2);
      if (s.v) assert.equal(s.o.length, 4, `${name}: ${s.v.w}`);
      if (s.hint) assert.ok(s.q.includes("______"), s.v.w);
    }
    if (s.k === "type") assert.ok(s.ok.length && s.ok.every(Boolean));
    if (s.k === "match") { assert.ok(s.pairs.length > 2); assert.equal(new Set(s.right).size, s.right.length); }
  }
}

test("the path holds every topic, grammar unit, set, skill and task exactly once", () => {
  const all = L.PATH.flatMap(u => u.nodes);
  assert.equal(new Set(all).size, all.length);
  const want = [...L.TOPICS.map((_, i) => "words-" + i), ...L.GRAMMAR.map(g => "grammar-" + g.id), ...L.SKILLS.map(s => "skill-" + s.id), ...[...L.READING, ...L.LISTENING, ...L.USE].map(x => "practice-" + x.id), ...[...L.WRITING, ...L.SPEAKING].map(x => "coach-" + x.id), "mock", ...L.PATH.map((_, i) => "review-" + i)];
  assert.deepEqual([...all].sort(), want.sort());
  for (const k of all) { const n = L.nodeInfo(k); assert.ok(n.title && n.href && n.icon, k); }
});

test("every word lesson is answerable in every language", () => {
  for (const lang of Object.keys(L.LANGS)) for (let t = 0; t < L.TOPICS.length; t++) {
    const words = L.VOCAB.filter(v => v.topic === t);
    for (let i = 0; i < words.length; i += 5) check(L.wordLesson(words.slice(i, i + 5), lang, () => true), L.TOPICS[t]);
    check(L.reviewLesson(words, lang), "review " + L.TOPICS[t]);
  }
});

test("grammar, use of English and level lessons are answerable", () => {
  for (const g of L.GRAMMAR) check(L.grammarLesson(g), g.id);
  for (const u of L.USE) check(L.useLesson(u), u.id);
  check(L.levelLesson(), "level");
  assert.equal(L.levelFrom(L.LEVELTEST.map(([l]) => [l, true])), "C1");
  assert.equal(L.levelFrom(L.LEVELTEST.map(([l]) => [l, l === "A2" || l === "B1"])), "B1");
  assert.equal(L.levelFrom(L.LEVELTEST.map(([l]) => [l, false])), "A2");
});

test("streaks count days in a row", () => {
  const xp = { "2026-12-30": 10, "2026-12-31": 5, "2027-01-01": 20, "2026-12-01": 9 };
  assert.deepEqual(L.streaks(xp, "2027-01-01"), { now: 3, best: 3 });
  assert.deepEqual(L.streaks(xp, "2027-01-02"), { now: 3, best: 3 });
  assert.deepEqual(L.streaks(xp, "2027-01-03"), { now: 0, best: 3 });
});
