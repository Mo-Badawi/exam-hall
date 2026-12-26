// Three 10-minute Duolingo English Test-style mini mocks: reading and listening only. All of it is marked automatically.
const detMini = (n, T) => ({ id: "det", mini: true, test: n, name: "Duolingo English Test", u: "u5", title: "Mini mock " + n, secs: ["reading", "listening"], parts: [
  { id: "ms", sec: "reading", title: "Read and select", how: ["12 words, 5 seconds each.", "Decide whether each word is a real English word. The next word comes at once."], blocks: each(5, detWords(T.words)) },
  { id: "mf", sec: "reading", title: "Fill in the blanks", how: ["4 sentences, 20 seconds each.", "Complete the unfinished word in each sentence."], blocks: each(20, T.blanks.map(t => cloze(t))) },
  { id: "mc", sec: "reading", title: "Read and complete", how: ["1 text, 2 minutes.", "Fill in the missing letters. The first and last sentences are complete, so read them first."], blocks: each(120, [cloze(T.text)]) },
  { id: "mt", sec: "listening", title: "Listen and type", how: ["3 sentences, 1 minute each.", "You can play each sentence three times. Type exactly what you hear."], blocks: each(60, T.type.map((t, i) => ({ k: "type", plays: 3, lines: [[[W, H, G1][i], t]] })), { after: true }) },
  { id: "mi", sec: "listening", title: "Interactive listening", how: ["1 short conversation, 2 minutes and 40 seconds.", "Complete sentences about the situation, and then choose the best reply at each turn."], blocks: [{ secs: 160, items: detTalk(T.talk)[0].items }] }] });
