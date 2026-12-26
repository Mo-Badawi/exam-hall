// The learning path and the lesson builder. No page code here, so that the tests can check every lesson.

/* ---------- the path: every topic, grammar unit, practice set, skill and task appears once ---------- */
const UNIT_NAMES = ["Education and climate", "Technology and health", "Work and society", "Research and data", "Building an argument", "Law and media", "Travel and food", "Home and family", "People and feelings", "Arts and science", "Government and money", "Academic style", "The final push"];
const PATH = (() => {
  const a = ["skill-reading", "practice-r1", "skill-listening", "practice-l1", "practice-u1", "skill-writing", "practice-r2", "practice-l2", "skill-speaking", "practice-u2", "practice-r3", "practice-l3", "practice-u3"];
  const b = [...SPEAKING.flatMap((s, i) => ["coach-" + s.id, ...(WRITING[i] ? ["coach-" + WRITING[i].id] : [])]), "practice-u4", "mock"];
  return UNIT_NAMES.map((name, i) => ({ name, nodes: ["words-" + 2 * i, "grammar-" + GRAMMAR[i].id, a[i], 2 * i + 1 < TOPICS.length ? "words-" + (2 * i + 1) : "grammar-" + GRAMMAR[13].id, b[i], "review-" + i] }));
})();
function nodeInfo(key, exam) {
  const i = key.indexOf("-"), k = i < 0 ? key : key.slice(0, i), id = key.slice(i + 1);
  if (k === "words") return { icon: "cards", type: "Words", title: TOPICS[id], href: "#lesson-w-" + id, more: "#words-" + id };
  if (k === "grammar") { const g = GRAMMAR.find(g => g.id === id); return { icon: "puzzle", type: "Grammar", title: g.title, href: "#lesson-g-" + id, more: "#grammar-" + id }; }
  if (k === "skill") { const s = SKILLS.find(s => s.id === id); return { icon: "aim", type: "Skill guide", title: s.name, href: "#skill-" + id }; }
  if (k === "coach") { const w = WRITING.find(x => x.id === id), x = w || SPEAKING.find(x => x.id === id); return { icon: w ? "pencil" : "mic", type: w ? "Writing" : "Speaking", title: x.exam, href: "#coach-" + id }; }
  if (k === "review") return { icon: "trophy", type: "Unit review", title: "Show what you know", href: "#lesson-r-" + id };
  if (k === "mock") return { icon: "star", type: "Final exam", ...({ toefl: { title: "Full TOEFL iBT mock exam", href: "#mock-toefl" }, det: { title: "Full Duolingo English Test mock exam", href: "#mock-det" } }[exam] || { title: "Full IELTS mock exam", href: "#mock" }) };
  const r = READING.find(x => x.id === id), l = LISTENING.find(x => x.id === id), x = r || l || USE.find(x => x.id === id);
  return { icon: r ? "open" : l ? "phones" : "star", type: r ? "Reading" : l ? "Listening" : "Use of English", title: x.title, href: r || l ? "#practice-" + id : "#lesson-u-" + id };
}

/* ---------- lessons ---------- */
const mixed = (a, rnd = Math.random) => { const r = a.slice(); for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
// words that mean nearly the same never appear together as answers: either they share a translation, or they are listed here
const CLOSE = "however,nevertheless|therefore,consequently,as a result,in conclusion|furthermore,moreover,in addition|crucial,vital|prevalent,widespread|significant,substantial|soar,increase|plummet,decline|empathy,sympathy|cope with,deal with|mitigate,alleviate|starvation,famine|offence,violation|reliable,credible|advocate,argue|outcome,consequence|trend,tendency|although,despite|resilient,determined|profit,revenue|astonished,overwhelmed|detrimental,devastating|slight,gradual|steady,gradual|adequate,comprehensive".split("|").map(g => g.split(","));
const sensesOf = new Map();
function senses(v) {
  if (!sensesOf.has(v)) sensesOf.set(v, new Set(["ar", "fr", "es", "tr"].flatMap(l => v[l].replace(/\([^)]*\)/g, "").replace(/[\u064b-\u0652]/g, "").split(/[,،;؛]/).map(t => l + t.trim().toLowerCase()))));
  return sensesOf.get(v);
}
const alike = (a, b) => a !== b && (CLOSE.some(g => g.includes(a.w) && g.includes(b.w)) || [...senses(a)].some(t => senses(b).has(t)));
// three wrong answers, of the same word class where possible, never with the same meaning or spelling
function others(v, lang, rnd) {
  const seen = new Set([v.w]), said = new Set([v[lang]]), out = [], ok = x => !seen.has(x.w) && !said.has(x[lang]) && !alike(v, x);
  for (const x of [...mixed(VOCAB.filter(x => x.topic === v.topic), rnd), ...mixed(VOCAB, rnd)].sort((x, y) => (y.pos === v.pos) - (x.pos === v.pos))) if (out.length < 3 && ok(x)) { out.push(x); seen.add(x.w); said.add(x[lang]); }
  return out;
}
const STEP = {
  learn: v => ({ k: "learn", v }),
  meaning: (v, l, r) => ({ k: "pick", ask: "What does this word mean?", v, word: v.w, say: v.w, tl: l, a: v[l], o: mixed([v, ...others(v, l, r)].map(x => x[l]), r), e: v.def }),
  word: (v, l, r) => ({ k: "pick", ask: "Choose the English word", v, word: v[l], wl: l, a: v.w, o: mixed([v, ...others(v, l, r)].map(x => x.w), r), e: v.ex }),
  listen: (v, l, r) => ({ k: "pick", listen: true, ask: "Tap what you hear", v, say: v.w, a: v.w, o: mixed([v, ...others(v, l, r)].map(x => x.w), r), e: v[l], el: l }),
  gap: (v, l, r) => ({ k: "pick", ask: "Complete the sentence", v, q: v.ex.replace(new RegExp("\\b" + v.w + "\\b", "i"), "______"), hint: v[l], a: v.w, o: mixed([v, ...others(v, l, r)].map(x => x.w), r), e: v.def }),
  type: (v, l) => ({ k: "type", ask: "Write this in English", v, word: v[l], wl: l, ok: [v.w, ...VOCAB.filter(x => x.w[0] === v.w[0] && alike(v, x)).map(x => x.w)], a: v.w, start: v.w[0], e: v.ex }),
  match: (vs, l, r) => ({ k: "match", ask: "Tap the matching pairs", pairs: vs.map(v => [v.w, v[l]]), left: mixed(vs.map(v => v.w), r), right: mixed(vs.map(v => v[l]), r), tl: l })
};
const inExample = v => new RegExp("\\b" + v.w + "\\b", "i").test(v.ex);
const drill = (v, i, l, r) => i % 4 === 0 ? STEP.type(v, l) : i % 4 === 1 ? STEP.listen(v, l, r) : i % 4 === 2 && inExample(v) ? STEP.gap(v, l, r) : STEP.word(v, l, r);
const pairable = vs => vs.filter((v, i) => !vs.slice(0, i).some(x => alike(x, v)));

