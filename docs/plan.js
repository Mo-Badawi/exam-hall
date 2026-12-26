// The mistakes notebook and the daily plan. No page code here, so that the tests can check both.

/* ---------- every question that can come back, by id ---------- */
let bankMap = null;
const testKey = v => "ielts" + (v == null || +v === 1 ? "" : v); // Test 1 is the oldest, so its questions have no number
function bank() {
  if (bankMap) return bankMap; const B = bankMap = new Map();
  const add = (id, tag, href, src, step) => B.set(id, { tag, href, src, step: (rnd = Math.random) => ({ ...step(rnd), mid: id }) });
  const four = (a, list, rnd) => mixed([a, ...mixed(list.filter(x => x !== a), rnd).slice(0, 3)], rnd);
  const plain = (q, ask, ctx, opts) => rnd => ({ ...(q.k === "gap" ? { k: "type", ask: "Complete the sentence", q: q.q, ok: q.a, a: q.a[0], e: q.e }
    : { k: "pick", ask, q: q.q, a: q.k === "mc" ? q.o[0] : q.a, o: q.k === "mc" ? mixed(q.o, rnd) : q.k === "sel" ? four(q.a, opts, rnd) : q.o || ["True", "False", "Not Given"], e: q.e }), ctx });
  const tagOf = (q, ear) => ear ? ["Listening questions", "#skill-listening"] : q.k === "tf" ? ["True, False, Not Given", "#skill-reading"] : ["Reading questions", "#skill-reading"];
  for (const g of GRAMMAR) {
    g.qs.forEach(([q, o, e], i) => add(`g-${g.id}-${i}`, g.title, "#grammar-" + g.id, "Grammar", plain({ k: "mc", q, o, e }, "Choose the best answer")));
    add(`g-${g.id}-x`, g.title, "#grammar-" + g.id, "Grammar", rnd => ({ k: "pick", ask: "Which sentence is correct?", a: g.right, o: mixed([g.right, g.wrong], rnd), e: g.rule[0] }));
  }
  for (const u of USE) u.qs.forEach((q, i) => add(`${u.id}-${i}`, u.title, "#lesson-u-" + u.id, "Use of English", rnd => fromQuiz(q, u.intro, rnd)));
  for (const [list, ear] of [[READING, false], [LISTENING, true]]) for (const x of list) x.qs.forEach((q, i) => add(`${x.id}-${i}`, ...tagOf(q, ear), x.title, plain(q, "Choose the best answer", ear ? { lines: x.lines } : { text: x.text })));
  for (const [v, M] of Object.entries(IELTS)) for (const s of ["listening", "reading"]) {
    let n = 0; for (const p of M[s].parts) for (const g of p.groups) for (const q of g.qs)
      add(`${testKey(v)}-${s}-${n++}`, ...tagOf(q, s === "listening"), M.mini ? "IELTS mini mock" : "IELTS mock exam", plain(q, q.k === "mc" ? "Choose the best answer" : g.t, p.lines ? { lines: p.lines } : { text: p.text.map((t, i) => p.letters ? "ABCDEFG"[i] + ". " + t : t) }, g.opts));
  }
  for (const [ex, f] of Object.entries(FULL)) for (const p of f.parts) for (const bs of p.alt ? Object.values(p.alt) : [p.blocks]) for (const it of bs.flatMap(b => b.items)) {
    const src = f.id === "det" ? f.mini ? "Duolingo mini mock" : "Duolingo mock exam" : f.mini ? "TOEFL mini mock" : "TOEFL mock exam", put = (i, tag, href, step) => add(`${ex}-${it.id}-${i}`, tag, href, src, step);
    if (it.qs) it.qs.forEach((q, i) => put(i, ...tagOf(q, !!it.lines), plain(q, "Choose the best answer", it.lines ? { lines: it.lines } : it.text && { text: it.text })));
    else if (it.k === "ctw") blanks(it.t).forEach((good, i) => { const head = [...it.t.matchAll(/([A-Za-z]*)\[/g)][i][1]; put(i, "Missing letters", "#skill-reading", () => ({ k: "type", ask: "Write the complete word", q: oneGap(it.t, /\[([^\]]+)\]/g, "/", i), ok: good.flatMap(g => [head + g, g]), a: head + good[0], e: "" })); });
    else if (it.k === "drop") choices(it.t).forEach((o, i) => put(i, "Word choice", "#words", rnd => ({ k: "pick", ask: "Choose the best word", q: oneGap(it.t, /\{([^}]+)\}/g, "|", i), a: o[0], o: mixed(o, rnd), e: "" })));
    else if (it.k === "real") put(0, "Real and invented words", "#words", () => ({ k: "pick", ask: "Is this a real English word?", word: it.w, a: it.real ? "Yes" : "No", o: ["Yes", "No"], e: "" }));
    else if (it.k === "spot") put(0, "Reading questions", "#skill-reading", rnd => ({ k: "pick", ask: "Find the sentence", q: it.q, a: it.a, o: four(it.a, it.text.flatMap(sentencesOf), rnd), e: it.e }));
    else if (it.k === "build") put(0, "Sentence building", "#grammar", () => { const end = it.a[0].find(w => /^[.?!]$/.test(w)) || "."; const ok = it.a.map(a => a.filter(w => !/^[.?!]$/.test(w)).join(" ")); return { k: "type", ask: it.extra.length ? "Write the words in the right order. One is not needed." : "Write the words in the right order", q: `${it.ctx} → ${chipsOf(it).join(" / ")}`, ok: ok.flatMap(t => [t, t + end, t + " " + end]), a: ok[0][0].toUpperCase() + ok[0].slice(1) + end, e: "" }; });
    else if (it.k === "type") put(0, "Dictation", "#skill-listening", () => ({ k: "type", listen: true, ask: "Type what you hear", say: it.lines[0][1], ok: [it.lines[0][1], it.lines[0][1].replace(/[?!]/g, "")], a: it.lines[0][1], e: "" }));
  }
  return B;
}
// the sentence around one gap, with the other gaps filled in
function oneGap(t, re, sep, i) {
  let n = 0; const full = t.replace(re, (_, g) => n++ === i ? "______" : g.split(sep)[0]);
  return (full.match(/[^.?!]+[.?!]*\s*/g) || [full]).find(s => s.includes("______")).trim();
}

