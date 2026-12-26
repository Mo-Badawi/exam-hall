// Original artwork: Fenn the fennec fox, and the icon set. Everything is inline SVG, so it stays sharp and works offline.
function fenn(pose = "hi", size = 160) {
  const O = "#ffa62b", D = "#e8850c", C = "#fff3dc", P = "#ffb8a0", K = "#43302b";
  const eye = {
    open: x => `<ellipse cx="${x}" cy="93" rx="11" ry="13" fill="#fff"/><ellipse cx="${x + (x < 100 ? 2 : -2)}" cy="94" rx="7.5" ry="9.5" fill="${K}"/><circle cx="${x + (x < 100 ? 4.5 : .5)}" cy="90" r="3" fill="#fff"/>`,
    happy: x => `<path d="M${x - 10} 96q10-14 20 0" fill="none" stroke="${K}" stroke-width="5.5" stroke-linecap="round"/>`,
    sleep: x => `<path d="M${x - 10} 92q10 10 20 0" fill="none" stroke="${K}" stroke-width="5" stroke-linecap="round"/>`,
    up: x => `<ellipse cx="${x}" cy="93" rx="11" ry="13" fill="#fff"/><ellipse cx="${x + 3}" cy="88" rx="7" ry="8" fill="${K}"/><circle cx="${x + 5}" cy="85" r="2.6" fill="#fff"/>`
  }[{ cheer: "happy", sleep: "sleep", think: "up" }[pose] || "open"];
  const mouth = {
    cheer: `<path d="M88 116h24q0 15-12 15t-12-15z" fill="${K}"/><path d="M93 126q7-6 14 0-3 5-7 5t-7-5z" fill="#ff7a7a"/>`,
    sad: `<path d="M91 125q9-9 18 0" fill="none" stroke="${K}" stroke-width="4" stroke-linecap="round"/>`,
    think: `<path d="M94 121h12" stroke="${K}" stroke-width="4" stroke-linecap="round"/>`,
    sleep: `<path d="M95 120q5 4 10 0" fill="none" stroke="${K}" stroke-width="4" stroke-linecap="round"/>`
  }[pose] || `<path d="M88 117q6 8 12 1q6 7 12-1" fill="none" stroke="${K}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
  const arm = (d, back) => `<path d="${d}" fill="none" stroke="${back ? D : O}" stroke-width="15" stroke-linecap="round"/>`;
  const arms = {
    cheer: arm("M74 150Q54 142 46 122") + arm("M126 150Q146 142 154 122"),
    hi: arm("M75 152Q64 162 70 174") + arm("M126 150Q147 144 152 124"),
    think: arm("M75 152Q64 162 72 174") + arm("M128 154Q138 142 120 134"),
    read: "", sad: arm("M76 152Q68 164 74 178") + arm("M124 152Q132 164 126 178")
  }[pose] ?? arm("M75 152Q64 162 70 174") + arm("M125 152Q136 162 130 174");
  const book = pose === "read" ? `<path d="M100 158q-16-9-38-6v32q22-3 38 6 16-9 38-6v-32q-22-3-38 6z" fill="#1cb0f6"/><path d="M100 158q-15-8-32-6v26q18-2 32 6 14-8 32-6v-26q-17-2-32 6z" fill="#fff"/><path d="M100 158v26" stroke="#c9d6dd" stroke-width="3"/><path d="M76 160q8 0 16 4M76 168q8 0 16 4M124 160q-8 0-16 4M124 168q-8 0-16 4" stroke="#c9d6dd" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="64" cy="170" r="8" fill="${O}"/><circle cx="136" cy="170" r="8" fill="${O}"/>` : "";
  const cap = pose === "grad" ? `<path d="M100 34l50 17-50 17-50-17z" fill="#3c4a6b"/><path d="M74 60v12q26 12 52 0V60l-26 9z" fill="#2c3753"/><path d="M146 52v22" stroke="#ffc800" stroke-width="4" stroke-linecap="round"/><circle cx="146" cy="78" r="5" fill="#ffc800"/>` : "";
  const droop = pose === "sad", ear = droop
    ? `<path d="M64 84Q18 60 8 96q26 20 60 14z" fill="${O}"/><path d="M58 88Q28 76 20 95q20 10 40 7z" fill="${P}"/>`
    : `<path d="M54 92Q26 48 28 14q0-9 9-5 34 16 52 54z" fill="${O}"/><path d="M57 80Q40 50 39 26q22 14 36 40z" fill="${P}"/>`;
  return `<svg class="fenn fenn-${pose}" viewBox="0 0 200 200" width="${size}" height="${size}" aria-hidden="true">
<ellipse cx="100" cy="192" rx="50" ry="6" fill="#0002"/>
<g class="tail"><path d="M128 178q46 8 48-30 0-14-10-20 3 24-22 26-14 2-20 12z" fill="${O}"/><path d="M176 148q0-14-10-20 2 14-6 20 8 8 16 0z" fill="${C}"/></g>
<path d="M100 122q34 0 34 40 0 28-34 28t-34-28q0-40 34-40z" fill="${O}"/><path d="M100 134q19 0 19 30 0 24-19 24t-19-24q0-30 19-30z" fill="${C}"/>
<ellipse cx="80" cy="188" rx="15" ry="7" fill="${D}"/><ellipse cx="120" cy="188" rx="15" ry="7" fill="${D}"/>${arms}
<g class="head">${ear}<g transform="matrix(-1 0 0 1 200 0)">${ear}</g>
<path d="M100 48q54 0 58 46 1 14-14 24-18 20-44 20t-44-20q-15-10-14-24 4-46 58-46z" fill="${O}"/>
<path d="M100 84q8-18 28-16 24 4 24 28 0 12-12 20-16 18-40 18t-40-18q-12-8-12-20 0-24 24-28 20-2 28 16z" fill="${C}"/>
${eye(73)}${eye(127)}<ellipse cx="56" cy="113" rx="8" ry="5" fill="#ff9d8a" opacity=".55"/><ellipse cx="144" cy="113" rx="8" ry="5" fill="#ff9d8a" opacity=".55"/>
<path d="M92 104q8-5 16 0 1 5-8 10-9-5-8-10z" fill="${K}"/>${mouth}${cap}</g>${book}
${pose === "sleep" ? `<g fill="#1cb0f6" font-family="Nunito" font-weight="900"><text x="150" y="52" font-size="26">z</text><text x="168" y="32" font-size="20">z</text></g>` : ""}
${pose === "sad" ? `<path d="M66 110q-6 9 0 12 6-3 0-12z" fill="#1cb0f6"/>` : ""}</svg>`;
}

const ART = {
  // colour icons, for navigation and statistics
  home: `<path d="M16 3 2.8 14.2c-1 .9-.4 2.5.9 2.5H6V26a3 3 0 0 0 3 3h14a3 3 0 0 0 3-3v-9.3h2.3c1.3 0 1.9-1.6.9-2.5z" fill="#ffc800"/><path d="M16 3 2.8 14.2c-1 .9-.4 2.5.9 2.5h24.6c1.3 0 1.9-1.6.9-2.5z" fill="#ff4b4b"/><path d="M12 21a4 4 0 0 1 8 0v8h-8z" fill="#a5571b"/>`,
  words: `<rect x="9" y="3" width="19" height="22" rx="4" fill="#1899d6" transform="rotate(9 18 14)"/><rect x="4" y="6" width="19" height="23" rx="4" fill="#49c0f8"/><path d="M9.2 23 13.5 12l4.3 11M10.8 19.5h5.4" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`,
  grammar: `<path d="M4 11a3 3 0 0 1 3-3h4.2a3.6 3.6 0 1 1 6.6 0H22a3 3 0 0 1 3 3v3.7a3.6 3.6 0 1 1 0 6.6V26a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3z" fill="#ce82ff"/><path d="M4 23h21v3a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3z" fill="#a568cc"/>`,
  practice: `<rect x="8" y="13" width="16" height="6" fill="#afafaf"/><rect x="1.5" y="11" width="5" height="10" rx="2.2" fill="#1899d6"/><rect x="25.5" y="11" width="5" height="10" rx="2.2" fill="#1899d6"/><rect x="5" y="6" width="6.5" height="20" rx="3" fill="#49c0f8"/><rect x="20.5" y="6" width="6.5" height="20" rx="3" fill="#49c0f8"/>`,
  coach: `<path d="M7 4h18a5 5 0 0 1 5 5v9a5 5 0 0 1-5 5h-8l-6.5 5.6c-.7.6-1.5.2-1.5-.7V23H7a5 5 0 0 1-5-5V9a5 5 0 0 1 5-5z" fill="#ff86d0"/><path d="M9 11h14M9 16.5h9" stroke="#fff" stroke-width="2.8" stroke-linecap="round"/>`,
  skills: `<circle cx="16" cy="16" r="14" fill="#ff4b4b"/><circle cx="16" cy="16" r="9.5" fill="#fff"/><circle cx="16" cy="16" r="5" fill="#ff4b4b"/><path d="m16 16 9-9" stroke="#a5571b" stroke-width="2.6" stroke-linecap="round"/><path d="m24 3.5.6 4 4 .6-3.6 3.4-3.8-.6-.6-3.8z" fill="#ffc800"/>`,
  exams: `<path d="M16 5 31 12 16 19 1 12z" fill="#3b82f6"/><path d="M7 15.5V23c5 4 13 4 18 0v-7.5L16 20z" fill="#2563c9"/><path d="M28 13.5V22" stroke="#ffc800" stroke-width="2.2" stroke-linecap="round"/><circle cx="28" cy="24" r="2.5" fill="#ffc800"/>`,
  me: `<circle cx="16" cy="16" r="14" fill="#a5e3ff"/><path d="M6.5 26.2C8 21.5 11.5 20 16 20s8 1.5 9.5 6.2A14 14 0 0 1 16 30a14 14 0 0 1-9.5-3.8z" fill="#1899d6"/><circle cx="16" cy="13" r="6" fill="#1899d6"/>`,
  gear: `<path d="M13.7 3h4.6l.8 3.6 2.4 1 3.1-2 3.3 3.3-2 3.1 1 2.4 3.6.8v4.6l-3.6.8-1 2.4 2 3.1-3.3 3.3-3.1-2-2.4 1-.8 3.6h-4.6l-.8-3.6-2.4-1-3.1 2-3.3-3.3 2-3.1-1-2.4-3.6-.8v-4.6l3.6-.8 1-2.4-2-3.1 3.3-3.3 3.1 2 2.4-1z" fill="#8fa3b0" stroke="#8fa3b0" stroke-width="2" stroke-linejoin="round" transform="translate(0 -1.5)"/><circle cx="16" cy="16" r="5.6" fill="#fff"/><circle cx="16" cy="16" r="2.6" fill="#1cb0f6"/>`,
  flame: `<path d="M16.8 2c1 5 8.7 8.2 8.7 16.3A9.6 9.6 0 0 1 16 28.8a9.6 9.6 0 0 1-9.5-10.3c0-3.5 1.5-6 3-7.8.6-.7 1.5-.4 1.7.5l.6 2.3C14.5 11.5 15.2 6 15.2 2.6c0-.9 1.4-1.5 1.6-.6z" fill="#ff9600"/><path d="M16.2 14.5c.5 2.5 4.3 3.8 4.3 7.7a4.5 4.5 0 0 1-9 0c0-3.2 3-4 3.4-7.5.1-.8 1.2-.9 1.3-.2z" fill="#ffc800"/>`,
  bolt: `<path d="M18.5 2 6 17.5c-.6.8-.1 1.9.9 1.9H14l-1.7 9.3c-.2 1.2 1.2 1.8 2 .9L26 14.3c.6-.8.1-1.9-.9-1.9H18l2-9.3c.2-1.1-.8-1.9-1.5-1.1z" fill="#ffc800"/><path d="M18.5 2 6 17.5c-.6.8-.1 1.9.9 1.9H14L20 3.1c.2-1.1-.8-1.9-1.5-1.1z" fill="#ffdc4a"/>`,
  hub: `<path d="M5 3h16l6 6v20H5z" fill="#ffc800"/><path d="M21 3l6 6h-6z" fill="#e5a000"/><path d="M9 11h9M9 16h14M9 21h7" stroke="#8a5a00" stroke-width="2.4" stroke-linecap="round"/><circle cx="23" cy="23" r="7.5" fill="#58cc02"/><path d="m19.6 23.2 2.4 2.4 4.4-4.8" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`,
  medal: `<path d="m9 2 5 10M23 2l-5 10" stroke="#ff4b4b" stroke-width="6"/><circle cx="16" cy="19" r="11" fill="#ffc800"/><circle cx="16" cy="19" r="7.5" fill="#ffdc4a"/><path d="m16 14 1.5 3.2 3.5.4-2.6 2.4.7 3.5-3.1-1.8-3.1 1.8.7-3.5-2.6-2.4 3.5-.4z" fill="#e5a000"/>`,
  chest: `<path d="M3 14h26v11a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4z" fill="#d98d28"/><path d="M8 5h16a5 5 0 0 1 5 5v5H3v-5a5 5 0 0 1 5-5z" fill="#ffb84d"/><path d="M3 14h26v3H3z" fill="#a5651b"/><rect x="12.5" y="12" width="7" height="8" rx="2" fill="#ffdc4a"/><circle cx="16" cy="16" r="1.5" fill="#a5651b"/>`,
  calendar: `<rect x="3" y="5" width="26" height="24" rx="5" fill="#e8eef2"/><path d="M3 10a5 5 0 0 1 5-5h16a5 5 0 0 1 5 5v3H3z" fill="#ff4b4b"/><path d="M10 2.5v5M22 2.5v5" stroke="#a9b8c0" stroke-width="3" stroke-linecap="round"/><path d="m11 21 3.5 3.5 7-7" fill="none" stroke="#58cc02" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>`,
  target: `<circle cx="16" cy="16" r="14" fill="#58cc02"/><circle cx="16" cy="16" r="9.5" fill="#fff"/><circle cx="16" cy="16" r="5" fill="#58cc02"/>`,
  book: `<path d="M16 8c-3.5-3-8-3.5-13-3v20c5-.5 9.5 0 13 3 3.5-3 8-3.5 13-3V5c-5-.5-9.5 0-13 3z" fill="#1cb0f6"/><path d="M16 9.5c-3-2.3-6.5-3-10.5-2.8v15.6c4-.1 7.5.6 10.5 2.7 3-2.1 6.5-2.8 10.5-2.7V6.7C22.5 6.5 19 7.2 16 9.5z" fill="#fff"/><path d="M16 9.5V25" stroke="#a9d8ee" stroke-width="2"/>`,
  ears: `<path d="M5 19v-3a11 11 0 0 1 22 0v3" fill="none" stroke="#777" stroke-width="3.5"/><rect x="2" y="16" width="8" height="12" rx="4" fill="#ff9600"/><rect x="22" y="16" width="8" height="12" rx="4" fill="#ff9600"/>`,
  pen: `<path d="m6 20 14-14 6 6-14 14-8 2z" fill="#ffc800"/><path d="m20 6 2.5-2.5a3 3 0 0 1 4.2 0l1.8 1.8a3 3 0 0 1 0 4.2L26 12z" fill="#ff86d0"/><path d="m6 20 6 6-8 2z" fill="#ffe3b8"/><path d="m4.7 25 2.3 2.3L4 28z" fill="#4b4b4b"/>`,
  mouth: `<rect x="11" y="2" width="10" height="17" rx="5" fill="#ce82ff"/><path d="M6 14a10 10 0 0 0 20 0M16 24v5M11 29.5h10" fill="none" stroke="#a568cc" stroke-width="3" stroke-linecap="round"/>`,
  // plain icons, drawn in the text colour
  cog: `<path fill-rule="evenodd" d="M13.7 3h4.6l.8 3.6 2.4 1 3.1-2 3.3 3.3-2 3.1 1 2.4 3.6.8v4.6l-3.6.8-1 2.4 2 3.1-3.3 3.3-3.1-2-2.4 1-.8 3.6h-4.6l-.8-3.6-2.4-1-3.1 2-3.3-3.3 2-3.1-1-2.4-3.6-.8v-4.6l3.6-.8 1-2.4-2-3.1 3.3-3.3 3.1 2 2.4-1zM16 11.3a5.3 5.3 0 1 0 0 10.6 5.3 5.3 0 0 0 0-10.6z" transform="translate(0 -1.5)" fill="currentColor"/>`,
  next: `<path d="m12 6 10 10-10 10" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,
  star: `<path d="M16 3.5c.7 0 1.3.4 1.6 1l3 6.3 6.8 1c1.5.2 2 2 1 3l-5 4.9 1.2 6.9c.2 1.5-1.3 2.5-2.6 1.9L16 25.3l-6 3.2c-1.3.7-2.9-.4-2.6-1.9l1.2-6.9-5-4.9c-1-1-.5-2.8 1-3l6.8-1 3-6.3c.3-.6.9-1 1.6-1z" fill="currentColor"/>`,
  check: `<path d="m6 17 7 7L26 9" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`,
  cards: `<path d="M11 4h13a4 4 0 0 1 4 4v13" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" opacity=".75"/><rect x="4" y="8" width="19" height="20" rx="4" fill="currentColor"/>`,
  puzzle: `<path d="M4 12a3 3 0 0 1 3-3h4a3.7 3.7 0 1 1 7 0h4a3 3 0 0 1 3 3v3.5a3.7 3.7 0 1 1 0 7V26a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3z" fill="currentColor"/>`,
  open: `<path d="M14.5 9C11.5 6.7 7.5 6 3.5 6.2c-.6 0-1 .5-1 1V24c0 .6.5 1 1 1 4-.2 8 .5 11 2.5zM17.5 9c3-2.3 7-3 11-2.8.6 0 1 .5 1 1V24c0 .6-.5 1-1 1-4-.2-8 .5-11 2.5z" fill="currentColor"/>`,
  phones: `<path d="M6 19v-3a10 10 0 0 1 20 0v3" fill="none" stroke="currentColor" stroke-width="3.5"/><rect x="3" y="17" width="8" height="11" rx="3.5" fill="currentColor"/><rect x="21" y="17" width="8" height="11" rx="3.5" fill="currentColor"/>`,
  pencil: `<path d="M5 21 20 6l6 6-15 15-6.5 1.5z M22 4.5a2.5 2.5 0 0 1 3.5 0l2 2a2.5 2.5 0 0 1 0 3.5" fill="currentColor"/>`,
  mic: `<rect x="11" y="3" width="10" height="16" rx="5" fill="currentColor"/><path d="M6.5 15a9.5 9.5 0 0 0 19 0M16 24.5V29" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>`,
  aim: `<circle cx="16" cy="16" r="11.5" fill="none" stroke="currentColor" stroke-width="4"/><circle cx="16" cy="16" r="5" fill="currentColor"/>`,
  trophy: `<path d="M9 4h14v9a7 7 0 0 1-14 0z" fill="currentColor"/><path d="M9 7H4.5c0 5 1.5 8 5.5 8.5M23 7h4.5c0 5-1.5 8-5.5 8.5" fill="none" stroke="currentColor" stroke-width="2.8"/><path d="M14 19h4v5h3.5a1.5 1.5 0 0 1 1.5 1.5V28H9v-2.5A1.5 1.5 0 0 1 10.5 24H14z" fill="currentColor"/>`,
  sound: `<path d="M4 12.5h5L16 6v20l-7-6.5H4a1.5 1.5 0 0 1-1.5-1.5v-4A1.5 1.5 0 0 1 4 12.5z" fill="currentColor"/><path d="M20.5 11.5a6.5 6.5 0 0 1 0 9M24.5 7.5a12 12 0 0 1 0 17" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>`,
  slow: `<path d="M3 21c0-7 4.5-11.5 10-11.5S23 14 23 21z" fill="currentColor"/><circle cx="26.5" cy="17" r="3.8" fill="currentColor"/><path d="M8 24.5v1M18 24.5v1" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><path d="M3 21h22" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M9 17l4-4 4 4" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity=".8"/>`,
  close: `<path d="M7 7l18 18M25 7 7 25" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>`,
  back: `<path d="M26 16H7m8-9-9 9 9 9" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,
  sun: `<circle cx="16" cy="16" r="6.5" fill="currentColor"/><path d="M16 2.5v3.5M16 26v3.5M2.5 16H6M26 16h3.5M6.5 6.5 9 9M23 23l2.5 2.5M6.5 25.5 9 23M23 9l2.5-2.5" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>`,
  moon: `<path d="M27 19.5A12 12 0 0 1 12.5 5 12 12 0 1 0 27 19.5z" fill="currentColor"/>`,
  clock: `<circle cx="16" cy="17" r="11" fill="none" stroke="currentColor" stroke-width="3.5"/><path d="M16 11v6.5l4 2.5" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>`,
  search: `<circle cx="14" cy="14" r="8.5" fill="none" stroke="currentColor" stroke-width="4"/><path d="m21 21 7 7" stroke="currentColor" stroke-width="4.5" stroke-linecap="round"/>`
};
const ic = (n, s = 32, c = "") => `<svg class="ic ${c}${n === "back" || n === "next" ? " flip" : ""}" viewBox="0 0 32 32" width="${s}" height="${s}" aria-hidden="true">${ART[n]}</svg>`;