const DET_MINIS = {
detm1: detMini(1, {
  words: "window *flindery polite *solvitude decrease *quinder reasonable *nestulate genius *ostentive widespread profound",
  blanks: ["I usually drink cof[fee] in the morning.", "Could you open the win[dow], please?", "The plane will la[nd] in about ten minutes.", "He was very dis[appointed] with his exam results."],
  text: "Parrots are famous because some of them can copy human speech. In t[he] wild, th[ey] live in gro[ups] and le[arn] sounds fr[om] each ot[her]. A parrot th[at] lives wi[th] people tre[ats] them as its gr[oup]. This is one reason why it tries to sound like them.",
  type: ["Our neighbour has two small dogs.", "I think we took the wrong bus.", "She has been learning English for almost three years."],
  talk: { who: "Mr Diaz", voice: R1, narrator: W, story: "You work in a bookshop on Saturdays. Next Saturday is your sister's wedding, so you need a free day. You talk to your manager, Mr Diaz.",
    gaps: [["You work in a ______.", ["bookshop", "bookstore"], "'You work in a bookshop on Saturdays.'"], ["You need a free day because of a ______.", ["wedding"], "'Next Saturday is your sister's wedding.'"]],
    turns: [
      ["Hi there. Did you want to see me?", "Yes. I'd like to ask for next Saturday off, if possible.", "Yes, I saw you on the bus this morning, but you were reading.", "I've seen it twice.", "No, I can see you from here.", "It says why you came and asks politely."],
      ["Next Saturday? That's one of our busiest days.", "I know. My sister's getting married, and Leo has offered to take my place.", "Busy people should sleep more and drink less coffee, in my opinion.", "Saturday comes after Friday.", "I'm glad that it's so quiet, then.", "It gives a good reason and a solution."],
      ["Well, if Leo can do it, that's fine with me. Congratulations to your sister!", "Thank you so much. I'll tell Leo today.", "I'm not married yet, but I'll invite you.", "Leo isn't fine today, so he went home at about ten.", "She was born in May.", "It thanks him and says what happens next."]] } }),
detm2: detMini(2, {
  words: "garden *crandish afford *imborous reduce typical *shavelry *tolvent sincere *prondle reveal inherent",
  blanks: ["My sister is ta[ller] than I am.", "We need to buy some br[ead] for breakfast.", "The film was so fun[ny] that everybody laughed.", "The scientists col[lected] samples of water from ten different lakes."],
  text: "Bridges are built in many different shapes. The sim[plest] is a fl[at] beam th[at] rests o[n] two sup[ports]. An ar[ch] is str[onger], because i[t] pushes the wei[ght] towards its en[ds]. For very long distances, engineers usually hang the road from steel cables.",
  type: ["The bank closes at half past four.", "Do you know who left this bag here?", "We decided to walk because the weather was so nice."],
  talk: { who: "Nora", voice: G1, narrator: H, story: "You bought a jacket yesterday, but at home you found a small hole in the sleeve. You go back to the shop with the receipt and speak to Nora, who works there.",
    gaps: [["You found a ______ in the jacket.", ["hole"], "'You found a small hole in the sleeve.'"], ["You bought the jacket ______.", ["yesterday"], "'You bought a jacket yesterday.'"]],
    turns: [
      ["Hello. Can I help you with anything?", "Yes, I bought this jacket yesterday, and there's a hole in the sleeve.", "Yes, you can carry these boxes for me if you have the time.", "Hello. I'm twenty years old.", "I helped somebody yesterday.", "It explains the problem."],
      ["Oh, I'm sorry about that. Do you still have the receipt?", "Yes, here it is. I paid by card.", "I'm sorry, too, but it wasn't my fault that it rained.", "I received it on my birthday.", "No, thank you. I don't need one.", "She needs proof that you bought it there."],
      ["Thank you. We don't have another one in your size, but I can order it or give you your money back.", "Could you order it, please? How long will it take?", "I'd like to order the soup and a glass of water, please.", "My size is smaller than yours.", "I gave you the money yesterday, so now I have none left.", "It chooses one of the two offers and asks a useful question."]] } }),
detm3: detMini(3, {
  words: "winter *wistrel healthy *cognivate prevent *blandour essential *threndy *mondiful gradually brief sceptical",
  blanks: ["The shoes are too sm[all] for me.", "Turn left at the tra[ffic] lights.", "She was born in a small vil[lage] near the coast.", "The government has pro[mised] to build more schools."],
  text: "Bread has been an important food for thousands of years. The ear[liest] bread w[as] flat a[nd] hard. Later, peo[ple] noticed th[at] dough bec[ame] lighter if i[t] was le[ft] in a wa[rm] place f[or] some hours. Tiny living things called yeast had filled it with gas.",
  type: ["There is a letter for you on the desk.", "He forgot to lock the door last night.", "The museum is free for students on the first Sunday of the month."],
  talk: { who: "Ben", voice: H, narrator: R1, story: "You and Ben are in the same study group. The group meets on Tuesdays, but you have just started a new job and work on Tuesday evenings. You call Ben to suggest a different day.",
    gaps: [["The study group meets on ______.", ["Tuesdays", "Tuesday"], "'The group meets on Tuesdays.'"], ["You have just started a new ______.", ["job"], "'You have just started a new job.'"]],
    turns: [
      ["Hi! Are you ready for the group tomorrow?", "That's why I'm calling. I can't come on Tuesdays any more.", "Yes, I'm ready, but I don't know who is speaking.", "Tomorrow is another day.", "The group is made of five people.", "It introduces the problem."],
      ["Oh, that's a pity. What happened?", "I've started a new job, and I work on Tuesday evenings.", "It happened on Tuesday, about ten minutes after you left.", "Nothing ever happens in this town.", "I pity him, too.", "It gives the reason."],
      ["Congratulations! Well, I'm sure we can find another day. When are you free?", "Any evening except Tuesday. Would Wednesday work for everyone?", "It's free for students, but other people have to pay five dollars.", "I found it under the sofa.", "I'll be free when I'm old and don't have to work any more.", "It answers the question and suggests a day."]] } })
};

// every TOEFL and Duolingo-style test, by the name that is saved with it
const FULL = { toefl: TOEFL, toefl2: TOEFL2, toefl3: TOEFL3, ...TOEFL_MINIS, det: DET, det2: DET2, det3: DET3, ...DET_MINIS };
for (const x of Object.values(FULL)) for (const p of x.parts) for (const [r, bs] of p.alt ? Object.entries(p.alt) : [["", p.blocks]]) bs.forEach((b, i) => { b.items = b.items.map((it, j) => ({ ...it, id: `${p.id}${r[0] || ""}-${i}-${j}` })); });