/* ---------- the notebook: a mistake leaves after three right answers on different days ---------- */
const FIXED = 3, isOpen = m => m.b < FIXED;
function noted(old, ok, now, t) {
  if (!ok) return { n: (old?.n || 0) + 1, b: 0, d: now, t };
  if (!old || !isOpen(old) || old.d > now) return old; const b = old.b + 1;
  return { ...old, b, d: dayAfter(now, [0, 2, 7, 0][b]), t };
}
const dueMistakes = (miss, now) => Object.keys(miss).filter(k => isOpen(miss[k]) && miss[k].d <= now).sort((a, b) => miss[b].n - miss[a].n || miss[a].t - miss[b].t);
// answered questions of one part of a TOEFL or Duolingo-style exam: [id, right or not]. Empty answers are not mistakes to learn from
function examNotes(ex, items, answer) {
  const out = []; for (const it of items) {
    const a = answer(it); if (a == null) continue; const put = (i, v, ok) => { if (String(v ?? "").trim()) out.push([`${ex}-${it.id}-${i}`, ok]); };
    if (it.qs) it.qs.forEach((q, i) => put(i, a[i], q.k === "mc" ? a[i] === q.o[0] : sameText(a[i], q.a)));
    else if (it.k === "ctw") blanks(it.t).forEach((b, i) => put(i, a[i], sameText(a[i], b)));
    else if (it.k === "drop") choices(it.t).forEach((o, i) => put(i, a[i], a[i] === o[0]));
    else if (["real", "spot", "build", "type"].includes(it.k)) put(0, a, scoreItem(it, a)[0] === 1);
  }
  return out;
}

/* ---------- the daily plan ---------- */
const daysTo = (a, b) => Math.round((new Date(b + "T12:00") - new Date(a + "T12:00")) / 864e5);
const PHASES = [["Foundations", .35], ["Exam skills", .35], ["Timed practice", .2], ["Final review", .1]];
// the four phases between the first day of the plan and the exam, and the one that today is in
function phasesOf(from, date, now) {
  const all = Math.max(1, daysTo(from, date)), gone = Math.max(0, daysTo(from, now)); let start = 0;
  const list = PHASES.map(([name, share], i) => { const n = i === 3 ? all - start : Math.min(all - start, Math.max(all > 3 ? 1 : 0, Math.round(all * share))), p = { name, days: n, start }; start += n; return p; });
  let at = 3; while (at > 0 && (gone < list[at].start || !list[at].days)) at--; return { list, at, reviewIn: Math.max(0, list[3].start - gone) };
}
const GOAL_MIN = { 20: 10, 50: 20, 80: 35, 120: 50 };
function minutesOf(key) {
  const [k, id] = [key.split("-")[0], key.slice(key.indexOf("-") + 1)];
  if (k === "coach") return WRITING.find(w => w.id === id)?.min || 5; if (k === "practice") return READING.find(r => r.id === id)?.min || (LISTENING.some(l => l.id === id) ? 8 : 5);
  return { grammar: 4, skill: 6 }[k] || 5;
}
const skillOf = key => key.startsWith("skill-") ? key.slice(6) : /^practice-r/.test(key) ? "reading" : /^practice-l/.test(key) ? "listening" : /^coach-w/.test(key) ? "writing" : /^coach-s/.test(key) ? "speaking" : "";
function weakest(h) { const s = ["reading", "listening", "writing", "speaking"].filter(k => h?.[k] != null).sort((a, b) => h[a] - h[b]); return s.length > 1 && h[s[0]] < h[s[s.length - 1]] ? s[0] : ""; }
/* f: now, date, from, goal, progress(key) 0-1, due and miss (counts), weak skill, mock {href, on, last}, shadow {last}, again (a practice set to repeat)
   gives { tasks: [{ h: address, k: kind, x: times, m: minutes, key, n, weak }], need: minutes a day to finish the path in time } */
