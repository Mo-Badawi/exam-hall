// Three 10-minute TOEFL iBT-style mini mocks: reading, listening and sentence building. All of it is marked automatically.
const toeflMini = (n, r, l, w) => ({ id: "toefl", mini: true, test: n, name: "TOEFL iBT", u: "u1", title: "Mini mock " + n, secs: ["reading", "listening", "writing"], parts: [
  { id: "mr", sec: "reading", title: "Reading", how: ["Missing letters, a short notice and a short passage.", "You can move back and forward."], blocks: [{ secs: 300, back: true, items: r }] },
  { id: "ml", sec: "listening", title: "Listening", how: ["Four short replies and one conversation.", "Each recording starts by itself and plays once. The questions appear when it ends."], blocks: [{ secs: 180, items: l }] },
  { id: "mw", sec: "writing", title: "Build a sentence", how: ["Tap the words in the right order to complete the reply. Sometimes one word is not needed."], blocks: [{ secs: 120, back: true, items: w }] }] });
const TOEFL_MINIS = {
toeflm1: toeflMini(1, [
  cloze("Sunglasses are not only a modern fashion. Long ago, people in the Ar[ctic] made snow gog[gles] from bone o[r] wood. They h[ad] no glass, on[ly] a narrow sl[it] for each e[ye]. This kept o[ut] the bright li[ght] that comes fr[om] the snow. The idea was simple, and it worked very well."),
  read("Notice in a bicycle shop", `We repair most bicycles within two working days. If we need to order a part, we will call you first and tell you the price.
Please collect your bicycle within two weeks. After that, we charge three dollars a day to keep it.`, [
m("When will the shop call a customer?", "When a new part has to be ordered", "When two weeks have passed", "When the bicycle is ready to collect", "When the customer owes three dollars", "They call first if they need to order a part."),
m("Who has to pay three dollars a day?", "Customers who come back too late", "Customers who need the repair quickly", "Customers who rent a bicycle", "Customers who bring their own parts", "It is charged after two weeks.")], DAILY),
  read("Why onions make us cry", `An onion lying on the table is harmless. The trouble begins when it is cut. The knife breaks its cells, and substances that were kept apart suddenly meet. They react and produce a gas that rises towards the face. When it reaches the eyes, the body answers with tears to wash it away.
The gas probably exists to protect the onion. An animal that bites one is unlikely to bite another. For cooks, a sharp knife helps because it damages fewer cells, and a cold onion releases the gas more slowly.`, [
m("What causes the gas to form?", "Substances mix when cells are broken", "The onion becomes warm on the table", "Tears react with the skin of the onion", "The knife carries dirt into the onion", "Substances 'that were kept apart suddenly meet'."),
m("Why does the author mention an animal?", "To explain how the gas helps the onion", "To show that animals can cry", "To warn people about feeding their pets", "To describe how onions are spread", "An animal that bites one 'is unlikely to bite another'."),
m("Why is a sharp knife better?", "It breaks fewer cells", "It keeps the onion cold", "It cuts the onion into larger pieces", "It takes the gas away from the face", "It 'damages fewer cells'.")])], [
  reply([H, "How long have you been waiting?"], "Since about ten o'clock.", "It's two metres long.", "I'll wait for you there.", "Until next Friday.", "'How long have you been' asks for a start or a length of time."),
  reply([W, "I could use some help with these chairs."], "Sure. Where do they go?", "I used them yesterday.", "They're comfortable, aren't they?", "I'd like to sit down, too.", "It is an indirect request for help."),
  reply([H, "Is there anything good on at the cinema?"], "There's a comedy that sounds fun.", "It's on the left, near the bank.", "Yes, please turn it on.", "I'm good at it, thanks.", "He asks which films are showing."),
  reply([W, "Sorry, I didn't catch your name."], "It's Martin, with an i.", "I caught the early train.", "I'll throw it again.", "Yes, it's a nice name.", "'I didn't catch' means that she did not hear it."),
  hearing("Conversation at a museum", LCONV, [[W, "Two tickets, please. Are we still in time for the guided tour?"], [H, "It started five minutes ago, but you can join it. They're in the second room."], [W, "Is the tour extra?"], [H, "No, it's included. You'll have to leave that big backpack with me, though."], [W, "Sure. Can I take my camera out first?"], [H, "Of course."]], [
m("What does the man say about the tour?", "They can still join it", "It costs a little more", "It starts in five minutes", "It has been cancelled", "'It started five minutes ago, but you can join it.'"),
m("What must the woman leave at the desk?", "Her bag", "Her camera", "Her ticket", "Her coat", "She has to leave the big backpack.")])], [
  build("I'm going to the supermarket.", ["Could", "you", "get", "me", "some", "bread", "?"]),
  build("Why is Emma upset?", ["She", "lost", "the ring", "that", "her", "grandmother", "gave", "her", "."], ["who"]),
  build("Is the shop still open?", ["I'm not", "sure", "what time", "it", "closes", "."], ["does"]),
  build("You look tired.", ["I", "didn't", "get", "enough", "sleep", "last night", "."], ["got"])]),
toeflm2: toeflMini(2, [
  cloze("A lighthouse warns ships about dangerous rocks. In the pa[st], a keeper li[ved] in each tow[er] and lit t[he] lamp every eve[ning]. It was a lon[ely] job, and i[n] winter the kee[per] could be al[one] for weeks. To[day] almost all lighthouses work without people. Some of the old towers have become small hotels."),
  read("Email from a train company", `Dear passenger, Your train to Westford on 9 May will now leave at 14.20 instead of 13.50. Your seat number has not changed.
If the new time does not suit you, you can change your ticket for any other train on the same day, free of charge, until 8 May. To get your money back, use the form on our website.`, [
m("What has changed?", "The time of the train", "The number of the seat", "The date of the journey", "The price of the ticket", "It leaves at 14.20 instead of 13.50."),
m("What can passengers do until 8 May?", "Choose another train on 9 May for free", "Travel on any day without a ticket", "Buy a better seat at a lower price", "Ask for their money at the station", "They can change to 'any other train on the same day, free of charge'.")], DAILY),
  read("Cold nights in hot places", `In parts of the Sahara, the temperature can climb above forty degrees in the afternoon and fall close to freezing before dawn. The same dry air explains both. With hardly any cloud, the sun heats the ground without interruption during the day.
After sunset, the ground gives that heat back to the sky. Over a wet country, water vapour and clouds would act like a blanket and hold much of it near the surface. Over a desert, the blanket is missing. Sand makes things worse, because it stores heat only in its top few centimetres.`, [
m("What is the passage mainly about?", "Why desert temperatures change so much in a day", "Why the Sahara is growing every year", "How people keep warm in the desert", "How clouds are formed over wet countries", "Dry air explains both the hot day and the cold night."),
m("What does the 'blanket' refer to?", "Moisture in the air", "A layer of warm sand", "Clothes that people wear at night", "The light of the sun", "Water vapour and clouds 'would act like a blanket'."),
m("What is said about sand?", "It holds heat only near its surface", "It stays warm for most of the night", "It reflects all the light of the sun", "It is found only in hot deserts", "It stores heat 'only in its top few centimetres'.")])], [
  reply([W, "Would you like to leave a message?"], "Yes, please ask her to call me.", "I left it on the bus.", "No, I'm leaving tomorrow.", "It's a very long message.", "She answers the phone for somebody else."),
  reply([H, "I can't believe it's already December."], "I know, the year has flown by.", "It was in November, I believe.", "No, it's quite cold outside.", "I'll be ready in December.", "He is surprised at how fast time has passed."),
  reply([W, "Is it all right if I bring a friend?"], "The more, the merrier.", "He's a friend of mine.", "It's on the right.", "I brought it last time.", "The reply means that more guests are welcome."),
  reply([H, "How come you didn't take the lift?"], "I needed the exercise.", "I came by bike.", "It took about ten minutes.", "Yes, it lifts everyone.", "'How come' means 'why'."),
  hearing("Conversation between neighbours", LCONV, [[H, "Hi, Rosa. Is the hot water working in your flat?"], [G1, "No, it's been cold since last night. I called the building manager this morning."], [H, "What did he say?"], [G1, "Someone's coming at two. But they need to get into every flat, and I have to be at work by one."], [H, "I'll be here all day. You can leave your key with me."], [G1, "You're a star. Thank you."]], [
m("What is the problem?", "There is no hot water", "Rosa has lost her key", "The manager does not answer", "The lift is out of order", "It has been cold since last night."),
m("How will the man help?", "He will let the workers into Rosa's flat", "He will drive Rosa to work", "He will call the manager again", "He will repair the pipes himself", "She can leave her key with him because he will be at home.")])], [
  build("I left my umbrella on the train.", ["You", "should", "call", "the lost property", "office", "."], ["to"]),
  build("What was the hotel like?", ["It", "was", "the cheapest", "one", "that", "we", "could", "find", "."], ["cheaper"]),
  build("Are you coming with us?", ["I'd", "love", "to", "but", "I", "have", "to", "work", "."]),
  build("Has the parcel arrived?", ["It", "was", "delivered", "while", "you", "were", "out", "."], ["during"])]),
toeflm3: toeflMini(3, [
  cloze("Chess is played all over the world. The ga[me] probably be[gan] in India ab[out] fifteen hundred ye[ars] ago. From th[ere] it travelled t[o] Persia and th[en] to Europe. So[me] of the ru[les] changed on t[he] way. For example, the queen was once one of the weakest pieces on the board."),
  read("Poster in a university building", `Can you sit still for forty minutes? We need forty volunteers for a study about sleep and attention. You will wear a light cap that measures brain activity and answer simple questions on a screen.
You must be between 18 and 30 and must not drink coffee on the day of the test. You will receive fifteen dollars. Scan the code to choose a time.`, [
m("What will volunteers do?", "Answer questions while they wear a cap", "Sleep in a laboratory for one night", "Drink coffee and then take a test", "Teach other students how to relax", "They wear a cap and 'answer simple questions on a screen'."),
m("Who cannot take part?", "Someone who is 35", "Someone who is studying science", "Someone who usually sleeps well", "Someone who drank coffee last week", "Volunteers 'must be between 18 and 30'.")], DAILY),
  read("Why names are easy to forget", `In one experiment, people were shown photographs of strangers. Some were told that a man's name was Baker. Others were told that he was a baker. Later, those who had heard the job remembered it far more often than those who had heard the name, although the word was the same.
The reason is meaning. A baker makes us think of bread, warm ovens and white hats, and any of these can lead us back to the word. The name Baker is connected with nothing. This also suggests a remedy: when you meet someone new, invent a picture that joins the name to the person.`, [
m("What was the difference between the two groups?", "One heard a name and the other heard a job", "One saw photographs and the other saw only written words", "One was older than the other", "One was given more time to remember", "Some heard that the name was Baker, others that he was a baker."),
m("Why is a job easier to remember?", "It is linked to many other ideas", "It is usually a shorter word", "People find jobs more interesting than faces", "It is repeated more often in conversation", "A baker makes us think of bread, ovens and hats."),
m("What does the author advise?", "Connecting a name with an image", "Writing down every new name", "Asking people about their work first", "Repeating the name aloud several times a day", "'Invent a picture that joins the name to the person.'")])], [
  reply([H, "Have you got change for a twenty?"], "Let me check my wallet.", "I'd rather not change it.", "Yes, I'm twenty.", "It changes every year.", "He wants smaller notes or coins."),
  reply([W, "The meeting's been moved to room five."], "Thanks for letting me know.", "Is it heavy?", "At five past ten.", "I'll move it back for you.", "She gives new information."),
  reply([H, "You look as if you've had a long day."], "I have. I can't wait to get home.", "It's on Wednesday, I think.", "Yes, it's as long as mine.", "I looked at it all day.", "He thinks that the listener is tired."),
  reply([W, "Do you happen to know when the bank closes?"], "At four, unless it's Friday.", "It happened yesterday.", "Yes, I know him well.", "It's close to the station.", "It is a polite question about a time."),
  hearing("Conversation about a course", LCONV, [[W, "Are you taking the evening writing course again?"], [R1, "No, it's full. I waited too long. But I found one that meets online on Sundays."], [W, "Is it any good?"], [R1, "The first class is free, so I'll find out this weekend. The only thing is, the teacher's in Australia, so it begins at seven in the morning."], [W, "On a Sunday? You'll need a very loud alarm."]], [
m("Why isn't the man taking the evening course?", "There are no places left", "He did not like the teacher", "It has become too expensive", "He works in the evening now", "'It's full. I waited too long.'"),
m("What does the woman suggest at the end?", "The online class starts very early", "The man often misses his classes", "The free class is not worth trying", "The man should move to Australia", "He will need 'a very loud alarm' for seven on a Sunday.")])], [
  build("Do you want to go out tonight?", ["I'd", "rather", "stay", "at home", "and", "read", "."], ["prefer"]),
  build("The exam starts at nine.", ["Make sure", "you", "arrive", "before", "the doors", "close", "."], ["will"]),
  build("Where did you find this photo?", ["It", "was", "hidden", "behind", "an old", "book", "."], ["hiding"]),
  build("I've never seen snow.", ["You", "should", "visit", "us", "in", "January", "."])])
};
