// Original IELTS-style Academic mock exam. Groups hold questions; mc: first option is correct (shuffled on screen).
const yn=(q,a,e)=>({k:"tf",o:["Yes","No","Not Given"],q,a,e}), sel=(q,a,e)=>({k:"sel",q,a,e});
const H="buttery",W="airy",R1="rounded",G1="glassy";
const MOCK = {
listening:{ min:32, parts:[
{ title:"Part 1. Booking a cycling holiday", intro:"You will hear a woman phoning a company about a cycling holiday.", lines:[
[H,"Good afternoon, Lakeland Cycle Tours. Daniel speaking."],
[W,"Hello. I saw your website and I'd like to book a cycling holiday, but I have a few questions first."],
[H,"Of course. Let me open a booking form. Could I take your name?"],
[W,"Yes, it's Laura Brennick. That's B, R, E, double N, I, C, K."],
[H,"Thank you, Laura. And which tour were you interested in? We have the Coast Tour and the Valley Tour."],
[W,"I was looking at the Coast Tour, but I read that it's quite steep. I haven't cycled much recently, so I think the Valley Tour would suit me better."],
[H,"That's sensible. The Valley Tour is graded as easy. It's five days, and you cover about a hundred and thirty kilometres in total."],
[W,"A hundred and thirty. That sounds fine. When does the next one start?"],
[H,"There's one on the sixth of June, but that's full, I'm afraid. The next one with places is the twentieth of June."],
[W,"The twentieth is actually better for me, because my exams finish on the eighteenth."],
[H,"Perfect. Now, what about accommodation? On that tour you stay in small hotels, but on the third night everyone sleeps on a farm."],
[W,"On a farm? That sounds lovely. Is breakfast included?"],
[H,"Breakfast is included every day, and so is dinner. You only need to buy your own lunch."],
[W,"Good. And do I have to bring my own bicycle?"],
[H,"You can, but most people hire one of ours. It's forty-five pounds for the five days."],
[W,"I'll hire one, then. Does that include a helmet?"],
[H,"Yes, a helmet and a lock are both free. What we do ask you to bring is a good pair of gloves. People forget them, and their hands get sore."],
[W,"Gloves. Right, I'll write that down. What happens to my luggage during the day?"],
[H,"A van takes it from one hotel to the next. The only rule is that your bag mustn't weigh more than fifteen kilos."],
[W,"That's plenty. Oh, one more thing. I'm allergic to nuts. Is that a problem?"],
[H,"Not at all. I'll make a note of that: no nuts. Our cooks are used to it."],
[W,"Great. And how do I pay?"],
[H,"We ask for a deposit of eighty pounds now, and the rest two weeks before you travel."],
[W,"Fine. How did other people find you, by the way? I only discovered you by accident."],
[H,"Well, that's my last question for you, in fact. How did you hear about us?"],
[W,"I first saw a poster at my local library, and then I looked at the website."],
[H,"At the library. Excellent. I'll send you the confirmation this afternoon."]],
groups:[{t:"Complete the form. Write ONE WORD AND/OR A NUMBER for each answer.", qs:[
gap("Name: Laura ______",["brennick"],"She spells it: B, R, E, double N, I, C, K."),
gap("Tour chosen: the ______ Tour",["valley"],"She rejects the Coast Tour because it is steep."),
gap("Total distance: about ______ km",["130","one hundred and thirty","a hundred and thirty"],"'About a hundred and thirty kilometres in total.'"),
gap("Start date: ______ June",["20","20th","twentieth"],"The tour on 6 June is full."),
gap("Third night: sleep on a ______",["farm"],"'On the third night everyone sleeps on a farm.'"),
gap("Meal not included: ______",["lunch"],"'You only need to buy your own lunch.'"),
gap("Bicycle hire: £______",["45","forty-five","forty five"],"'Forty-five pounds for the five days.'"),
gap("Must bring: ______",["gloves"],"The helmet and lock are free, but customers bring gloves."),
gap("Maximum weight of bag: ______ kg",["15","fifteen"],"'Mustn't weigh more than fifteen kilos.'"),
gap("Heard about the company from a poster at the ______",["library"],"The poster came first, then the website.")]}],
gloss:gl(`steep|شديد الانحدار|raide|empinado|dik
hire|يستأجر|louer|alquilar|kiralamak
helmet|خوذة|casque|casco|kask
luggage|أمتعة|bagages|equipaje|bagaj
deposit|عربون، دفعة مقدّمة|acompte|depósito, señal|kapora
allergic|لديه حساسية|allergique|alérgico|alerjik`)},
{ title:"Part 2. Volunteering at a city farm", intro:"You will hear a manager talking to new volunteers at a city farm.", lines:[
[G1,"Good morning, everyone, and welcome to Harwell City Farm. My name's Priya and I look after our volunteers. I'll say a few words about the farm, and then I'll explain where everything is."],
[G1,"People often assume that the farm was started by the council, or by the school next door. In fact it was a group of local residents who began it, thirty years ago, because they were unhappy that this land was being used as a rubbish dump. The council now gives us a small grant, but we still belong to the community."],
[G1,"Most of our visitors used to be families with small children. They still come at weekends, of course. But the group that has grown fastest in the last two years is older people, many of whom live alone and come for the company as much as for the animals."],
[G1,"Now, your work. You might be expecting to feed the animals today. That will come, but every volunteer spends the first two weeks in the garden, because it's the best way to learn how the whole place fits together. After that you can choose."],
[G1,"One thing I must insist on. Please wear strong boots at all times. We can lend you a coat if it rains, and gloves are in the shed, but we can't provide footwear, and last year someone broke a toe."],
[G1,"Finally, if you can't come on your day, don't send an email, because nobody reads it before lunch. And please don't just tell another volunteer. Ring the office, before eight if you can."],
[G1,"Right, let me tell you where things are. We're standing at the main gate. The café is directly opposite us, on the other side of the yard. It's the building with the red door."],
[G1,"The office is beside the gate, just here on my left. You'll sign in there each morning."],
[G1,"If you want the tool shed, go past the café and you'll see it behind the greenhouse. It's hidden, so people often miss it."],
[G1,"The classroom, where we'll have our training this afternoon, is above the café. The stairs are on the outside of the building."],
[G1,"And lastly, the pond. It's at the far end of the orchard. Please don't take children there alone, because the water is deeper than it looks."],
[G1,"Any questions? No? Then let's go and find you some tools."]],
groups:[{t:"Choose the correct answer.", qs:[
mc("Who started the farm?",["Local residents","The city council","A nearby school","A group of farmers"],"'It was a group of local residents who began it.'"),
mc("Which group of visitors has grown fastest?",["Older people","Families with small children","School classes","Tourists"],"'The group that has grown fastest … is older people.'"),
mc("Where do all new volunteers work first?",["In the garden","With the animals","In the café","In the office"],"'Every volunteer spends the first two weeks in the garden.'"),
mc("What must volunteers bring themselves?",["Strong boots","A coat","Gloves","Tools"],"The farm lends coats and gloves but not footwear."),
mc("If they cannot come, volunteers should",["telephone the office","send an email","tell another volunteer","write in the sign-in book"],"'Ring the office.'")]},
{t:"Where is each place? Choose the correct location.", opts:["opposite the main gate","beside the main gate","behind the greenhouse","above the café","at the end of the orchard","next to the car park","inside the barn"], qs:[
sel("Café","opposite the main gate","'Directly opposite us', and they are standing at the main gate."),sel("Office","beside the main gate","'Beside the gate, just here on my left.'"),sel("Tool shed","behind the greenhouse","'Behind the greenhouse.'"),sel("Classroom","above the café","'Above the café.'"),sel("Pond","at the end of the orchard","'At the far end of the orchard.'")]}],
gloss:gl(`resident|ساكن، مقيم|habitant|residente|sakin
rubbish dump|مكبّ قمامة|décharge|basurero|çöplük
grant|منحة مالية|subvention|subvención|hibe
insist on|يصرّ على|insister sur|insistir en|ısrar etmek
shed|سقيفة، مخزن أدوات|abri, remise|cobertizo|baraka, kulübe
orchard|بستان|verger|huerto de frutales|meyve bahçesi`)},
{ title:"Part 3. Planning a research project", intro:"You will hear two students, Maya and Tom, discussing their project with their tutor.", lines:[
[R1,"Come in, both of you. So, how is the project on student reading habits going?"],
[W,"Quite well, Doctor Okafor. We've finished the background reading, and we wanted your advice before we collect any data."],
[R1,"Good. Tom, what struck you most in the studies you read?"],
[H,"Well, I expected them to disagree about whether students read less than before. But they nearly all agree on that. What surprised me was how few of them asked students why."],
[W,"Yes, they just count hours. That's the gap we want to fill."],
[R1,"That's a sensible aim. How will you go about it?"],
[W,"At first we planned a questionnaire, because we could reach hundreds of people. But we've changed our minds. We'd like to do interviews, with perhaps twenty students."],
[R1,"I think that's wise, since you're interested in reasons. How will you find your twenty?"],
[H,"I suggested asking our friends, because it would be quick."],
[W,"And I said that would be a mistake. They'd all be from our own department, so they'd have similar habits."],
[R1,"Maya's right, I'm afraid, Tom. You need a mixture of subjects."],
[H,"I accept that. We could put up a notice in the main library, then."],
[R1,"Hmm. But who would see a notice in a library?"],
[H,"Oh. People who already read. I see the problem."],
[W,"What about the canteen? Everybody goes there."],
[R1,"Much better. Now, how long will each interview be?"],
[W,"We thought an hour."],
[R1,"In my experience people get tired after half an hour, and then you have all that recording to type up. I'd keep it to thirty minutes."],
[H,"That's a relief, to be honest. I was worried about the typing."],
[R1,"Now, let's divide up the work. Who's going to write the interview questions?"],
[W,"I'd like to do that, if Tom doesn't mind. I did a course on it last year."],
[H,"Fine with me. I'll book the rooms, then. I know the woman in the bookings office."],
[R1,"And the ethics form? That must be approved before you speak to anyone."],
[W,"We should both do that one, shouldn't we? It needs two signatures, and we both have to understand it."],
[H,"Agreed. We'll sit down together on Monday."],
[R1,"Good. And the analysis software? Neither of you has used it."],
[H,"Could you show us, Doctor Okafor?"],
[R1,"I'm not the best person, but I'll arrange for a technician to train you. Leave that with me."],
[W,"Thank you. That's really helpful."]],
groups:[{t:"Choose the correct answer.", qs:[
mc("What surprised Tom about earlier studies?",["They rarely asked students for reasons","They disagreed with each other","They were very old","They used small samples"],"'What surprised me was how few of them asked students why.'"),
mc("Which method have the students decided to use?",["Interviews","A questionnaire","Observation","Reading diaries"],"They changed their minds about the questionnaire."),
mc("Why does Maya reject the idea of asking friends?",["They would be too similar to each other","They would not be honest","They would be too busy","They would probably ask for money"],"'All from our own department, so they'd have similar habits.'"),
mc("What is wrong with a notice in the library?",["Only people who already read would see it","It is not allowed","It would cost too much","Too many people would answer"],"Tom realises: 'People who already read.'"),
mc("Where will they probably look for participants?",["In the canteen","In the library","In their department","Online"],"The tutor calls the canteen 'much better'."),
mc("How does Tom feel about shorter interviews?",["Relieved","Disappointed","Doubtful","Annoyed"],"'That's a relief, to be honest.'")]},
{t:"Who will do each task? You may use an answer more than once.", opts:["Maya","Tom","Maya and Tom together","The tutor"], qs:[
sel("Write the interview questions","Maya","'I'd like to do that.'"),sel("Book the rooms","Tom","'I'll book the rooms, then.'"),sel("Complete the ethics form","Maya and Tom together","'We should both do that one.'"),sel("Arrange software training","The tutor","'Leave that with me.'")]}],
gloss:gl(`questionnaire|استبيان|questionnaire|cuestionario|anket formu
department|قسم|département|departamento|bölüm
canteen|مقصف، كافتيريا|cantine|comedor, cafetería|yemekhane
relief|ارتياح|soulagement|alivio|rahatlama
ethics|أخلاقيات|éthique|ética|etik
approve|يوافق على|approuver|aprobar|onaylamak`)},
{ title:"Part 4. Lecture: concrete that repairs itself", intro:"You will hear part of an engineering lecture.", lines:[
[H,"Today we're looking at the most widely used building material on Earth: concrete. It's cheap, it's strong, and it can be poured into almost any shape. But it has a serious weakness. Sooner or later, it cracks."],
[H,"A small crack isn't dangerous in itself. The danger is what gets in. Water enters the crack and reaches the steel bars inside. The steel begins to rust, and as it rusts it expands, which makes the crack wider. That's why bridges need such expensive repairs."],
[H,"There is also an environmental reason to make concrete last longer. Producing cement, which is the powder that holds concrete together, is responsible for roughly eight per cent of the world's carbon dioxide emissions. If a building lasts twice as long, we need to make less of it."],
[H,"Now, you may know that some Roman buildings are still standing after two thousand years. The Romans mixed lime with volcanic ash, much of it from the area around Naples. For a long time, engineers noticed small white lumps in Roman concrete and assumed they were a sign of careless mixing."],
[H,"Recent research suggests something more interesting. When a crack forms and water enters, those white lumps dissolve. The dissolved calcium then hardens again and fills the crack. In other words, what looked like a mistake may have been the secret of its long life."],
[H,"Modern engineers have been trying to achieve the same result in a different way: with bacteria. The bacteria used are types that survive in very harsh conditions, and they can remain asleep inside dry concrete for many years. They're added to the mixture together with their food."],
[H,"When water enters a crack, the bacteria wake up. They consume the food and, as they do so, they produce limestone, which closes the crack. In laboratory tests, cracks of up to about one millimetre have been sealed in a few weeks."],
[H,"So why isn't it used everywhere? The first obstacle, as you'd expect, is the price. It costs considerably more than ordinary concrete. Secondly, the bacteria work slowly when it's cold, so results in winter are poor. And thirdly, builders are cautious. They want evidence from real structures over several decades, not just from the laboratory."],
[H,"For that reason, the first uses are likely to be in places which are difficult to reach for repairs, and tunnels are the obvious example. If you can't easily send in a team of workers, a material that looks after itself begins to seem like good value."],
[H,"Next week we'll look at another alternative, which is building with wood."]],
groups:[{t:"Complete the notes. Write ONE WORD ONLY for each answer.", qs:[
gap("Water enters cracks and causes the ______ bars to rust.",["steel"],"'Reaches the steel bars inside.'"),
gap("Making ______ produces about 8% of carbon dioxide emissions.",["cement"],"Cement is the powder that holds concrete together."),
gap("The Romans mixed lime with volcanic ______.",["ash"],"'Lime with volcanic ash.'"),
gap("White lumps were once thought to show careless ______.",["mixing"],"'A sign of careless mixing.'"),
gap("Modern engineers add ______ to concrete.",["bacteria"],"'In a different way: with bacteria.'"),
gap("They are added together with their ______.",["food"],"'Together with their food.'"),
gap("They produce ______, which closes the crack.",["limestone"],"'They produce limestone.'"),
gap("The first obstacle is the ______.",["price","cost"],"'The first obstacle … is the price.'"),
gap("Results are poor in ______.",["winter"],"The bacteria work slowly when it is cold."),
gap("The first uses are likely to be in ______.",["tunnels"],"Tunnels are difficult to reach for repairs.")]}],
gloss:gl(`crack|شقّ|fissure|grieta|çatlak
rust|يصدأ|rouiller|oxidarse|paslanmak
expand|يتمدّد|se dilater|expandirse|genleşmek
dissolve|يذوب|se dissoudre|disolverse|çözünmek
harsh|قاسٍ|rude|duro, severo|sert, zorlu
obstacle|عائق|obstacle|obstáculo|engel
cautious|حذِر|prudent|cauteloso|temkinli`)}]},
reading:{ min:60, parts:[
{ title:"Passage 1. A light that could be seen", intro:"Spend about 20 minutes on questions 1–13.", text:[
"For most of history, sailors approaching a coast at night had little to guide them. Fires were sometimes lit on headlands, and a few great towers, such as the one at Alexandria in Egypt, became famous throughout the ancient world. But an open fire is a poor signal. It consumes huge quantities of wood or coal, it is weakened by rain and wind, and most of its light travels upwards or inland, where no ship can use it.",
"The first problem to be tackled was how to keep a tower standing at all. The Eddystone Rocks, some fourteen miles off the south-west coast of England, were feared by every captain bound for Plymouth. Henry Winstanley completed a wooden lighthouse there in 1698. He was so confident of his work that he expressed a wish to be inside it during the greatest storm there ever was. In November 1703 his wish was granted, and neither he nor the lighthouse was seen again. A later tower, also largely of wood, burned down in 1755.",
"The engineer John Smeaton took a different approach. Inspired, he said, by the shape of an oak tree, he designed a tower that was wide at the base and curved inwards as it rose. He built it of stone blocks cut so that each one locked into its neighbours, and he experimented patiently to find a type of lime that would harden under water. Completed in 1759, his lighthouse stood for more than a century. When it was finally replaced, it was not because the tower had failed but because the rock beneath it was being worn away by the sea. Its upper part was taken down and rebuilt on land in Plymouth, where it can still be visited.",
"The lights themselves improved more slowly. Smeaton's tower was lit at first by nothing more than two dozen candles. In the 1780s a new type of oil lamp, invented by the Swiss Aimé Argand, produced a brighter and steadier flame with less smoke. Curved metal mirrors were placed behind such lamps to throw the light out to sea. Yet the mirrors absorbed around half of the light that struck them, and their surfaces quickly lost their shine in the salty air.",
"The solution came from a man who had never been a sailor. Augustin Fresnel was a French civil engineer who spent his early career building roads and studied the behaviour of light in his free time. In 1819 he was invited to join a commission which was looking for ways to improve the lighthouses of France. Fresnel proposed replacing the mirrors with glass. A lens can bend light into a narrow beam, but an ordinary lens large enough for a lighthouse would have been so thick that it would have been impossibly heavy, and much of the light would have been lost inside it.",
"Fresnel realised that light is bent only at the surface of a lens. The glass in the middle does little except add weight. He therefore removed most of it, leaving a thin central lens surrounded by rings of glass, each cut at a slightly different angle so that all of them sent the light in the same direction. Later he added prisms above and below, which captured light that would otherwise have escaped towards the sky or the ground. The finished apparatus looked like an enormous glass beehive.",
"In 1823 the first of the new lenses was installed at Cordouan, at the mouth of the Gironde estuary in western France. Its beam could be seen more than thirty kilometres away. Fresnel also suggested that lenses be made in a series of standard sizes, known as orders, with the largest reserved for important sea coasts and the smallest for harbours. By rotating the lens, it was possible to produce flashes, and by varying the flashes, to give each lighthouse its own signature, so that a captain could tell not only that land was near but which land it was.",
"Fresnel had little time to enjoy his success. He suffered from poor health throughout his life and died of tuberculosis in 1827, at the age of thirty-nine. His invention, however, spread rapidly through Europe. The United States was slower to adopt it, chiefly because the official in charge of its lighthouses was reluctant to spend the money. Only after a critical report to Congress, and the creation of a new Lighthouse Board in 1852, were the French lenses ordered in large numbers.",
"Today, satellite navigation has made most lighthouses unnecessary, and many of those still working use small electric lamps. But Fresnel's idea is far from obsolete. Thin, ringed lenses based on his design are found in car headlights, in overhead projectors and in panels that concentrate sunlight to produce power. The man who wanted to save a few ships off the coast of France changed the way we handle light."],
groups:[{t:"Do the statements agree with the passage? Choose True, False or Not Given.", qs:[
tf("Much of the light from an open fire was wasted.","True","Paragraph 1: most of its light 'travels upwards or inland'."),
tf("Winstanley was in his lighthouse when it was destroyed.","True","Paragraph 2: his wish to be inside it in a great storm 'was granted'."),
tf("Smeaton's tower was replaced because its stonework had failed.","False","Paragraph 3: 'not because the tower had failed' but because of the rock beneath."),
tf("Argand's lamp was more expensive to run than candles.","Not Given","Paragraph 4 compares brightness and smoke, not cost."),
tf("Fresnel had experience of working at sea.","False","Paragraph 5: he 'had never been a sailor'."),
tf("The United States adopted Fresnel's lenses as soon as they were invented.","False","Paragraph 8: it 'was slower to adopt it'.")]},
{t:"Complete the notes. Choose ONE WORD ONLY from the passage for each answer.", qs:[
gap("The shape of Smeaton's tower was inspired by an oak ______.",["tree"],"Paragraph 3."),
gap("Smeaton looked for a type of ______ that hardened under water.",["lime"],"Paragraph 3."),
gap("About half of the light was absorbed by metal ______.",["mirrors"],"Paragraph 4."),
gap("Fresnel's early career was spent building ______.",["roads"],"Paragraph 5."),
gap("Fresnel's lens had a thin centre surrounded by ______ of glass.",["rings"],"Paragraph 6."),
gap("Extra ______ caught light that was escaping up or down.",["prisms"],"Paragraph 6."),
gap("Lighthouses could be identified by their pattern of ______.",["flashes"],"Paragraph 7.")]}],
gloss:gl(`headland|رأس بحري|promontoire|promontorio|burun (coğrafi)
lighthouse|منارة|phare|faro|deniz feneri
storm|عاصفة|tempête|tormenta|fırtına
harden|يتصلّب|durcir|endurecerse|sertleşmek
wear away|يتآكل|s'user, s'éroder|desgastarse|aşınmak
flame|لهب|flamme|llama|alev
absorb|يمتصّ|absorber|absorber|emmek
beam|حزمة ضوئية، شعاع|faisceau|haz de luz|ışın demeti
estuary|مصبّ نهر|estuaire|estuario|haliç
reluctant|متردّد، غير راغب|réticent|reacio|isteksiz`)},
{ title:"Passage 2. The science of standing in line", intro:"Spend about 20 minutes on questions 14–26. The passage has seven sections, A–G.", letters:true, text:[
"In 1909 a Danish mathematician named Agner Krarup Erlang published a paper about telephone calls. He worked for the Copenhagen Telephone Company, which faced an awkward question. If it employed too few operators, callers would wait too long; if it employed too many, it would lose money. Calls arrived at random, so no simple rule would do. Erlang showed that randomness itself follows patterns, and that these patterns could be used to predict how long people would wait. His work became the foundation of what is now called queueing theory.",
"The theory has produced some conclusions that most people find hard to believe. One concerns how busy a service should be. Common sense suggests that a clerk who is occupied ninety-five per cent of the time is simply more efficient than one who is occupied eighty per cent of the time. But when arrivals are irregular, waiting times do not grow in proportion to how busy the clerk is. They rise gently at first and then explode. A system with no spare capacity has no means of recovering from a sudden rush, and a delay at ten o'clock may still be felt at noon.",
"Another conclusion concerns the shape of the queue. In a traditional supermarket, each cashier has a separate line, and customers must gamble on which will move fastest. In a bank or an airport, by contrast, there is often one long line that feeds several counters. With the same number of staff, the average wait in a single line is usually no longer, and often shorter, because no counter stands idle while customers wait elsewhere. Just as important, it is fair: nobody who arrives later is served earlier. Even so, some shops resist the idea, since a long single line can look alarming from the door and may drive customers away.",
"Mathematics, however, tells only half the story. In a widely quoted article published in 1985, the business consultant David Maister argued that what matters to customers is not the length of a wait but how it feels. Time with nothing to do passes more slowly than time that is filled. Waits that are unexplained seem longer than those for which a reason is given, and an uncertain wait is harder to bear than a known one. Anxiety, he added, stretches time further still.",
"Perhaps the best-known illustration comes from an airport in Houston, Texas. Passengers complained repeatedly about how long they waited for their luggage. Managers hired more staff, and the average wait fell to eight minutes, which was well within the normal range for the industry. The complaints continued. On closer examination, it emerged that passengers took one minute to walk from the plane to the luggage area and then stood there for seven. So the airport moved the arrival gates further away and sent the bags to the most distant belt. Passengers now had to walk six times as far, but by the time they arrived their bags were almost ready. Complaints dropped nearly to zero.",
"Businesses have learned such lessons well. Mirrors were placed beside lifts so that people could look at themselves, or at each other. Theme parks turn their queues into part of the entertainment, and they often display waiting times that are longer than the real ones, so that visitors are pleased to reach the front early. Critics find this troubling. If a company can make a wait feel shorter, it may have less reason to make it shorter in fact, and the cost of the customer's lost time remains invisible.",
"There is also the question of who should wait at all. Many services now sell the right to go to the front. Richard Larson, a researcher at the Massachusetts Institute of Technology who has studied queues for decades, has emphasised how strongly people feel about fairness, and how even a short wait can cause anger if others appear to jump ahead. For some goods, paying for speed is accepted without complaint. For others, such as medical care, it offends a widely shared sense of justice. A queue, it turns out, is more than a line of people. It is a small society, with rules that everyone knows and few have ever read."],
groups:[{t:"Choose the correct heading for each section.", opts:["i. When being busy becomes a problem","ii. How a wait feels","iii. A practical problem leads to a new science","iv. One line or many?","v. A surprising cure for complaints","vi. The dangers of hiding the wait","vii. Fairness and the right to go first","viii. Why machines should replace staff","ix. Queues in different countries"], qs:[
sel("Section A","iii. A practical problem leads to a new science","Erlang's telephone problem became queueing theory."),
sel("Section B","i. When being busy becomes a problem","Waiting times 'explode' when there is no spare capacity."),
sel("Section C","iv. One line or many?","It compares separate lines with a single line."),
sel("Section D","ii. How a wait feels","Maister: 'how it feels' matters."),
sel("Section E","v. A surprising cure for complaints","The airport made passengers walk further."),
sel("Section F","vi. The dangers of hiding the wait","Critics say companies have less reason to shorten the wait."),
sel("Section G","vii. Fairness and the right to go first","It discusses who should wait at all.")]},
{t:"Match each idea with the correct person. You may use a person more than once.", opts:["Agner Krarup Erlang","David Maister","Richard Larson"], qs:[
sel("Waits seem shorter when people are told the reason for them.","David Maister","Section D."),
sel("Random events can be used to make predictions.","Agner Krarup Erlang","Section A."),
sel("People may become angry if others are served before their turn.","Richard Larson","Section G.")]},
{t:"Complete the summary. Choose ONE WORD ONLY from the passage for each answer.", qs:[
gap("At a Houston airport, passengers complained about waiting for their ______.",["luggage","bags"],"Section E."),
gap("The solution was to move the arrival ______ further away.",["gates"],"Section E."),
gap("Theme parks turn their queues into part of the ______.",["entertainment"],"Section F.")]}],
gloss:gl(`queue|طابور|file d'attente|cola|kuyruk
random|عشوائي|aléatoire|aleatorio|rastgele
foundation|أساس|fondement|fundamento|temel
clerk|موظف|employé|empleado|memur
spare capacity|طاقة فائضة|capacité disponible|capacidad de sobra|yedek kapasite
gamble|يغامر، يقامر|parier|apostar, arriesgarse|kumar oynamak, riske girmek
idle|عاطل، بلا عمل|inoccupé|inactivo|boş, atıl
bear|يتحمّل|supporter|soportar|katlanmak
anxiety|قلق|anxiété|ansiedad|kaygı
justice|عدالة|justice|justicia|adalet`)},
{ title:"Passage 3. Does our language shape our thoughts?", intro:"Spend about 20 minutes on questions 27–40.", text:[
"Few ideas about language are as attractive as the claim that it determines what we are able to think. It flatters the language learner, who seems to acquire a new mind with every new grammar, and it supplies novelists with an endless source of plots. In its modern form, the idea is usually traced to Benjamin Lee Whorf, an American fire-prevention inspector who studied languages in his spare time. In the 1930s Whorf argued that speakers of Hopi, a Native American language, had no words or grammatical forms for time as Europeans understand it, and that they consequently lived in a different mental world.",
"The claim did not survive examination. In 1983 the linguist Ekkehart Malotki published a study of more than six hundred pages documenting, in detail, the many ways in which Hopi speakers refer to time. By then, the academic mood had in any case turned. Under the influence of Noam Chomsky, most linguists were looking for what languages have in common, and Brent Berlin and Paul Kay had shown in 1969 that even the naming of colours, which looks entirely arbitrary, tends to follow similar patterns around the world. For a generation, a serious researcher who confessed to an interest in Whorf risked being laughed at.",
"What brought the subject back was not a grand theory but a series of modest experiments. Russian, for example, has no single word for blue: lighter blues are goluboy and darker blues siniy, and a speaker must choose. In a study published in 2007, volunteers were shown three blue squares and asked to say, as quickly as possible, which of two matched the third. Russian speakers were faster when the two shades fell on opposite sides of the goluboy–siniy border. English speakers showed no such advantage. Strikingly, the effect vanished when the Russian speakers were asked to repeat a series of numbers silently at the same time, a task that keeps the language system occupied.",
"The most dramatic evidence concerns space. English speakers describe small-scale locations from their own point of view: the cup is to the left of the plate. Speakers of certain Australian languages use compass directions instead, and will tell you that there is an ant on your south-west leg. To speak in this way, one must know at every moment which way one is facing, and studies suggest that these speakers do, even in unfamiliar buildings. When members of one such community, Pormpuraaw, were given pictures showing a sequence of events, such as a man growing older, they did not arrange them from left to right, as English speakers do. They tended to lay them out from east to west, whichever way they happened to be sitting.",
"It would be easy to conclude that Whorf was right after all. That would be a mistake. Whorf spoke of language as a kind of prison; what the experiments reveal looks more like a set of habits. English speakers can tell goluboy from siniy perfectly well when it matters, and they can learn to use a compass. The difference in the colour study was a matter of milliseconds. The linguist John McWhorter has argued that such effects, though real, are far too small to support the claim that different languages give their speakers different views of the world.",
"There is, moreover, the awkward matter of cause and effect. Do people in Pormpuraaw notice direction because their language demands it, or does their language demand it because direction has long been important to life in that landscape? The two are not exclusive. A culture may give rise to a way of speaking, which then trains each new generation of children to attend to what their grandparents found useful. If so, language is neither the master of thought nor its servant, but something closer to its coach.",
"This more modest view seems to me not only better supported but more interesting. The strong claim, that we cannot think what we cannot say, is refuted every time we struggle to find the right word, for we could hardly struggle unless the thought were already there. The weak claim, that speaking a language gives us practice in noticing certain things, invites us to ask what our own language has trained us to notice, and what it has allowed us to ignore. That question cannot be answered from inside a single language. It may be the best argument for learning a second."],
groups:[{t:"Choose the correct answer.", qs:[
mc("In the first paragraph, the writer suggests that the idea of language controlling thought is",["appealing to many people","difficult to understand","harmful to learners","mainly used by scientists"],"It is 'attractive' and 'flatters the language learner'."),
mc("What did Malotki's study show?",["Hopi has many ways of talking about time","Whorf had never studied Hopi","Hopi speakers think like Europeans","Colour words are arbitrary"],"Paragraph 2: 'the many ways in which Hopi speakers refer to time'."),
mc("What happened when Russian speakers repeated numbers silently?",["Their advantage disappeared","They became faster","They confused the numbers","They began to use English words"],"Paragraph 3: 'the effect vanished'."),
mc("The people of Pormpuraaw arranged pictures",["according to compass direction","from left to right","from right to left","in no particular order"],"Paragraph 4: 'from east to west, whichever way they happened to be sitting'."),
mc("The writer calls language a 'coach' because it",["trains people to notice certain things","controls what people can think","is always taught by older people","improves physical skills"],"Paragraph 6: it 'trains each new generation … to attend to' things.")]},
{t:"Do the statements agree with the views of the writer? Choose Yes, No or Not Given.", qs:[
yn("For a time, interest in Whorf could damage a researcher's reputation.","Yes","Paragraph 2: they 'risked being laughed at'."),
yn("The 2007 colour study should be repeated with more volunteers.","Not Given","The writer does not discuss the size of the study."),
yn("The experiments prove that Whorf was right.","No","Paragraph 5: 'That would be a mistake.'"),
yn("Culture and language may each influence the other.","Yes","Paragraph 6: 'The two are not exclusive.'"),
yn("We are unable to have thoughts for which we have no words.","No","Paragraph 7: this claim 'is refuted every time we struggle to find the right word'.")]},
{t:"Complete each sentence with the correct ending.", opts:["are too small to support a strong claim.","tends to follow similar patterns worldwide.","describe locations from their own point of view.","must know which way they are facing.","have no words for colour.","learn languages more slowly than children."], qs:[
sel("According to Berlin and Kay, the naming of colours","tends to follow similar patterns worldwide.","Paragraph 2."),
sel("English speakers normally","describe locations from their own point of view.","Paragraph 4."),
sel("Speakers who use compass directions","must know which way they are facing.","Paragraph 4."),
sel("McWhorter believes that the effects found in experiments","are too small to support a strong claim.","Paragraph 5.")]}],
gloss:gl(`determine|يحدّد|déterminer|determinar|belirlemek
flatter|يجامل، يتملّق|flatter|halagar|gururunu okşamak
survive|يصمد، ينجو|survivre à|sobrevivir|ayakta kalmak
arbitrary|اعتباطي|arbitraire|arbitrario|keyfî
modest|متواضع|modeste|modesto|mütevazı
vanish|يختفي|disparaître|desaparecer|yok olmak
sequence|تسلسل|séquence|secuencia|dizi, sıra
refute|يدحض|réfuter|refutar|çürütmek
attend to|ينتبه إلى|prêter attention à|prestar atención a|dikkat etmek
struggle|يكافح، يجد صعوبة|avoir du mal, lutter|esforzarse|zorlanmak`)}]},
writing:{ min:60, parts:[
{ id:"mock-w1", title:"Task 1", words:150, adv:"Spend about 20 minutes. Write at least 150 words.", q:"The line graph shows the percentage of adults in one country who regularly used three sources of news between 2000 and 2025. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
 chart:{ years:[2000,2005,2010,2015,2020,2025], series:[["Television",[80,78,74,65,55,46]],["Newspapers",[58,52,41,30,21,14]],["Internet",[10,24,41,55,68,77]]] },
 model:"The line graph compares the proportion of adults in one country who regularly got their news from television, newspapers and the internet between 2000 and 2025.\n\nOverall, the internet rose from the least popular source to the most popular one, while the other two declined throughout the period. Newspapers experienced the steepest fall.\n\nIn 2000, television was clearly dominant, as 80% of adults used it for news. Newspapers followed at 58%, whereas only one adult in ten turned to the internet. Over the next ten years, television lost just 6 percentage points. By contrast, newspaper use dropped to 41% in 2010, which was exactly the figure that the internet had reached by then.\n\nAfter 2010 the changes became more marked. Internet use continued to climb and overtook television at some point between 2015 and 2020. By 2025 it stood at 77%, almost eight times its original level. Television, meanwhile, had fallen to 46%, and newspapers were used by a mere 14% of adults, roughly a quarter of the figure recorded in 2000." },
{ id:"mock-w2", title:"Task 2", words:250, adv:"Spend about 40 minutes. Write at least 250 words. This task counts twice as much as Task 1.", q:"In many countries, young people are encouraged to study science and technology at university rather than arts subjects such as history or literature. Is this a positive or a negative development? Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
 model:"Governments and parents in many parts of the world now steer school leavers towards science and technology and away from subjects such as history. Although this trend has clear economic benefits, I believe that it is, on balance, a negative development when it is taken too far.\n\nThe reasons for the policy are easy to understand. Modern economies depend on engineers, programmers and medical researchers, and there is a shortage of all three in many countries. Graduates in these fields tend to find work quickly and to earn good salaries, which matters to families who have made sacrifices to pay for a degree. A country that trains more scientists is also better placed to deal with problems such as disease and climate change.\n\nNevertheless, there are two serious drawbacks. The first is that technical skill alone does not tell us how it should be used. Decisions about artificial intelligence or genetic testing, for instance, require an understanding of ethics, law and history, and these are precisely the subjects that are losing students. The second is that people work best at what interests them. A gifted writer who is pushed into engineering may become a mediocre engineer, or may leave the course altogether, and society gains nothing from this.\n\nA better approach would be to stop treating the two areas as rivals. Some universities already ask science students to take a course in the humanities, and arts students to learn basic statistics. This produces graduates who can both build things and ask whether they ought to be built.\n\nIn conclusion, while encouraging science is reasonable, doing so at the expense of the arts is short-sighted. Young people should be given honest information about careers and then be free to choose." }]},
speaking:{ min:14, steps:[
["Part 1. Your home","Let's talk about where you live. Do you live in a house or an apartment?",30],
["Part 1. Your home","What do you like most about your neighbourhood?",30],
["Part 1. Your home","Would you like to live somewhere else in the future?",30],
["Part 1. Reading","Now let's talk about reading. What kinds of things do you like to read?",30],
["Part 1. Reading","Did you read a lot when you were a child?",30],
["Part 1. Reading","Do you prefer reading on paper or on a screen?",30],
["Part 1. Weekends","Let's talk about weekends. How do you usually spend your weekends?",30],
["Part 1. Weekends","Is there anything you would like to change about your weekends?",30],
["Part 2. Long talk","Describe a skill that you learned and are proud of. You should say what the skill is, when and how you learned it, and what was difficult about it, and explain why you are proud of it.",120,60],
["Part 3. Discussion","We've been talking about learning a skill. Which skills are most important for young people today?",50],
["Part 3. Discussion","Is it easier for children than for adults to learn new skills? Why?",50],
["Part 3. Discussion","Should schools teach practical skills, such as cooking and managing money?",50],
["Part 3. Discussion","Can people learn a skill just as well online as with a teacher?",50],
["Part 3. Discussion","Which skills that are common today might disappear in the future?",50]],
 model:"I'd like to talk about swimming, which I only learned when I was nineteen. Most people learn as children, but I grew up a long way from the sea, and to be honest I was frightened of water.\n\nWhat changed my mind was a summer job at a hotel by the coast. Everyone else used to swim after work, and I sat on the beach pretending that I was tired. In the end, a colleague noticed and offered to teach me early in the morning, when nobody was watching.\n\nThe hardest part wasn't the movement. It was learning to relax. If you fight the water, you sink. It took me about three weeks before I could float without panicking, and another month before I could swim any distance.\n\nI suppose I'm proud of it because I did it in spite of being embarrassed. I'm still not particularly fast, but whenever I face something difficult now, I remind myself that I once couldn't put my face in the water." }
};
// raw score needed for each band (approximate; the real table varies slightly between tests)
const BANDS = { listening:[[39,9],[37,8.5],[35,8],[32,7.5],[30,7],[26,6.5],[23,6],[18,5.5],[16,5],[13,4.5],[11,4]], reading:[[39,9],[37,8.5],[35,8],[33,7.5],[30,7],[27,6.5],[23,6],[19,5.5],[15,5],[13,4.5],[10,4]] };