function planDay(f) {
  const left = f.date ? daysTo(f.now, f.date) : null, ph = left > 0 ? phasesOf(f.from, f.date, f.now) : null, at = ph ? ph.at : 0, tasks = [], budget = GOAL_MIN[f.goal] || 20;
  if (left !== null && left < 1) return { tasks, need: 0 };
  const spent = () => tasks.reduce((n, t) => n + t.m, 0);
  if (f.due) tasks.push({ h: "#lesson-due", k: "due", x: 1, m: 5, n: Math.min(10, f.due) });
  if (f.miss) tasks.push({ h: "#lesson-miss", k: "miss", x: 1, m: 5, n: Math.min(10, f.miss) });
  const nodes = PATH.flatMap((u, i) => u.nodes.filter(k => k !== "mock").map(k => [k, i])).filter(([k]) => f.progress(k) < 1);
  const lessons = nodes.filter(([k]) => k.startsWith("words-")).flatMap(([k]) => Array(Math.max(1, Math.round(4 * (1 - f.progress(k))))).fill(k));
  let other = nodes.filter(([k, i]) => !k.startsWith("words-") && (!k.startsWith("review-") || PATH[i].nodes.every(n => !n.startsWith("words-") || f.progress(n) >= 1))).map(([k]) => k);
  // 10 more minutes a day go to word reviews and old mistakes, and one day in ten to a mock exam
  const need = ph && nodes.length ? 10 + Math.ceil((lessons.length * 5 + nodes.filter(([k]) => !k.startsWith("words-")).reduce((n, [k]) => n + minutesOf(k), 0)) / Math.max(1, ph.reviewIn * .9)) : 0;
  const since = f.mock.last ? daysTo(f.mock.last, f.now) : 999, done = !nodes.length;
  if (f.mock.on || since >= 7 && (at === 2 || at === 3 && left > 3) || !ph && done && since >= 14 || at < 2 && ph && done && since >= 7) tasks.push({ h: f.mock.href, k: "mock", x: 1, m: 30 });
  // a mini mock once a week, before the weekly full exams begin
  if (f.mini && !tasks.some(t => t.k === "mock") && (f.mini.on || ph && at === 1 && (!f.mini.last || daysTo(f.mini.last, f.now) >= 7))) tasks.push({ h: f.mini.href || "#mini", k: "mini", x: 1, m: 10 });
  // speaking after the voice, every third day, when there is room for it
  if (f.shadow && !tasks.some(t => t.k === "mock" || t.k === "mini") && spent() + 5 < budget && (!f.shadow.last || daysTo(f.shadow.last, f.now) >= 3)) tasks.push({ h: "#shadow", k: "shadow", x: 1, m: 5 });
  // the last phase is for review, with one unfinished lesson or two unit reviews a day at most
  const late = at === 3; if (!late || !done) {
    const max = Math.min(Math.max(budget, need), budget * 1.5), words = late && left < 3 ? [] : lessons.slice(); if (late && left < 3) other = other.filter(k => k.startsWith("review-")); let turn = Math.abs(daysTo("2026-01-01", f.now)) % 2, added = 0;
    if (f.weak) { const w = other.find(k => skillOf(k) === f.weak); if (w) other = [w, ...other.filter(k => k !== w)]; }
    while (words.length || other.length) {
      const q = turn++ % 2 && other.length || !words.length ? other : words, key = q.shift(), m = minutesOf(key); if (late && added >= (key.startsWith("review-") ? 2 : 1) || added && spent() + m > max + 4 || !added && tasks.some(t => t.k === "mock")) break;
      const same = tasks.find(t => t.key === key); if (same) { same.x++; same.m += m; } else tasks.push({ h: nodeInfo(key).href, k: "path", key, x: 1, m, ...(f.weak && skillOf(key) === f.weak ? { weak: 1 } : {}) }); added++;
    }
    if (done && !late && f.again && !tasks.some(t => t.k === "mock")) tasks.push({ h: nodeInfo(f.again).href, k: "path", key: f.again, x: 1, m: minutesOf(f.again) });
  }
  if (tasks.length < 2) tasks.push({ h: "#lesson-quiz", k: "quiz", x: 1, m: 5 });
  return { tasks, need };
}
