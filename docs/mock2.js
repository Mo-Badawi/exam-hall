// IELTS-style Academic mock exam, Test 2. Original material, in the same shape as mock.js.
const MOCK2 = {
listening:{ min:32, parts:[
{ title:"Part 1. Renting a room", intro:"You will hear a student phoning about a room to rent.", lines:[
[G1,"Hello, Margaret Ellison speaking."],
[H,"Oh, hello. My name's Adam. I'm calling about the room you advertised on the university website. Is it still free?"],
[G1,"It is, yes. Two people have asked, but nobody's taken it. What would you like to know?"],
[H,"Well, first of all, where exactly is it?"],
[G1,"It's number thirty-seven, Carrow Street. That's C, A, double R, O, W. We're just behind the hospital."],
[H,"Carrow Street. Got it. And how much is the rent?"],
[G1,"It was four hundred and twenty pounds a month last year. I've had the room painted since then, so it's four hundred and sixty now."],
[H,"Four hundred and sixty. Does that include the bills?"],
[G1,"Gas, water and internet are all included. The only thing you'd pay for yourself is electricity. There's a separate meter in the room."],
[H,"That's fair. Is the room furnished?"],
[G1,"There's a bed, a wardrobe and a bookcase. The last tenant took his desk with him, so you'd need to bring one, I'm afraid."],
[H,"I've got a desk, so that's no problem. Would I share the kitchen?"],
[G1,"Yes, with me and one other student, a very quiet girl who's studying law. She's been here since last autumn."],
[H,"I'm studying music, actually. Would it bother you if I practised? I play the violin."],
[G1,"Not during the day. But I'd ask you to stop by nine in the evening. The walls are thin."],
[H,"Nine o'clock is fine. Can I keep a bicycle somewhere?"],
[G1,"The hall's too narrow, but you can keep it in the garage. I don't have a car any more, so there's plenty of space."],
[H,"Excellent. When could I move in?"],
[G1,"The room's ready now, but my sister's staying in it until the end of the month. So any day from the third of October."],
[H,"The third of October suits me perfectly. Do I need to pay a deposit?"],
[G1,"One month's rent, please. And I always ask for a letter from an employer or a teacher. Just a short reference."],
[H,"My tutor could write one. Could I come and see the room first?"],
[G1,"Of course. I'm out tomorrow, and on Thursday I've got visitors. How about Friday, at half past five?"],
[H,"Friday's good. How do I get there from the university?"],
[G1,"Take the number twelve bus and get off at the stop after the bridge. If you see the cinema, you've gone too far."],
[H,"The stop after the bridge. Thank you very much. I'll see you on Friday."]],
groups:[{t:"Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer.", qs:[
gap("Address: 37 ______ Street",["carrow"],"She spells it: C, A, double R, O, W."),
gap("Rent: £______ a month",["460","four hundred and sixty"],"It was £420 last year, but 'it's four hundred and sixty now'."),
gap("Bill to pay separately: ______",["electricity"],"Gas, water and internet are included."),
gap("Tenant must bring a ______",["desk"],"'The last tenant took his desk with him.'"),
gap("The other tenant studies ______",["law"],"'A very quiet girl who's studying law.' Adam studies music."),
gap("No music after ______ p.m.",["9","nine"],"'Stop by nine in the evening.'"),
gap("Bicycle: keep it in the ______",["garage"],"The hall is too narrow."),
gap("Can move in from: ______ October",["3","3rd","third"],"'Any day from the third of October.'"),
gap("Needs a reference from an employer or ______",["teacher"],"'A letter from an employer or a teacher.'"),
gap("Get off the bus at the stop after the ______",["bridge"],"'If you see the cinema, you've gone too far.'")]}],
gloss:gl(`rent|إيجار|loyer|alquiler|kira
bill|فاتورة|facture|factura, recibo|fatura
furnished|مفروش|meublé|amueblado|mobilyalı
tenant|مستأجر|locataire|inquilino|kiracı
narrow|ضيّق|étroit|estrecho|dar
reference|خطاب توصية|lettre de recommandation|carta de referencia|referans mektubu`)},
{ title:"Part 2. A walking festival", intro:"You will hear an organiser giving information about a walking festival.", lines:[
[R1,"Thank you all for coming this evening. I'm Colin Marsh, and I'm one of the organisers of the Denby Walking Festival. This is our tenth year, and I'd like to tell you what's planned."],
[R1,"People sometimes ask why a small town like ours has a walking festival at all. It wasn't to bring in tourists, though they're very welcome. And it wasn't the health centre's idea either. It began when the old railway line was closed, and a few of us wanted to show the council that people would use it as a footpath. More than three hundred turned up."],
[R1,"This year there's one important change. In the past you could simply arrive on the day. That caused long delays, and last year two walks set off almost an hour late. So all walks must now be booked in advance. The price hasn't changed, and neither has the meeting point, which is still the market square."],
[R1,"What should you bring? Water, of course, and something to eat. You won't need a map, because every group has a leader. But the forecast is for hot sunshine, and there's very little shade on the hills, so please don't leave home without a hat."],
[R1,"If you come by car, don't try to park in the town centre. The school has kindly offered its playground, but only on Sunday. On Saturday, please use the field beside the fire station. It costs two pounds, and the money goes to the mountain rescue team."],
[R1,"And we do need helpers. We've got enough walk leaders, and the food is taken care of. What we're short of is people who can take photographs for our website, so if you have a decent camera, do talk to me afterwards."],
[R1,"Now, a few words about the walks themselves. There are five this year. The Mill Walk is the shortest, at just two miles. It's completely flat, so it's the one to choose if you're bringing a pushchair or using a wheelchair."],
[R1,"The Ridge Walk is a different matter. It's only six miles, but it climbs steeply, and we won't accept anyone under sixteen."],
[R1,"On the Abbey Walk you'll be joined by a historian from the university, Doctor Helen Shaw, who'll talk about the ruins and the monks who lived there."],
[R1,"The Forest Walk starts at half past four in the morning. Yes, you heard me correctly. The idea is to be among the trees when the birds begin to sing."],
[R1,"And finally there's the River Walk. That one finishes at a village four miles away, but don't worry about getting home. A bus will bring you back to the square."],
[R1,"Leaflets are on the table by the door. Now, who has a question?"]],
groups:[{t:"Choose the correct answer.", qs:[
mc("Why did the festival begin?",["To save an old railway line as a path","To attract more tourists to the town","To improve the health of the local people there","To celebrate the town's anniversary"],"They 'wanted to show the council that people would use it as a footpath'."),
mc("What is different this year?",["People have to book","The walks cost more","The meeting point has moved","There are fewer walks"],"'All walks must now be booked in advance.'"),
mc("What does the speaker say walkers must bring?",["A hat","A map","A raincoat","A phone"],"'Please don't leave home without a hat.'"),
mc("Where should drivers park on Saturday?",["Beside the fire station","In the school playground","In the market square","Behind the health centre"],"The playground is available only on Sunday."),
mc("What kind of helper does the festival need?",["Photographers","Walk leaders","Cooks","Drivers"],"'What we're short of is people who can take photographs.'")]},
{t:"What does the speaker say about each walk? Choose the correct answer.", opts:["suitable for wheelchairs","not open to children","led by an expert","begins very early","includes a bus journey","takes a whole day","costs extra"], qs:[
sel("Mill Walk","suitable for wheelchairs","'Completely flat', for pushchairs and wheelchairs."),sel("Ridge Walk","not open to children","'We won't accept anyone under sixteen.'"),sel("Abbey Walk","led by an expert","A historian from the university joins it."),sel("Forest Walk","begins very early","It starts at half past four in the morning."),sel("River Walk","includes a bus journey","'A bus will bring you back to the square.'")]}],
gloss:gl(`footpath|ممرّ للمشاة|sentier|sendero|yürüyüş yolu
in advance|مسبقًا|à l'avance|con antelación|önceden
shade|ظلّ|ombre|sombra|gölge
pushchair|عربة أطفال|poussette|cochecito de niño|bebek arabası
steeply|بانحدار شديد|en pente raide|empinadamente|dik biçimde
ruins|أطلال|ruines|ruinas|harabeler`)},
{ title:"Part 3. A presentation on food waste", intro:"You will hear two students, Elena and James, planning a presentation on food waste.", lines:[
[W,"Right, James, we've only got a week before the presentation. Shall we decide on the main points?"],
[H,"Yes, let's. I've read that report you sent me. I must say, I'd always blamed supermarkets for most food waste."],
[W,"So had I. But in the figures for this country, homes throw away more than shops, farms and restaurants."],
[H,"Exactly. That was a shock. I think we should begin with it, because the audience will probably have the same wrong idea."],
[W,"Good thinking. Now, Professor Lind said our first plan was too broad."],
[H,"She did. She wasn't worried about the facts. She said that we were trying to cover the whole world in fifteen minutes."],
[W,"So we'll limit it to one city. I suggested the capital, but there's already a lot written about it."],
[H,"And I'd rather use Marlow. It's smaller, but the council there weighs every household's waste, so we'd have real numbers."],
[W,"Marlow it is, then. What about the student survey we did in May? Are we going to use it?"],
[H,"I'm not sure. We only got thirty answers, but that isn't what bothers me. People said what they thought we wanted to hear. Nobody admits that they throw away half a loaf every week."],
[W,"That's true. Let's mention it in one sentence and explain why we don't trust it."],
[H,"Fine. How shall we finish? You wanted a list of advice."],
[W,"I did, but everyone does that. I was wondering about bringing in a bag of the food that one family wastes in a week, and putting it on the table."],
[H,"I love that. People will remember it. I'll ask my aunt to collect hers."],
[W,"Now, solutions. We've got four, and we should say something critical about each of them. Take phone apps that sell leftover restaurant meals cheaply."],
[H,"I use one, and it's great. But they only work in big cities. In a village there's nobody to sell to."],
[W,"OK. Then there's changing the dates on packets. Taking away 'best before' labels."],
[H,"The evidence for that is quite strong, isn't it? Though some shoppers were worried that the food might make them ill."],
[W,"Right, people's fear about safety. Third, smaller packets."],
[H,"Well, the obvious problem is that you'd need more plastic. You solve one kind of waste and create another."],
[W,"Yes. And the last one's teaching children about it at school."],
[H,"I think it's a lovely idea, but we'd wait twenty years to see the results."],
[W,"True. It's slow. Good, that's all four. Shall I make the slides?"],
[H,"Please. You're better at design. I'll write the introduction tonight and send it to you."]],
groups:[{t:"Choose the correct answer.", qs:[
mc("What surprised both students in the report?",["Homes waste more than shops","Supermarkets waste the most food","Farms waste very little food","Restaurants have reduced their waste a lot"],"They had both blamed supermarkets, but 'homes throw away more'."),
mc("What did Professor Lind criticise about their first plan?",["It covered too much","It contained several wrong facts","It was not original","It was too short"],"It was 'too broad': the whole world in fifteen minutes."),
mc("Why does James want to use Marlow?",["Good data is available there","It is the capital of the country","He grew up there","It wastes less food"],"'We'd have real numbers.'"),
mc("What worries James about the student survey?",["The answers were not honest","Too few people replied","The questions were unclear","It was done too long ago"],"The small number 'isn't what bothers me'. People said what the students wanted to hear."),
mc("How will they end the presentation?",["By showing real wasted food","By giving the audience a list of advice","By playing a short video","By asking the audience questions"],"They will put a family's wasted food on the table."),
mc("What will James do next?",["Write the introduction","Make the slides","Read another report","Phone the council"],"'I'll write the introduction tonight.' Elena makes the slides.")]},
{t:"What problem do the students mention for each solution?", opts:["It takes a long time to work.","It worries some customers.","It creates another kind of waste.","It does not work everywhere.","It is against the law.","It is too expensive for shops."], qs:[
sel("Phone apps for leftover meals","It does not work everywhere.","'They only work in big cities.'"),sel("Removing date labels","It worries some customers.","Shoppers feared that the food might make them ill."),sel("Smaller packets","It creates another kind of waste.","'You'd need more plastic.'"),sel("Lessons at school","It takes a long time to work.","'We'd wait twenty years to see the results.'")]}],
gloss:gl(`blame|يلوم|accuser, reprocher|culpar|suçlamak
broad|واسع|large, vaste|amplio|geniş kapsamlı
household|أسرة، منزل|foyer, ménage|hogar|hane
survey|استطلاع|enquête, sondage|encuesta|anket
leftover|متبقٍّ|restant|sobrante|artan, kalan
label|ملصق|étiquette|etiqueta|etiket`)},
{ title:"Part 4. Lecture: how honeybees choose a home", intro:"You will hear part of a biology lecture.", lines:[
[G1,"This morning I'd like to look at how a group can make a good decision without a leader. My example is the honeybee."],
[G1,"In late spring, when a colony becomes too large for its home, it divides. The old queen leaves with several thousand workers, and they hang together on a branch, often for a day or two. They have no shelter and very little food, so they need a new home, and they need the right one."],
[G1,"What makes a good home? The work of the American biologist Thomas Seeley has shown that bees are surprisingly particular. They prefer a hollow tree, with a space of around forty litres. The entrance should be small, because a small hole is easier to defend, and it should be several metres above the ground."],
[G1,"The search is carried out by only a few hundred bees, known as scouts. These tend to be the oldest bees in the group, the ones with the most experience of flying in the area. When a scout finds a possible site, she spends up to forty minutes inspecting it. She walks around the walls inside, and it's thought that this is how she measures its size."],
[G1,"Then she returns and reports what she's found, and she does it by dancing. The angle of the dance shows the direction of the site, and the length of each run shows the distance. But there's something else. The better the site, the more times she repeats the dance. So a good site is advertised strongly, and an average one only weakly."],
[G1,"Other scouts follow the dance, but they don't simply believe it. Each one flies out and inspects the site herself before she dances for it. This is an important point, because it prevents a single mistake from spreading through the group."],
[G1,"At first, many different sites are advertised. But gradually, scouts stop dancing for the weaker ones. Interestingly, they aren't persuaded by argument. Each bee's enthusiasm fades with time, whatever she has found. Only the best site attracts new supporters fast enough to stay in the competition."],
[G1,"So when is the decision made? For a long time it was assumed that the bees waited for complete agreement. In fact, what matters is the number of scouts at the new site itself. When about twenty or thirty are present at the same time, they've reached what we call a quorum. The scouts go back and signal to the others to warm up their flight muscles, and soon the entire group takes off."],
[G1,"Seeley has suggested that human committees could learn from this. Use a group whose members share an interest in the result. Keep the leader's influence small. Encourage people to check facts for themselves. And let ideas compete openly before anybody votes. He says that he used these principles himself when he was in charge of meetings in his own department."]],
groups:[{t:"Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer.", qs:[
gap("The group waits on a ______ while it looks for a home.",["branch"],"'They hang together on a branch.'"),
gap("Best size of the space: about ______ litres",["40","forty"],"'Around forty litres.'"),
gap("A small ______ is easier to defend.",["entrance","hole"],"'The entrance should be small, because a small hole is easier to defend.'"),
gap("Scouts are usually the ______ bees.",["oldest"],"'These tend to be the oldest bees in the group.'"),
gap("A scout may measure a site by walking around its ______.",["walls"],"'She walks around the walls inside.'"),
gap("Scouts report on a site by ______.",["dancing"],"'She does it by dancing.'"),
gap("The angle shows the ______ of the site.",["direction"],"The length of each run shows the distance."),
gap("Checking each site stops a ______ from spreading.",["mistake"],"'It prevents a single mistake from spreading.'"),
gap("Before leaving, the bees warm up their flight ______.",["muscles"],"'Warm up their flight muscles.'"),
gap("In human groups, the influence of the ______ should be small.",["leader"],"'Keep the leader's influence small.'")]}],
gloss:gl(`colony|مستعمرة، خلية|colonie|colonia|koloni
hollow|أجوف|creux|hueco|içi boş
defend|يدافع عن|défendre|defender|savunmak
scout|مستكشِف|éclaireur|explorador|keşifçi
inspect|يفحص|inspecter|inspeccionar|incelemek
fade|يتلاشى|s'estomper|desvanecerse|azalmak, solmak
principle|مبدأ|principe|principio|ilke`)}]},
reading:{ min:60, parts:[
{ title:"Passage 1. The box that changed trade", intro:"Spend about 20 minutes on questions 1–13.", text:[
"On 26 April 1956, an old oil tanker called the Ideal X left the port of Newark, near New York, and sailed for Houston, Texas. On its deck it carried fifty-eight large metal boxes. Few people noticed, and those who did had little reason to think that they were watching the start of a revolution. Yet within a few decades, boxes of this kind would carry most of the manufactured goods that cross the world's oceans.",
"Before that time, ships were loaded in much the same way as they had been for centuries. Goods arrived at the port in sacks, barrels, crates and bundles of every size, a system known as breakbulk. Teams of dock workers carried each item on board and fitted it into the ship by hand. The work was skilled, but it was also slow and dangerous, and a ship might spend as long in port as it did at sea. Because goods lay about in open sheds, a good deal was stolen. Whisky was said to be a particular favourite.",
"The man behind the Ideal X was not a sailor but the owner of a trucking company. Malcom McLean had started in business in the 1930s with a single second-hand truck. According to a story he often told, the idea came to him while he was waiting for hours at a port for his load of cotton to be moved. Would it not be easier, he wondered, to lift the whole truck onto the ship? His first plan was to do exactly that. He soon realised, however, that the wheels would waste valuable space, and decided to send only the box.",
"Others had tried similar ideas before. Railway companies in Europe had used wooden containers in the nineteenth century, and several shipping firms had experimented with metal ones. What McLean understood better than his rivals was that the box alone would achieve little. Cranes, ports, trucks and ships would all have to be redesigned around it. The savings, when this was done, were extraordinary. It has been calculated that loading an ordinary ship in 1956 cost $5.86 a ton, while loading the Ideal X cost less than sixteen cents.",
"Progress was nevertheless slow at first. Each company built containers to its own measurements, so that one firm's boxes did not fit another firm's ships. Dock workers, who correctly saw that their jobs were at risk, went on strike in several countries. It took most of the 1960s to agree on international standards for the length of the boxes and for the metal fittings at their corners, which allow them to be lifted and locked together. McLean helped by allowing the industry to use his company's patents without payment.",
"War provided a further push. In the late 1960s the United States army was struggling to supply its forces in Vietnam, where ships waited for weeks to be unloaded. McLean's company was hired to build a container port at Cam Ranh Bay, and the delays were sharply reduced. His ships would have returned across the Pacific empty, so he arranged for them to stop in Japan, whose factories were just beginning to export electronic goods in large quantities. The trade between Asia and America that followed would have been hard to imagine without the container.",
"The effects on cities were dramatic. Container ships needed deep water and wide spaces in which to store the boxes, and the old city docks had neither. London's docks, which had once been the busiest in the world, had closed by the early 1980s, while Felixstowe, previously a minor port, became the largest container port in Britain. Similar changes took place in New York and San Francisco. Tens of thousands of jobs disappeared from the waterfront, and the empty warehouses were eventually turned into offices and expensive flats.",
"For the ordinary shopper, the most important consequence is almost invisible. The cost of moving a product by sea is now so small that it hardly affects the price. A company can design a shirt in one country, buy the cotton in a second and have it sewn in a third. Whether this has been good for everybody is still debated. What is certain is that it was made possible not by a brilliant machine but by a plain steel box, and by agreement about its size."],
groups:[{t:"Do the statements agree with the passage? Choose True, False or Not Given.", qs:[
tf("The first voyage of the Ideal X attracted a great deal of attention.","False","Paragraph 1: 'Few people noticed.'"),
tf("Before containers, ships could spend as much time in port as at sea.","True","Paragraph 2: 'as long in port as it did at sea'."),
tf("McLean had worked as a sailor when he was young.","False","Paragraph 3: he 'was not a sailor but the owner of a trucking company'."),
tf("McLean was the first person to transport goods in containers.","False","Paragraph 4: 'Others had tried similar ideas before.'"),
tf("Dock workers received money when they lost their jobs.","Not Given","Strikes and lost jobs are mentioned, but not payments."),
tf("McLean charged other companies for using his patents.","False","Paragraph 5: he allowed them to be used 'without payment'."),
tf("Felixstowe was a small port before container ships arrived.","True","Paragraph 7: it was 'previously a minor port'.")]},
{t:"Complete the notes. Choose ONE WORD ONLY from the passage for each answer.", qs:[
gap("McLean had the idea while waiting for his ______ to be moved.",["cotton","load"],"Paragraph 3: 'his load of cotton'."),
gap("He did not send whole trucks, because the ______ would waste space.",["wheels"],"Paragraph 3."),
gap("Standards covered the length of the boxes and the fittings at their ______.",["corners"],"Paragraph 5."),
gap("On the way back from Vietnam, McLean's ships stopped in ______.",["japan"],"Paragraph 6."),
gap("New ports needed wide spaces and deep ______.",["water"],"Paragraph 7."),
gap("Old ______ on the waterfront became offices and flats.",["warehouses"],"Paragraph 7.")]}],
gloss:gl(`load|يحمّل، حمولة|charger, chargement|cargar, carga|yüklemek, yük
barrel|برميل|tonneau|barril|fıçı
dock|رصيف ميناء|quai, dock|muelle|rıhtım
rival|منافس|rival|rival|rakip
crane|رافعة|grue|grúa|vinç
strike|إضراب|grève|huelga|grev
patent|براءة اختراع|brevet|patente|patent
supply|يزوّد|approvisionner|abastecer|ikmal etmek
warehouse|مستودع|entrepôt|almacén|depo
consequence|نتيجة|conséquence|consecuencia|sonuç`)},
{ title:"Passage 2. How animals sleep", intro:"Spend about 20 minutes on questions 14–26. The passage has seven sections, A–G.", letters:true, text:[
"To sleep is to take a risk. An animal that is asleep cannot look for food, find a partner or notice an enemy. If sleep did nothing important, evolution would surely have removed it long ago. Instead, it seems to exist in almost every creature that has been carefully studied, from elephants to fruit flies. Even some jellyfish, which have no brain at all, become less active at night and respond more slowly when they are disturbed. Whatever sleep is for, life appears to have found it very difficult to manage without it.",
"What varies enormously is the amount. Certain bats sleep for around twenty hours a day, while wild elephants, according to one study in Botswana, manage on about two. Researchers once hoped that a simple rule would explain the difference, such as the size of the body or of the brain. No single factor has proved enough. Diet matters, since animals that live on grass must spend most of the day eating. So does safety: species that sleep in the open generally sleep less than those that can hide in a hole.",
"Dolphins face a special problem. They live in water but breathe air, and breathing, for them, is not automatic. A dolphin that fell completely asleep would drown. The answer that evolution has found is to rest one half of the brain at a time. While the left half sleeps, the right half stays awake, keeping the animal at the surface and one eye open. After an hour or two, the halves change places. Several kinds of seal can switch between the two systems: they sleep with half of the brain at sea and with the whole of it on land.",
"Birds can do something similar, and it helps them to watch for danger. In a well-known experiment, Niels Rattenborg and his colleagues filmed ducks sleeping in a row. The birds in the middle of the row usually slept with both eyes closed. Those at the ends were far more likely to keep one eye open, and it was nearly always the eye that faced away from the group. In other words, the ducks on the edge were acting as guards, and could control how much of the brain was allowed to rest.",
"For many years it was suspected that some birds sleep while they are flying, but nobody had been able to prove it. In 2016 Rattenborg's team published the results of a study of frigatebirds, which can remain over the ocean for weeks without landing. Small recorders were attached to the birds' heads. They showed that the birds did indeed sleep in the air, sometimes with half of the brain and sometimes, briefly, with all of it. The greater surprise was how little they slept: about forty-two minutes a day, compared with more than twelve hours on land.",
"Such findings raise an awkward question. If a frigatebird can do without sleep for so long, why does it sleep for half the day when it returns to its nest? One view, associated with the American scientist Jerome Siegel, is that sleep is above all a way of saving energy and staying out of trouble when there is nothing useful to do. Others are not convinced. They point out that animals kept awake will sleep longer and more deeply afterwards, which suggests that some debt has to be paid.",
"What the debt consists of is now one of the liveliest topics in biology. Some researchers believe that sleep allows the brain to strengthen useful memories and to weaken the rest. Others have found evidence that waste products are washed out of the brain more quickly during sleep. These explanations do not exclude each other. Sleep may have begun for one simple reason and collected further uses over millions of years, as a room that was built for one purpose is gradually filled with other things."],
groups:[{t:"Choose the correct heading for each section.", opts:["i. Keeping watch from the edge","ii. No simple rule for how long","iii. Sleeping with half a brain in the sea","iv. Proof of sleep in the air","v. A dangerous but necessary habit","vi. Does sleep do more than save energy?","vii. Several purposes at once","viii. How people can sleep better","ix. Animals that never sleep"], qs:[
sel("Section A","v. A dangerous but necessary habit","'To sleep is to take a risk', yet almost every creature does it."),
sel("Section B","ii. No simple rule for how long","'No single factor has proved enough.'"),
sel("Section C","iii. Sleeping with half a brain in the sea","Dolphins 'rest one half of the brain at a time'."),
sel("Section D","i. Keeping watch from the edge","Ducks at the ends of the row act as guards."),
sel("Section E","iv. Proof of sleep in the air","Recorders showed that frigatebirds sleep while flying."),
sel("Section F","vi. Does sleep do more than save energy?","Siegel's view is compared with the idea of a 'debt'."),
sel("Section G","vii. Several purposes at once","'These explanations do not exclude each other.'")]},
{t:"Which animal does each statement describe? You may use an answer more than once.", opts:["Dolphins","Ducks","Frigatebirds","Elephants"], qs:[
sel("They sleep much less in one place than in another.","Frigatebirds","Section E: 42 minutes in the air, more than twelve hours on land."),
sel("Their position in the group affects how they sleep.","Ducks","Section D."),
sel("They would die if the whole brain slept at once.","Dolphins","Section C: such a dolphin 'would drown'.")]},
{t:"Complete the summary. Choose ONE WORD ONLY from the passage for each answer.", qs:[
gap("Animals that live on ______ have less time for sleep because they must eat all day.",["grass"],"Section B."),
gap("Siegel believes that sleep is mainly a way of saving ______.",["energy"],"Section F."),
gap("Sleep may also help to wash ______ products out of the brain.",["waste"],"Section G.")]}],
gloss:gl(`evolution|التطوّر|évolution|evolución|evrim
creature|كائن حيّ|créature|criatura|canlı
respond|يستجيب|réagir|responder|tepki vermek
factor|عامل|facteur|factor|etken
species|نوع|espèce|especie|tür
drown|يغرق|se noyer|ahogarse|boğulmak
guard|حارس|garde|guardia|nöbetçi
suspect|يشتبه، يظنّ|soupçonner|sospechar|şüphelenmek
nest|عُشّ|nid|nido|yuva
debt|دَين|dette|deuda|borç`)},
{ title:"Passage 3. In praise of copies", intro:"Spend about 20 minutes on questions 27–40.", text:[
"Every year, large numbers of people travel to the Dordogne region of France to see the prehistoric paintings of Lascaux. What they see is not Lascaux. The real cave was closed to the public in 1963, only fifteen years after it had opened, because the breath of the visitors was destroying the pictures. In 1983 a careful copy of part of the cave was opened a short walk away, and a far more complete one followed in 2016. Many visitors report that they were deeply moved. Were they fooled? I should like to argue that they were not.",
"Our suspicion of copies is more recent than we tend to assume. The Romans filled their gardens with reproductions of Greek statues and saw nothing shameful in it; indeed, much of what we know about Greek sculpture we owe to them. In the nineteenth century, the great museums of Europe competed to collect plaster casts. The Victoria and Albert Museum in London opened two enormous halls for them in 1873, so that students who could never afford to travel to Italy might stand in front of Michelangelo's David. Only in the twentieth century did taste turn against such objects. Many museums put their casts into storage, and some had them smashed.",
"What had changed? Partly, it was tourism: once people could visit Florence for themselves, a plaster David seemed a poor substitute. Partly it was the art market, which depends on the idea that there is only one of each thing. But there was also a more serious argument. In a celebrated essay of 1935, the German critic Walter Benjamin wrote that even the most perfect reproduction lacks one thing: its presence in time and space, the history to which the original was subject. He called this quality the aura of a work. A copy may show us what a statue looks like. It has not been through what the statue has been through.",
"Benjamin's point is a good one, though he is often quoted as if he had simply disliked copies, which he did not. He also thought that reproduction could set art free from its dependence on ritual and privilege, and bring it to people who had been excluded from it. This second half of his argument deserves to be better known. When we insist that only the original counts, we should be honest about who will be able to see it: those with the money to travel and, in the case of Lascaux, nobody at all.",
"Consider, too, what an original actually is. The marble statues of ancient Greece were once painted in bright colours, almost all of which have been lost. Old paintings have been cleaned, repaired and cut down to fit new frames. The Ise Shrine in Japan is taken down and rebuilt in fresh wood every twenty years, and has been for more than a thousand; to its worshippers it is not a copy of an old building but the building itself. The question of whether an object is genuine is less like asking whether water is wet than like asking whether a river is the same river. The answer depends on what we care about.",
"Copies can even tell us things that originals cannot. A team in Madrid led by the artist Adam Lowe has used scanners to record objects such as the tomb of the Egyptian king Tutankhamun, and has produced versions that are accurate to a fraction of a millimetre. While preparing them, the team noticed details that had been missed by generations of experts. And since nothing is lost if a copy is touched, visitors who are blind can explore it with their hands.",
"There are dangers, of course. A copy that is not labelled is a lie. Governments may be tempted to make a copy and then neglect the original, or to use one as an excuse for not returning an object to the country from which it was taken. I find it telling, however, that the second argument is seldom reversed. If a copy is good enough for the people of Athens or Benin, it ought to be good enough for the people of London.",
"None of this means that originals do not matter. To stand in front of a thing that has survived for seventeen thousand years is an experience that no scanner can manufacture. But it is one experience among several, and not always the most instructive. We do not refuse to listen to a recording because the singer is not in the room. It is time to offer the same courtesy to the copy."],
groups:[{t:"Choose the correct answer.", qs:[
mc("Why was the real cave at Lascaux closed?",["Visitors were damaging it","It was too small for crowds","The roof had become unsafe","A copy had been completed"],"Paragraph 1: 'the breath of the visitors was destroying the pictures'."),
mc("The writer mentions the Romans in order to show that",["copies have not always been looked down on","Greek art was better than Roman art","most of the ancient Greek statues have been lost","gardens were once used as museums"],"Paragraph 2: they 'saw nothing shameful in it'."),
mc("Why did the Victoria and Albert Museum collect casts?",["For students who could not travel","To replace works of art that had been stolen","To sell them to other museums","To protect the originals"],"Paragraph 2: 'students who could never afford to travel to Italy'."),
mc("What does the writer say about Walter Benjamin?",["Part of his argument is often ignored","He was wrong about originals","He disliked all copies","He was mainly interested in the price of art"],"Paragraph 4: the 'second half of his argument deserves to be better known'."),
mc("The Ise Shrine is an example of",["a building that stays genuine although it is rebuilt","a copy that has deceived its visitors","an original that has been neglected by its government","a place that is closed to tourists"],"Paragraph 5: to worshippers it is 'the building itself'.")]},
{t:"Do the statements agree with the views of the writer? Choose Yes, No or Not Given.", qs:[
yn("People who were moved by the copy of Lascaux had been tricked.","No","Paragraph 1: 'I should like to argue that they were not.'"),
yn("Most museums regret that they destroyed their plaster casts.","Not Given","Some casts were smashed, but the writer does not mention regret."),
yn("Visitors should always be told when an object is a copy.","Yes","Paragraph 7: 'A copy that is not labelled is a lie.'"),
yn("Making a copy is a good reason for keeping an object that was taken from another country.","No","Paragraph 7: the writer calls this an 'excuse'."),
yn("Seeing an original is always the best way to learn about it.","No","Paragraph 8: it is 'not always the most instructive'.")]},
{t:"Complete each sentence with the correct ending.", opts:["depends on each object being unique.","were once brightly coloured.","revealed details that experts had missed.","can be explored by touch.","should be kept in storage.","are cheaper than the originals."], qs:[
sel("The art market","depends on each object being unique.","Paragraph 3: 'the idea that there is only one of each thing'."),
sel("Ancient Greek statues","were once brightly coloured.","Paragraph 5."),
sel("The work of Adam Lowe's team","revealed details that experts had missed.","Paragraph 6."),
sel("Unlike originals, copies","can be explored by touch.","Paragraph 6: 'nothing is lost if a copy is touched'.")]}],
gloss:gl(`prehistoric|ما قبل التاريخ|préhistorique|prehistórico|tarih öncesi
reproduction|نسخة مستنسخة|reproduction|reproducción|kopya, röprodüksiyon
shameful|مخزٍ|honteux|vergonzoso|utanç verici
cast|قالب، نسخة جبسية|moulage|vaciado, molde|döküm
substitute|بديل|substitut|sustituto|yerine geçen şey
privilege|امتياز|privilège|privilegio|ayrıcalık
genuine|أصيل، حقيقي|authentique|auténtico|hakiki
accurate|دقيق|précis|preciso|doğru, hassas
neglect|يهمل|négliger|descuidar|ihmal etmek
seldom|نادرًا|rarement|rara vez|nadiren`)}]},
writing:{ min:60, parts:[
{ id:"mock-w1", title:"Task 1", words:150, adv:"Spend about 20 minutes. Write at least 150 words.", q:"The bar chart shows how the students of one university travelled to their classes in 2005, 2015 and 2025. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
 chart:{ type:"bar", alt:"Bar chart of how students travelled in 2005, 2015 and 2025.", head:"Transport", years:["Car","Bus","Bicycle","On foot"], series:[["2005",[42,28,8,22]],["2015",[31,33,15,21]],["2025",[14,38,29,19]]] },
 model:"The bar chart compares four ways in which students at one university travelled to class in 2005, 2015 and 2025.\n\nOverall, the car went from being the most common choice to the least common one, while buses and bicycles became more popular. The proportion of students who walked changed very little.\n\nIn 2005, 42% of students drove to the university, far more than used any other form of transport. This figure fell to 31% in 2015 and then dropped by more than half, to just 14%, in 2025. Bus travel moved in the opposite direction. It rose steadily from 28% to 38%, and by 2015 it had already overtaken the car.\n\nThe most striking growth, however, was in cycling. Only 8% of students cycled in 2005, but the proportion almost doubled over the next ten years and reached 29% in 2025, when bicycles were used by twice as many students as cars. Walking, by contrast, declined only slightly, from 22% at the beginning of the period to 19% at the end." },
{ id:"mock-w2", title:"Task 2", words:250, adv:"Spend about 40 minutes. Write at least 250 words. This task counts twice as much as Task 1.", q:"Some people believe that public transport in cities should be free for everyone. Others think that the money would be better spent in other ways. Discuss both views and give your own opinion. Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
 model:"As cities become more crowded and more polluted, the idea of making buses and trains free has gained support. While I understand its appeal, I believe that better services would do more good than free ones.\n\nThose who favour free transport usually make two points. The first is environmental. If travelling by bus cost nothing, some drivers would leave their cars at home, and the air would become cleaner as a result. The second concerns fairness. For a family on a low income, the daily cost of getting to work or school can be a real burden, and free travel would allow such people to look for jobs further from home.\n\nOn the other hand, critics argue that the money is needed elsewhere. Tickets often pay for a large part of the cost of a network, and if this income disappeared, a city would have to raise taxes or cut something else, such as clinics or schools. Moreover, price is rarely the main reason why people drive. In my own city, a ticket is cheap, but many of my neighbours still use their cars because the bus comes only once an hour and is often late.\n\nI find this second argument more persuasive. A free bus that never arrives helps nobody. It would be wiser to spend public money on more frequent services, special lanes and longer hours, and to offer free or reduced fares to those who need them, such as students, older people and the unemployed.\n\nIn conclusion, although free transport for all is an attractive idea, limited funds should first be used to make public transport reliable. Once people can depend on it, many will be happy to pay a modest price." }]},
speaking:{ min:14, steps:[
["Part 1. Study or work","Let's talk about what you do. Do you work, or are you a student?",30],
["Part 1. Study or work","What do you enjoy most about your work or studies?",30],
["Part 1. Study or work","What would you like to be doing in five years' time?",30],
["Part 1. Food","Now let's talk about food. What kind of food do you eat most often?",30],
["Part 1. Food","Do you enjoy cooking? Why, or why not?",30],
["Part 1. Food","Has your taste in food changed since you were a child?",30],
["Part 1. Weather","Let's talk about the weather. What kind of weather do you like best?",30],
["Part 1. Weather","Does the weather ever change your plans or your mood?",30],
["Part 2. Long talk","Describe a journey that you remember well. You should say where you went, who you were with, and what happened on the way, and explain why you remember this journey so well.",120,60],
["Part 3. Discussion","We've been talking about a journey. Why do so many people enjoy travelling?",50],
["Part 3. Discussion","Can people learn more from travelling than from books?",50],
["Part 3. Discussion","What problems can tourism cause for the people who live in popular places?",50],
["Part 3. Discussion","Should people fly less in order to protect the environment?",50],
["Part 3. Discussion","How do you think the way we travel will change in the next thirty years?",50]],
 model:"I'd like to tell you about a train journey that I made with my grandfather when I was about twelve. We were going to visit his brother, who lived in a small town in the mountains, and it was supposed to take four hours.\n\nIn fact, it took eleven. There was heavy snow, and halfway there the train stopped in the middle of nowhere. At first everybody was annoyed. People kept looking at their watches and complaining to the guard. But after an hour or so, the mood changed completely. A woman opposite us opened a bag and shared out some bread and cheese, somebody else had a guitar, and my grandfather, who was normally a very quiet man, began telling stories about his childhood.\n\nI'd never heard any of them before. He told us how he used to walk to school through snow like that, and how he and his brother once got lost.\n\nWe finally arrived at midnight, freezing cold and extremely tired. The reason I remember it so well is that my grandfather died a couple of years later. If the train had been on time, I would probably never have got to know him in the way I did that day. So whenever I'm delayed now, I try not to complain." }
};