// fresh words are taught first; when a topic is finished, the weakest words come back
function wordLesson(words, lang, isNew, rnd = Math.random) {
  const steps = [], n = words.length;
  words.forEach((v, i) => {
    if (isNew(v)) steps.push(STEP.learn(v));
    steps.push(STEP.meaning(v, lang, rnd));
    if (i % 2) steps.push(STEP.word(words[i - 1], lang, rnd));
  });
  const m = pairable(words); if (m.length > 2) steps.push(STEP.match(m.slice(0, 5), lang, rnd));
  const at = Math.floor(rnd() * 4); mixed(words, rnd).forEach((v, i) => steps.push(drill(v, i + at, lang, rnd)));
  return steps;
}
const reviewLesson = (words, lang, rnd = Math.random) => { const w = mixed(words, rnd).slice(0, 10), m = pairable(w).slice(0, 5), s = w.map((v, i) => i % 5 === 4 ? STEP.meaning(v, lang, rnd) : drill(v, i, lang, rnd)); s.splice(5, 0, STEP.match(m, lang, rnd)); return s; };
const fromQuiz = (q, ask, rnd = Math.random) => q.k === "gap" ? { k: "type", ask, q: q.q, ok: q.a, a: q.a[0], e: q.e } : { k: "pick", ask, q: q.q, a: q.o[0], o: mixed(q.o, rnd), e: q.e };
function grammarLesson(g, rnd = Math.random) {
  return [{ k: "rule", g }, ...g.qs.map(([q, o, e], i) => ({ ...fromQuiz({ k: "mc", q, o, e }, "Choose the best answer", rnd), mid: `g-${g.id}-${i}` })).toSpliced(1, 0, { mid: `g-${g.id}-x`, k: "pick", ask: "Which sentence is correct?", a: g.right, o: mixed([g.right, g.wrong], rnd), e: g.rule[0] })];
}
const useLesson = (u, rnd = Math.random) => u.qs.map((q, i) => ({ ...fromQuiz(q, u.intro, rnd), mid: `${u.id}-${i}` }));
const levelLesson = (rnd = Math.random) => LEVELTEST.map(([lv, q]) => ({ ...fromQuiz(q, "Choose the best answer", rnd), lv }));
// a level counts when at least 70% of its questions are right, and so are the levels below it
function levelFrom(results) {
  const pass = L => { const g = results.filter(x => x[0] === L); return g.filter(x => x[1]).length / g.length >= .7; };
  return !pass("A2") || !pass("B1") ? "A2" : !pass("B2") ? "B1" : !pass("C1") ? "B2" : "C1";
}
// days in a row with XP, ending today or yesterday; and the longest run ever
const dayAfter = (d, n) => { const x = new Date(d + "T12:00"); x.setDate(x.getDate() + n); return x.getFullYear() + "-" + String(x.getMonth() + 1).padStart(2, "0") + "-" + String(x.getDate()).padStart(2, "0"); };
function streaks(xp, now) {
  let n = 0, d = xp[now] ? now : dayAfter(now, -1); while (xp[d]) { n++; d = dayAfter(d, -1); }
  let best = 0; for (const k in xp) if (xp[k] && !xp[dayAfter(k, -1)]) { let c = 0, x = k; while (xp[x]) { c++; x = dayAfter(x, 1); } best = Math.max(best, c); }
  return { now: n, best };
}
