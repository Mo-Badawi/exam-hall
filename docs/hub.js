// The scholarship hub: known programmes, the document list and the rules behind the advice. No page code here, so that the tests can check it.
// Exact dates and scores change every year, so the app shows only the usual season and links to the official page. Checked in December 2026.
const PROGRAMMES = [
  { id: "turkiye", name: "Türkiye Scholarships", place: "Türkiye", what: "Bachelor's, master's and PhD. Includes a year of Turkish.", when: "Usually 10 January to 20 February", url: "https://www.turkiyeburslari.gov.tr" },
  { id: "hungary", name: "Stipendium Hungaricum", place: "Hungary", what: "Bachelor's, master's and PhD, for students from partner countries.", when: "Usually closes in the middle of January", url: "https://stipendiumhungaricum.hu" },
  { id: "erasmus", name: "Erasmus Mundus Joint Masters", place: "Europe", what: "A master's degree in two or more countries.", when: "Mostly October to January, different for each course", url: "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en" },
  { id: "daad", name: "DAAD EPOS", place: "Germany", what: "Postgraduate courses, after two years of work experience.", when: "Different for each course", url: "https://www.daad.de/epos-info" },
  { id: "chevening", name: "Chevening", place: "United Kingdom", what: "A one-year master's, after about two years of work experience.", when: "Once a year. See the official page", url: "https://www.chevening.org" },
  { id: "commonwealth", name: "Commonwealth Master's Scholarships", place: "United Kingdom", what: "A master's, for people from eligible Commonwealth countries.", when: "Once a year. See the official page", url: "https://cscuk.fcdo.gov.uk/scholarships/commonwealth-masters-scholarships/" },
  { id: "fulbright", name: "Fulbright Foreign Student Program", place: "United States", what: "Graduate study and research.", when: "Different for each country", url: "https://exchanges.state.gov/non-us/program/fulbright-foreign-student-program" },
  { id: "mext", name: "MEXT Scholarship", place: "Japan", what: "Undergraduate and research students, through the Japanese embassy.", when: "Often opens around April, different for each country", url: "https://www.studyinjapan.go.jp/en/" }
];
const PAPERS = [["passport", "Passport, valid for long enough"], ["grades", "Certificates and grades"], ["translation", "Official translations, if needed"], ["english", "English certificate"], ["cv", "CV"], ["letter", "Motivation letter"], ["refs", "Recommendation letters"], ["form", "Application form, checked twice"]];
const STAGES = [["plan", "Preparing"], ["sent", "Sent"], ["yes", "Won"], ["no", "Not this time"]];
const TOPSCORE = { ielts: 9, toefl: 120, pte: 90, det: 160, c1: 210, ote: 170, toeic: 990 };
const DATE = /^\d{4}-\d\d-\d\d$/, isDate = d => DATE.test(d) && !isNaN(new Date(d + "T12:00")) && new Date(d + "T12:00Z").toISOString().slice(0, 10) === d;
// only web links are kept, because the address ends up in a link on the page
function webLink(u) { u = String(u ?? "").trim(); if (!u) return ""; if (!/^[a-z][a-z\d+.-]*:/i.test(u)) u = "https://" + u; try { const x = new URL(u); return /^https?:$/.test(x.protocol) && x.hostname.includes(".") && x.href.length <= 500 ? x.href : ""; } catch (e) { return ""; } }
// one scholarship from the form or from a file, with only the right kind of values; a deleted one stays as { gone, t }, so that an old copy cannot bring it back
function hubClean(x) {
  if (!x || typeof x !== "object" || !Number.isFinite(x.t)) return null; if (x.gone) return { gone: 1, t: x.t };
  const s = (k, n) => typeof x[k] === "string" ? x[k].trim().slice(0, n) : "", exam = Object.hasOwn(TOPSCORE, x.exam) ? x.exam : "ielts", need = +x.need, papers = x.papers && typeof x.papers === "object" ? x.papers : {};
  const name = s("name", 80); if (!name) return null;
  return { t: x.t, name, place: s("place", 60), due: isDate(x.due) ? x.due : "", exam, need: need > 0 && need <= TOPSCORE[exam] ? need : 0, url: webLink(x.url), note: s("note", 600), stage: STAGES.some(([k]) => k === x.stage) ? x.stage : "plan", papers: Object.fromEntries(PAPERS.filter(([k]) => papers[k]).map(([k]) => [k, 1])) };
}
function hubMerge(a, b) { const out = { ...a }; for (const id in b) if (!out[id] || b[id].t >= out[id].t) out[id] = b[id]; return out; }
const HUBID = /^s[a-z0-9]{1,16}$/;
const hubAll = c => Object.fromEntries(Object.entries(c && typeof c === "object" && !Array.isArray(c) ? c : {}).filter(([id]) => HUBID.test(id)).map(([id, x]) => [id, hubClean(x)]).filter(([, x]) => x).slice(0, 100));
// what is still to do comes first, by deadline; then the ones without a date, then missed deadlines, then sent and finished ones
const hubSort = (all, now = "") => Object.entries(all).filter(([, x]) => !x.gone).sort(([, a], [, b]) => STAGES.findIndex(s => s[0] === a.stage) - STAGES.findIndex(s => s[0] === b.stage) || (a.due ? a.due < now ? "91" + a.due : a.due : "9").localeCompare(b.due ? b.due < now ? "91" + b.due : b.due : "9") || a.name.localeCompare(b.name));
// how the last mock exam compares: none (no score needed), old (TOEFL's 0-120 scale), other (no mock of this exam here), untested, ready, near
function hubScore(x, last) {
  if (!x.need) return { k: "none" }; if (x.exam === "toefl" && x.need > 6) return { k: "old" }; if (!["ielts", "toefl", "det"].includes(x.exam)) return { k: "other" };
  if (last == null) return { k: "untested" }; const gap = Math.round((x.need - last) * 10) / 10; return gap > 0 ? { k: "near", last, gap } : { k: "ready", last };
}
const dayDiff = (a, b) => Math.round((new Date(b + "T12:00") - new Date(a + "T12:00")) / 864e5);
// will the English certificate arrive in time? done, late (exam after the deadline), tight (less than two weeks for the result), ok, unset, or none
function hubExam(x, examDate, now) {
  if (x.papers.english) return "done"; if (!x.due || x.due < now) return "none"; if (!examDate || examDate < now) return "unset";
  const d = dayDiff(examDate, x.due); return d < 0 ? "late" : d < 14 ? "tight" : "ok";
}
// a calendar file with the deadline, and reminders two weeks and three days before it
function hubIcs(id, x, stamp) {
  const e = s => s.replace(/[\\;,]/g, c => "\\" + c).replace(/\s+/g, " "), next = new Date(x.due + "T12:00Z"); next.setUTCDate(next.getUTCDate() + 1); const day = s => s.replaceAll("-", "").slice(0, 8);
  const alarm = d => ["BEGIN:VALARM", "ACTION:DISPLAY", "DESCRIPTION:" + e(x.name), `TRIGGER:-P${d}D`, "END:VALARM"];
  // a line may hold at most 75 bytes, so long ones continue on the next line after a space
  const fold = l => { const out = []; let cur = "", n = 0; for (const c of l) { const k = new TextEncoder().encode(c).length; if (n + k > 73) { out.push(cur); cur = " "; n = 1; } cur += c; n += k; } return [...out, cur].join("\r\n"); };
  return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Exam Hall//EN", "BEGIN:VEVENT", `UID:${id}@exam-hall`, `DTSTAMP:${stamp}`, `DTSTART;VALUE=DATE:${day(x.due)}`, `DTEND;VALUE=DATE:${day(next.toISOString())}`, "SUMMARY:" + e(`Deadline: ${x.name}`), ...(x.url ? ["URL:" + x.url] : []), ...alarm(14), ...alarm(3), "END:VEVENT", "END:VCALENDAR", ""].map(fold).join("\r\n");
}
