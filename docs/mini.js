// Three 10-minute mini mocks: one short recording and one short passage each. Original material, in the same shape as mock.js.
const mini = (n, listening, reading) => ({ mini: true, title: "Mini mock " + n, listening: { min: 4, parts: [listening] }, reading: { min: 6, parts: [reading] } });
const MINIS = {
m1: mini(1,
{ title:"Recording. A lost suitcase", intro:"You will hear a woman reporting a lost suitcase at a railway station.", lines:[
[H,"Lost property. Can I help you?"],
[W,"I hope so. I left my suitcase on a train this morning."],
[H,"I'm sorry to hear that. Which train was it?"],
[W,"The one from Bristol. It was supposed to arrive at ten fifteen, but we were late, so it was nearly ten forty when I got off."],
[H,"I'll write down the timetable time, ten fifteen, because that's how we search. What does the case look like?"],
[W,"It's quite small. People always say it's black, but really it's dark green."],
[H,"Dark green. Is there anything that would help us to recognise it?"],
[W,"Yes, I tied a yellow ribbon to the handle, so that I could find it at the airport."],
[H,"Good idea. And what was inside?"],
[W,"Mostly clothes. The only valuable thing is a camera. It belongs to my brother, so I'd really like it back."],
[H,"I understand. Where on the train did you leave it?"],
[W,"I couldn't lift it onto the shelf, so I put it behind my seat. That's why I forgot it."],
[H,"Right. Cleaners check every train at the end of the day. If they find it, we'll send you a text message. We don't phone any more."],
[W,"Thank you. And how much will I have to pay to get it back?"],
[H,"There's a charge of six pounds. It's free if you come on the same day, but it won't be here before tomorrow, I'm afraid."]],
groups:[{t:"Complete the form. Write ONE WORD AND/OR A NUMBER for each answer.", qs:[
gap("Train from: ______",["bristol"],"'The one from Bristol.'"),
gap("Colour of case: dark ______",["green"],"'People always say it's black, but really it's dark green.'"),
gap("Tied to the handle: a yellow ______",["ribbon"],"'I tied a yellow ribbon to the handle.'"),
gap("Valuable item inside: a ______",["camera"],"'The only valuable thing is a camera.'"),
gap("Left behind her ______",["seat"],"'I put it behind my seat.'"),
gap("Charge: £______",["6","six"],"'There's a charge of six pounds.'")]}],
gloss:gl(`suitcase|حقيبة سفر|valise|maleta|bavul
recognise|يتعرّف على|reconnaître|reconocer|tanımak
ribbon|شريط|ruban|cinta|kurdele
valuable|ثمين|précieux|valioso|değerli
charge|رسم، تكلفة|frais|cargo, tarifa|ücret`)},
{ title:"Passage. Lines in the sand", intro:"You have 6 minutes for this passage and its questions.", text:[
"The black and white lines printed on almost everything we buy began with a drawing on a beach. In 1948 Bernard Silver, a graduate student in Philadelphia, overheard the owner of a chain of food shops asking a university dean for a way to record products automatically at the till. The dean was not interested, but Silver was, and he told his friend Norman Joseph Woodland. Woodland became so absorbed by the problem that he left his position and moved to his grandfather's flat in Florida to think about it.",
"The only code he knew was Morse code, which he had learned as a boy. Sitting on the beach one day, he drew a few dots and dashes in the sand and then pulled his fingers downwards, turning them into thin and thick lines. That was the idea. He and Silver obtained a patent in 1952, although their version had circles instead of straight lines, so that it could be read from any direction.",
"Then very little happened. A scanner needed a powerful light and a computer, and in the 1950s the first was too hot and the second was the size of a room. Only when lasers and small computers became available did shops show serious interest. In 1973 the American food industry chose a standard design, developed at IBM by George Laurer, who returned to straight lines because printed circles tended to smear. On 26 June 1974, in a supermarket in Troy, Ohio, a packet of chewing gum became the first product to be sold with it.",
"Silver did not live to see that day; he had died in 1963. Nor did either man become rich, since the patent had been sold years earlier for 15,000 dollars and had run out before the system was used."],
groups:[{t:"Do the statements agree with the passage? Choose True, False or Not Given.", qs:[
tf("The university dean asked Silver to solve the shop owner's problem.","False","Paragraph 1: 'The dean was not interested, but Silver was.'"),
tf("Woodland had known Morse code since childhood.","True","Paragraph 2: 'which he had learned as a boy'."),
tf("Shoppers disliked the code when it was introduced.","Not Given","The passage does not say what shoppers thought.")]},
{t:"Complete the notes. Choose ONE WORD ONLY from the passage for each answer.", qs:[
gap("The first version used ______ and not straight lines.",["circles"],"Paragraph 2."),
gap("Shops became interested when small computers and ______ were available.",["lasers"],"Paragraph 3."),
gap("The first item sold with the code was a packet of chewing ______.",["gum"],"Paragraph 3.")]}],
gloss:gl(`overhear|يسمع مصادفةً|entendre par hasard|oír por casualidad|kulak misafiri olmak
till|صندوق الدفع|caisse|caja|kasa
absorbed|منهمك|absorbé|absorto|dalmış
scanner|ماسح ضوئي|scanner|escáner|tarayıcı
smear|يتلطّخ|baver, s'étaler|correrse, emborronarse|bulaşmak, dağılmak`)}),
m2: mini(2,
{ title:"Recording. Working at a summer festival", intro:"You will hear a manager talking to people who will work at a music festival.", lines:[
[G1,"Hello, everyone, and thanks for coming. I'm Tessa, and I'm in charge of the staff at this year's festival. I'll be quick, because I know that some of you have a bus to catch."],
[G1,"Last year most of our staff sold tickets at the gates. This year all the tickets are sold online, so we don't need anyone for that. And we've hired a company to do the cleaning. What we need you for is helping people to find their way. You'll be standing at a sign, answering questions."],
[G1,"The festival lasts from Friday to Sunday. You'll all work two days out of the three. You can choose which ones, but Saturday is by far the busiest, so everybody has to work on Saturday."],
[G1,"We'll give you a T-shirt and a hat. We'll also give you lunch, but not dinner. What you must bring is a phone with a full battery, because we send all our instructions by message."],
[G1,"If somebody feels ill, don't try to treat them yourself, and don't leave them alone. Stay where you are and call the medical team. They'll reach you in under three minutes."],
[G1,"And now the question you all want to ask. You'll be paid at the end of the month, not on the day. However, when your work is finished, you're free to stay and watch the music, and you can bring one friend with you, for nothing."],
[G1,"One last thing. Before you go home today, please collect your name badge from the desk. You can't get through the gate without it."]],
groups:[{t:"Choose the correct answer.", qs:[
mc("What will the staff do this year?",["Give people directions","Sell tickets at the gates","Keep the site clean","Look after the musicians"],"'What we need you for is helping people to find their way.'"),
mc("Which day must everybody work?",["Saturday","Friday","Sunday","Monday"],"'Everybody has to work on Saturday.'"),
mc("What do staff need to bring?",["A charged phone","Their own lunch","A hat","A white T-shirt"],"'A phone with a full battery.'"),
mc("If someone is ill, staff should",["stay there and call for help","take the person to the medical tent","treat the person themselves","go and find a doctor"],"'Stay where you are and call the medical team.'"),
mc("What extra benefit do the staff get?",["A free ticket for a friend","Payment on the same day as the work","A free dinner","A meeting with the bands"],"'You can bring one friend with you, for nothing.'"),
mc("What should they do before they leave today?",["Collect a badge","Choose a T-shirt","Sign a contract","Pay for the bus"],"'Please collect your name badge from the desk.'")]}],
gloss:gl(`in charge of|مسؤول عن|responsable de|a cargo de|-den sorumlu
hire|يوظّف|engager|contratar|işe almak
instruction|تعليمات|consigne|instrucción|talimat
treat|يعالج|soigner|tratar|tedavi etmek
badge|شارة|badge|insignia, credencial|yaka kartı`)},
{ title:"Passage. Dust that feeds a forest", intro:"You have 6 minutes for this passage and its questions.", text:[
"The Amazon rainforest and the Sahara Desert seem to have nothing in common. One is among the wettest places on Earth, and the other is one of the driest. They lie on different continents, separated by an ocean. Yet the forest depends on the desert for something that it cannot easily find at home.",
"The problem lies in the soil. A forest as rich as the Amazon ought to grow in rich ground, but heavy rain constantly washes the nutrients away into the rivers. Most of what the trees need is recycled from dead leaves. A little is lost every year, however, and among the losses is phosphorus, without which no plant can grow.",
"The replacement arrives by air. In a part of Chad called the Bodélé Depression there was once an enormous lake. When it dried up, it left behind the remains of tiny water creatures, which are rich in phosphorus. Strong winds blow through a gap between two mountain ranges and lift this material high into the sky, and some of it is carried thousands of kilometres across the Atlantic.",
"For a long time nobody knew how much of the dust reached the forest. In 2015 a team that included scientists from NASA published an estimate based on seven years of measurements from a satellite. They calculated that about 27 million tonnes of dust fall on the Amazon in an average year, containing roughly 22,000 tonnes of phosphorus. This is almost the same as the amount that the forest is thought to lose through rain and floods.",
"The amount is not constant. It appears to be smaller after years of good rain in the region just south of the Sahara, perhaps because more plants grow there and hold the soil in place. What a wetter or drier Africa would mean for the forests of South America is a question that nobody can yet answer."],
groups:[{t:"Complete the sentences. Choose ONE WORD ONLY from the passage for each answer.", qs:[
gap("In the Amazon, nutrients are washed out of the soil by ______.",["rain"],"Paragraph 2."),
gap("Most nutrients come from dead ______.",["leaves"],"Paragraph 2."),
gap("The dust comes from a place where there was once a ______.",["lake"],"Paragraph 3.")]},
{t:"Do the statements agree with the passage? Choose True, False or Not Given.", qs:[
tf("The 2015 estimate was based on information from a satellite.","True","Paragraph 4: 'measurements from a satellite'."),
tf("The forest receives far more phosphorus from dust than it loses.","False","Paragraph 4: the two amounts are 'almost the same'."),
tf("Dust from the Sahara also helps forests in North America.","Not Given","Only the forests of South America are mentioned.")]}],
gloss:gl(`continent|قارّة|continent|continente|kıta
soil|تربة|sol|suelo|toprak
nutrient|مادّة مغذّية|nutriment|nutriente|besin maddesi
remains|بقايا|restes|restos|kalıntılar
estimate|تقدير|estimation|estimación|tahmin
constant|ثابت|constant|constante|sabit`)}),
m3: mini(3,
{ title:"Recording. Lecture: the uses of bamboo", intro:"You will hear part of a lecture about bamboo.", lines:[
[R1,"Let's turn now to bamboo. If I asked you what kind of plant it is, most of you would probably say that it's a tree. In fact, it's a grass, although some types can reach a height of thirty metres."],
[R1,"Its most famous quality is speed. The fastest types can grow by almost a metre in a single day. A tree used for building may need fifty years before it can be cut. Bamboo is ready in about five, and, because its roots stay alive, it grows again without being replanted."],
[R1,"It's also remarkably strong for its weight. In Hong Kong, for example, bamboo has traditionally been used by builders to make scaffolding, the frame that workers stand on, even for very tall buildings."],
[R1,"So why don't we use it for everything? There are two main problems. First, bamboo contains a lot of sugar, and that attracts insects. If it isn't treated, a bamboo house may last only a few years. Secondly, every piece has a slightly different shape, and that makes it hard for engineers to calculate exactly how much it'll carry."],
[R1,"One answer to the second problem is to cut the bamboo into thin strips and press them together with glue. The result is a board which looks like wood and can be made in a standard size. It's already popular for floors."],
[R1,"Is it good for the environment? On the whole, yes. But be careful with clothes that are sold as 'natural bamboo'. Turning the plant into soft cloth usually requires strong chemicals, and these can pollute rivers if a factory is careless."]],
groups:[{t:"Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer.", qs:[
gap("Bamboo is a type of ______.",["grass"],"'In fact, it's a grass.'"),
gap("It can be cut after about ______ years.",["5","five"],"A tree may need fifty years, but 'bamboo is ready in about five'."),
gap("It grows again because its ______ stay alive.",["roots"],"'Because its roots stay alive.'"),
gap("Insects are attracted by the ______ in it.",["sugar"],"'Bamboo contains a lot of sugar, and that attracts insects.'"),
gap("Strips are pressed together with ______ to make boards.",["glue"],"'Press them together with glue.'"),
gap("Making cloth from bamboo often needs strong ______.",["chemicals"],"'Usually requires strong chemicals.'")]}],
gloss:gl(`height|ارتفاع|hauteur|altura|yükseklik
root|جذر|racine|raíz|kök
scaffolding|سقالة|échafaudage|andamio|iskele
strip|شريط، شريحة|bande, lamelle|tira|şerit
glue|غراء|colle|pegamento|tutkal
pollute|يلوّث|polluer|contaminar|kirletmek`)},
{ title:"Passage. Why is yawning catching?", intro:"You have 6 minutes for this passage and its questions.", text:[
"Read this sentence, and there is a fair chance that you will yawn before the end of the page. Seeing another person yawn, hearing it, or even thinking about it can be enough to start one. Almost everybody has noticed this. Explaining it has proved much harder.",
"The oldest theory about yawning itself is that it brings more oxygen into a tired body. It sounds reasonable, and it was repeated in textbooks for years. In the 1980s, however, the American psychologist Robert Provine tested it by asking students to breathe air that contained extra oxygen, and other mixtures that contained extra carbon dioxide. Neither had any effect on how often they yawned. A more recent idea is that yawning helps to cool the brain, but it remains a matter of debate.",
"Why a yawn should spread from one person to the next is a separate question. Many researchers have connected it with empathy, the ability to share the feelings of others. In support of this, they point out that very young children, although they yawn from birth, do not usually catch yawns until they are about four, the age at which they begin to understand what other people are thinking. Some studies have also found that we catch yawns more easily from relatives and friends than from strangers.",
"Others are less sure. In a large study published in 2014, more than three hundred volunteers watched a short film of people yawning. The results showed no strong connection with empathy, tiredness or intelligence. Age had some influence, as older volunteers were less likely to yawn, but even that explained very little.",
"Catching a yawn is not limited to humans. It has been observed in chimpanzees, and one experiment suggested that dogs can catch yawns from people. If so, the habit may have developed long ago as a simple signal that helped members of a group to rest and wake at the same time."],
groups:[{t:"Choose the correct answer.", qs:[
mc("What did Robert Provine's experiment show?",["Extra oxygen did not change yawning","Tired students yawned more often than others","Yawning cools the brain","Carbon dioxide causes yawning"],"Paragraph 2: 'Neither had any effect on how often they yawned.'"),
mc("Children usually begin to catch yawns",["at about the age of four","as soon as they are born","when they start to talk to others","after they have made friends"],"Paragraph 3."),
mc("The study published in 2014 found that",["empathy had no strong effect","older people yawned the most","intelligent people yawned less","films do not make people yawn"],"Paragraph 4: 'no strong connection with empathy'.")]},
{t:"Do the statements agree with the passage? Choose True, False or Not Given.", qs:[
tf("People may start to yawn when they only think about yawning.","True","Paragraph 1: 'or even thinking about it'."),
tf("Cats catch yawns from their owners.","Not Given","Only chimpanzees and dogs are mentioned."),
tf("Scientists now agree on why people yawn.","False","Paragraph 2: the latest idea 'remains a matter of debate'.")]}],
gloss:gl(`yawn|يتثاءب|bâiller|bostezar|esnemek
theory|نظرية|théorie|teoría|teori
mixture|خليط|mélange|mezcla|karışım
debate|جدل|débat|debate|tartışma
empathy|تعاطف|empathie|empatía|empati
stranger|غريب|inconnu|desconocido|yabancı`)})
};
// every IELTS-style test, by the number that is saved with it
const IELTS = { 1: MOCK, 2: MOCK2, 3: MOCK3, ...MINIS };
