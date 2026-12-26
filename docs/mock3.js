// IELTS-style Academic mock exam, Test 3. Original material, in the same shape as mock.js.
const MOCK3 = {
listening:{ min:32, parts:[
{ title:"Part 1. Joining a cookery course", intro:"You will hear a man phoning a college about an evening cookery course.", lines:[
[W,"Good morning, Fairfield Community College. How can I help you?"],
[R1,"Hello. I'd like some information about your evening cookery courses, please."],
[W,"Certainly. We've got three starting next month: Italian, vegetarian and baking. Which one interests you?"],
[R1,"I was going to ask about the Italian one, but a friend told me that it's full of people who can already cook. I think I'd rather learn baking."],
[W,"Baking's a good choice for beginners. It's on Tuesday evenings."],
[R1,"Oh, that's lucky. Tuesday's the only night I'm free. What time does it start?"],
[W,"The kitchen opens at half past six, but the class itself begins at quarter to seven. It lasts two hours."],
[R1,"Quarter to seven. And how many weeks is it?"],
[W,"It used to be ten, but we've cut it to eight weeks, because people were missing the last classes."],
[R1,"Eight weeks. And what does it cost?"],
[W,"The full price is a hundred and twenty pounds. If you book before the end of this month, it's ninety-five."],
[R1,"I'll book now, then. Does that cover the ingredients?"],
[W,"Yes, everything except butter. The teacher likes people to bring their own, because some prefer to use a vegetable one."],
[R1,"All right. Anything else I should bring?"],
[W,"You'll need an apron. And bring a box as well, so that you can carry home what you've made."],
[R1,"An apron and a box. Who's the teacher, by the way?"],
[W,"Her name's Rosa Tilney. That's T, I, L, N, E, Y. She used to work in a hotel, and now she has her own shop in town."],
[R1,"Tilney. I think I've seen it, in fact. Where are the classes held? In the main building?"],
[W,"Not any more. The new kitchens are in the Garden Block. It's behind the sports hall."],
[R1,"The Garden Block. OK. Is there parking?"],
[W,"There is, and it's free after six. You just need to give us your car's number so that nobody puts a ticket on it."],
[R1,"I'll come by motorbike, actually."],
[W,"No problem at all. Now, could I take a contact number?"],
[R1,"It's oh seven seven, five two four, nine one six."],
[W,"Oh seven seven, five two four, nine one six. Lovely. And is there anything you can't eat?"],
[R1,"I'm not supposed to have eggs. Will that be difficult?"],
[W,"Not really. Rosa has plenty of recipes without eggs. I'll let her know."]],
groups:[{t:"Complete the form. Write ONE WORD AND/OR A NUMBER for each answer.", qs:[
gap("Course: ______",["baking"],"He decides against the Italian course."),
gap("Day: ______",["tuesday","tuesdays"],"'It's on Tuesday evenings.'"),
gap("Class begins at: ______ p.m.",["6:45","6.45","quarter to seven"],"The kitchen opens at 6.30, 'but the class itself begins at quarter to seven'."),
gap("Length: ______ weeks",["8","eight"],"'It used to be ten, but we've cut it to eight weeks.'"),
gap("Price if booked this month: £______",["95","ninety-five","ninety five"],"The full price is £120."),
gap("Ingredient not included: ______",["butter"],"'Everything except butter.'"),
gap("Bring: an ______ and a box",["apron"],"'You'll need an apron.'"),
gap("Teacher: Rosa ______",["tilney"],"She spells it: T, I, L, N, E, Y."),
gap("Place: the ______ Block",["garden"],"'The new kitchens are in the Garden Block.'"),
gap("Student cannot eat: ______",["eggs","egg"],"'I'm not supposed to have eggs.'")]}],
gloss:gl(`beginner|مبتدئ|débutant|principiante|yeni başlayan
ingredient|مكوّن|ingrédient|ingrediente|malzeme
apron|مئزر|tablier|delantal|önlük
except|ما عدا|sauf|excepto|hariç
hold (a class)|يعقد (درسًا)|donner (un cours)|impartir (una clase)|(ders) yapmak
recipe|وصفة|recette|receta|yemek tarifi`)},
{ title:"Part 2. A new library", intro:"You will hear a librarian giving a talk to local people about their new library.", lines:[
[H,"Good evening, and thank you for joining us. In two weeks' time the new Westbrook Library will open, and I'd like to tell you what to expect."],
[H,"First, the building. Some of you were hoping for something completely modern, and others wanted us to restore the old library. In the end we did neither. We've moved into the former bus station, which had been empty for eleven years. The glass roof is the original one, and it fills the place with light."],
[H,"Many people have asked whether the new library has more books. To be honest, it has slightly fewer. What we do have is far more space for sitting and studying: two hundred seats, where the old building had just sixty."],
[H,"The opening hours will change too. We'll still close at six from Monday to Friday, and on Saturdays at four. But for the first time we'll be open on Sundays, from ten until two. That was the most popular request in our survey."],
[H,"I should explain the new cards. Your old library card won't work after the thirtieth. You don't need to fill in a form or pay anything. Simply bring the old card to the desk, and we'll exchange it. Please don't throw it away, or it'll take us much longer to find your records."],
[H,"And there's one rule I'd like to mention. You may now bring drinks into the library, as long as they have a lid. You can use your phone quietly in most areas. But hot food isn't allowed anywhere, because of the smell."],
[H,"Now let me take you on a short tour. Imagine you've just come in. On the ground floor, to your right, is the Children's Corner. On Wednesday mornings somebody reads stories there, and I'm delighted to say that it's done entirely by volunteers, most of them retired teachers."],
[H,"To the left is the Workshop. It has a three-D printer and sewing machines. Before you use those, you have to do a short training session, for safety reasons. It takes about an hour."],
[H,"Up on the first floor you'll find the Quiet Room. If you want to work there, you'll need to reserve a seat on our website. We only have thirty in that room, and we expect it to be busy during the exam period."],
[H,"Next to it is the History Room, with maps and newspapers going back to 1840. Those are too delicate to leave the building, so you can read them there but you can't borrow them."],
[H,"And at the top is the Roof Café. It's run by a local bakery, not by us, and it stays open in the evening after the library itself has closed. There's a separate staircase from the street."],
[H,"I hope that you'll all come to the opening. Now, I'm happy to take questions."]],
groups:[{t:"Choose the correct answer.", qs:[
mc("What was the new library building in the past?",["A bus station","A school","A glass factory","A hotel"],"'We've moved into the former bus station.'"),
mc("What does the new library have more of?",["Places to sit","Books","Computers","Members of staff"],"Two hundred seats instead of sixty, but 'slightly fewer' books."),
mc("What is new about the opening hours?",["The library will open on Sundays","It will close later on weekdays","It will open earlier in the morning","It will close all day on Saturdays"],"'For the first time we'll be open on Sundays.'"),
mc("To get a new card, people should",["bring their old card","fill in a form","pay a small amount","send an email"],"'Simply bring the old card to the desk.'"),
mc("What is NOT allowed in the library?",["Hot food","Cold drinks","Mobile phones","Large bags"],"'Hot food isn't allowed anywhere.'")]},
{t:"What does the speaker say about each area? Choose the correct answer.", opts:["run by volunteers","training is needed first","seats must be reserved","items cannot be borrowed","open later than the library","for members only","not finished yet"], qs:[
sel("Children's Corner","run by volunteers","The story reading is done 'entirely by volunteers'."),sel("Workshop","training is needed first","'You have to do a short training session.'"),sel("Quiet Room","seats must be reserved","'You'll need to reserve a seat on our website.'"),sel("History Room","items cannot be borrowed","'You can read them there but you can't borrow them.'"),sel("Roof Café","open later than the library","It 'stays open in the evening after the library itself has closed'.")]}],
gloss:gl(`restore|يرمّم|restaurer|restaurar|restore etmek
former|سابق|ancien|antiguo|eski
request|طلب|demande|petición|istek
exchange|يستبدل|échanger|cambiar|değiştirmek
lid|غطاء|couvercle|tapa|kapak
delicate|هشّ|fragile|delicado|hassas, narin`)},
{ title:"Part 3. After a field trip", intro:"You will hear two geography students, Nadia and Ben, talking to their tutor after a field trip.", lines:[
[G1,"Hello, Nadia. Hello, Ben. Sit down. I want to hear about the field trip to the coast. Nadia, how did it go?"],
[W,"It went well in the end, Doctor Hart, but the first day was a disaster. We'd planned to measure the beach at low tide, and by the time we got there the water was already coming in."],
[G1,"Was the bus late?"],
[W,"No, the bus was fine. We'd read the tide table for the wrong month."],
[H,"That was my fault, I'm afraid. I printed it."],
[G1,"Well, you won't do that again. What did you do instead?"],
[H,"We could have gone back to the hostel, but we decided to interview people who live near the cliffs. We'd planned to do that on the last day, so nothing was lost."],
[G1,"Very sensible. And what did they tell you?"],
[W,"I'd expected them to be frightened, because the cliff loses about a metre every year. But most of them were angry. They feel that nobody asks for their opinion."],
[H,"One man had written eleven letters to the council, and he hadn't had a single reply."],
[G1,"That's useful material. Now, your measurements. Are you happy with them?"],
[H,"Fairly happy. The equipment worked, and the weather was kind. I only wish we'd measured in more places. We did four, and I think eight would've given us a clearer picture."],
[W,"I agree. If we did it again, I'd do that, even if it took another day."],
[G1,"Then say so in your report. Examiners like students who can see the limits of their own work. Have you compared your results with older ones?"],
[W,"We tried. There's a study from 1995, but it measured from a different point, so the numbers don't match."],
[G1,"Ah. In that case, don't use the figures. Look for old photographs. The county archive has hundreds, and you can see where the edge of the cliff used to be."],
[H,"That's a brilliant idea. We hadn't thought of photographs."],
[G1,"Now, let's plan the report. You've got four chapters left. The background chapter first. What's your feeling about that?"],
[W,"It's written, but it's far too long. Nearly four thousand words."],
[G1,"Then cut it by half. You don't need the whole history of the village. What about the methods chapter?"],
[H,"We've described everything, but there are no pictures. Perhaps we should put in a map, to show where we measured."],
[G1,"Definitely. A reader can't follow it without one. And the results?"],
[W,"I've done the tables. I wasn't sure about the order, though."],
[G1,"I looked at your draft. The tables are good, and the order's perfectly clear. I wouldn't touch that chapter at all."],
[W,"Oh, good. That's a relief."],
[G1,"And finally the conclusion."],
[H,"We've each written one, and they don't agree. Mine says that the village should build a wall, and Nadia thinks it should be moved."],
[G1,"You can't hand in two. Sit down together, decide what you both believe, and write it again from the beginning."],
[W,"That'll be an interesting conversation."],
[G1,"I'm sure it will. Send me the whole thing by the fifteenth."]],
groups:[{t:"Choose the correct answer.", qs:[
mc("Why was the first day a problem?",["They had looked at the wrong information","The bus arrived late","The weather was too bad for them to work","Their equipment was broken"],"'We'd read the tide table for the wrong month.'"),
mc("What did they do instead of measuring?",["They spoke to local people","They returned to the hostel","They took photographs of the cliffs","They visited the council"],"'We decided to interview people who live near the cliffs.'"),
mc("How did most residents feel?",["Angry that nobody listens to them","Frightened of losing their homes to the sea","Proud of their village","Hopeful about the future"],"'I'd expected them to be frightened … But most of them were angry.'"),
mc("What would the students do differently next time?",["Measure in more places","Use better equipment","Go at another time of year","Stay for a shorter time"],"'I only wish we'd measured in more places.'"),
mc("What is wrong with the study from 1995?",["It used a different starting point","It contains several serious mistakes","It is about another village","It cannot be found any more"],"'It measured from a different point, so the numbers don't match.'"),
mc("What does the tutor suggest they use?",["Old photographs","Newer figures","Letters to the council","Satellite pictures"],"'Look for old photographs. The county archive has hundreds.'")]},
{t:"What should the students do with each chapter of the report?", opts:["make it shorter","add a map","leave it as it is","write it again together","move it to the end","check the spelling"], qs:[
sel("Background","make it shorter","'Then cut it by half.'"),sel("Methods","add a map","'A reader can't follow it without one.'"),sel("Results","leave it as it is","'I wouldn't touch that chapter at all.'"),sel("Conclusion","write it again together","'Sit down together … and write it again from the beginning.'")]}],
gloss:gl(`tide|المدّ والجزر|marée|marea|gelgit
cliff|جرف|falaise|acantilado|uçurum, falez
hostel|نُزُل|auberge|albergue|hostel, pansiyon
equipment|معدّات|matériel|equipo|ekipman
archive|أرشيف|archives|archivo|arşiv
draft|مسوّدة|brouillon|borrador|taslak`)},
{ title:"Part 4. Lecture: reading the climate in ice", intro:"You will hear part of a lecture about climate science.", lines:[
[R1,"In the last lecture we saw that thermometers have only been in common use for about three hundred years. So how can anybody claim to know what the climate was like a hundred thousand years ago? One of the best answers comes from ice."],
[R1,"In the middle of Greenland and Antarctica it's so cold that the snow never melts. Each year a new layer falls on top of the old one, and the weight slowly presses the lower layers into ice. The result is rather like a book in which every page is a year. By drilling down and bringing up a long, thin cylinder of ice, which we call a core, scientists can read that book."],
[R1,"The deepest layers in Antarctica are remarkably old. A European project drilled more than three kilometres down and reached ice that had fallen as snow around eight hundred thousand years ago."],
[R1,"So what does the ice tell us? First, temperature. Water contains two common forms of oxygen, one slightly heavier than the other. The balance between the two changes with temperature, so by measuring the oxygen in each layer, we can work out how cold it was when the snow fell."],
[R1,"Secondly, and this is what makes ice so special, it contains real samples of ancient air. As the snow is pressed together, tiny bubbles are trapped inside. When we crush the ice in a laboratory, the air is released, and we can measure how much carbon dioxide there was at the time. No other natural record gives us this so directly."],
[R1,"Thirdly, there's dust. A lot of dust suggests that the world was dry and windy. And from time to time there's a layer of ash, which tells us that there was a large volcanic eruption. Since the dates of some eruptions are known from written history, these layers also help us to check that we've counted the years correctly."],
[R1,"Collecting a core is difficult work. The drill is lowered on a cable, and it brings up only a few metres at a time. The ice must be kept frozen on its journey by ship and lorry, all the way to the laboratory. In 2017 a freezer in Canada broke down over a weekend, and part of a valuable collection turned into water. Since then, many institutes have been more careful about sharing their samples between several buildings."],
[R1,"There's another reason for urgency. Ice isn't found only at the poles. There are glaciers on high mountains in the Andes, the Alps and even in Africa, and they hold records of their own regions. But they're melting quickly. A group of scientists has started to collect cores from these mountains and send them to Antarctica. There they'll be stored in a cave under the snow, where no electricity is needed to keep them cold."],
[R1,"The idea is that scientists who haven't yet been born will be able to study them, using methods that we can't imagine. It's a kind of library, if you like, but one for the future."]],
groups:[{t:"Complete the notes. Write ONE WORD ONLY for each answer.", qs:[
gap("The lecturer compares layers of ice to the pages of a ______.",["book"],"'Rather like a book in which every page is a year.'"),
gap("A long cylinder of ice is called a ______.",["core"],"'A long, thin cylinder of ice, which we call a core.'"),
gap("Past temperatures are calculated from two forms of ______.",["oxygen"],"'By measuring the oxygen in each layer.'"),
gap("Ancient air is trapped in small ______.",["bubbles"],"'Tiny bubbles are trapped inside.'"),
gap("A lot of ______ shows that the world was dry and windy.",["dust"],"'A lot of dust suggests that the world was dry and windy.'"),
gap("Layers of ______ from volcanoes help scientists to check dates.",["ash"],"'A layer of ash … tells us that there was a large volcanic eruption.'"),
gap("The drill is lowered on a ______.",["cable"],"'The drill is lowered on a cable.'"),
gap("In 2017, ice was lost when a ______ broke down.",["freezer"],"'A freezer in Canada broke down over a weekend.'"),
gap("Mountain ice will be stored in a ______ in Antarctica.",["cave"],"'Stored in a cave under the snow.'"),
gap("The collection is described as a ______ for the future.",["library"],"'It's a kind of library … one for the future.'")]}],
gloss:gl(`layer|طبقة|couche|capa|katman
drill|يحفر، مثقاب|forer, foreuse|perforar, taladro|delmek, matkap
sample|عيّنة|échantillon|muestra|örnek
trap|يحبس|piéger|atrapar|hapsetmek
eruption|ثوران بركاني|éruption|erupción|patlama (yanardağ)
glacier|نهر جليدي|glacier|glaciar|buzul
urgency|إلحاح، استعجال|urgence|urgencia|aciliyet`)}]},
reading:{ min:60, parts:[
{ title:"Passage 1. Food that would not spoil", intro:"Spend about 20 minutes on questions 1–13.", text:[
"For most of human history, the problem of food was not only how to get it but how to keep it. Meat was salted or smoked, fruit was dried, and vegetables were stored in vinegar. All of these methods worked, but they changed the taste of the food and destroyed much of its goodness. Sailors on long voyages, who lived for months on salted beef and dry biscuits, often fell seriously ill.",
"Armies had the same difficulty on land, and it was the French government that decided to do something about it. In the 1790s it offered a prize of 12,000 francs to anyone who could find a better way of preserving food. The man who eventually received the money was Nicolas Appert, a confectioner, who had spent some fifteen years on the question. He put soup, vegetables, fruit and even milk into glass bottles, sealed them tightly with cork and wax, and heated them in boiling water for several hours.",
"The method was a success. Bottles were sent to sea with the French navy, and after months on board the contents were declared to be almost as fresh as when they had been packed. In 1810 Appert was given his prize, on condition that he made his discovery public. He published a book in the same year and used the money to improve his factory outside Paris. What he could not do was explain why the method worked. He believed that heat and the absence of air were both important, but it was another half a century before Louis Pasteur showed that food is spoiled by living things too small to see, and that heat kills them.",
"Glass, however, is heavy and breaks easily. Within months of the appearance of Appert's book, a London merchant named Peter Durand had obtained a patent for preserving food in containers of various materials, including iron coated with a thin layer of tin. Durand did not go into production himself. He sold the patent for £1,000 to a group that included the engineer Bryan Donkin, whose factory in south London was sending tins of beef to the British navy by 1813.",
"These early tins were made entirely by hand. A skilled worker cut the metal, bent it round a cylinder and joined the edges, and could produce perhaps six in an hour. The finished tin was so thick that it sometimes weighed more than the food inside it. It was also, for many years, extremely hard to open. Soldiers used knives, and one tin of veal that was taken on an Arctic expedition in the 1820s carried the instruction to cut round the top with a chisel and hammer. A tool made specially for the purpose did not appear until the 1850s, some forty years after the tin itself.",
"Because of their price, tins remained for a long time a luxury for the rich or a necessity for explorers. They also suffered a serious blow to their reputation. In 1852, inspectors at a naval store in Portsmouth opened several hundred tins of meat and found that nearly all of them were rotten. The supplier had used very large tins, and the heat had not reached the middle. The newspapers reported the story with enthusiasm, and the public lost confidence.",
"It was war, once again, that changed matters. During the American Civil War of the 1860s, millions of soldiers ate tinned food for the first time, and they took the habit home with them. At the same time, machines were beginning to replace hand work, and the time needed for cooking was cut from hours to minutes when a chemical was added to the water to make it boil at a higher temperature. By the end of the century, tinned salmon from Alaska and tinned fruit from California were ordinary items in the kitchens of working families in Europe.",
"The tin is no longer exciting. Freezing, which keeps more of the original taste, has taken over many of its uses, and the containers themselves are now more likely to be made of steel or aluminium with a plastic lining. Yet the principle has not changed since Appert closed his first bottle: seal it, heat it and leave it alone. A tin of meat from 1824 was opened by scientists in the 1930s. They were careful enough not to eat it themselves, but they did give it to a cat and some rats, which suffered no ill effects at all."],
groups:[{t:"Do the statements agree with the passage? Choose True, False or Not Given.", qs:[
tf("Older ways of keeping food had no effect on its taste.","False","Paragraph 1: 'they changed the taste of the food'."),
tf("Appert had to publish his method in order to receive the prize.","True","Paragraph 3: 'on condition that he made his discovery public'."),
tf("Appert understood exactly why his method worked.","False","Paragraph 3: 'What he could not do was explain why the method worked.'"),
tf("Appert and Durand had met before 1810.","Not Given","The passage says that Durand's patent followed Appert's book, but nothing about a meeting."),
tf("Durand produced tins in his own factory.","False","Paragraph 4: he 'did not go into production himself'."),
tf("The meat at Portsmouth was bad because the tins had not been heated enough in the middle.","True","Paragraph 6: 'the heat had not reached the middle'.")]},
{t:"Complete the notes. Choose ONE WORD ONLY from the passage for each answer.", qs:[
gap("Appert's containers were made of ______.",["glass"],"Paragraph 2: 'glass bottles'."),
gap("He closed them with wax and ______.",["cork"],"Paragraph 2: 'sealed them tightly with cork and wax'."),
gap("Donkin's factory supplied tins of beef to the ______.",["navy"],"Paragraph 4."),
gap("An Arctic tin had to be opened with a hammer and a ______.",["chisel"],"Paragraph 5."),
gap("Cooking became quicker when a ______ was added to the water.",["chemical"],"Paragraph 7."),
gap("______ keeps the taste of food better than tins do.",["freezing"],"Paragraph 8: it 'keeps more of the original taste'."),
gap("Meat from 1824 was tested on some rats and a ______.",["cat"],"Paragraph 8.")]}],
gloss:gl(`preserve|يحفظ|conserver|conservar|muhafaza etmek
spoil|يفسد|gâter, s'abîmer|estropearse|bozulmak
vinegar|خلّ|vinaigre|vinagre|sirke
seal|يغلق بإحكام|sceller|sellar|sıkıca kapatmak
cork|فلّين|bouchon, liège|corcho|mantar
merchant|تاجر|marchand|comerciante|tüccar
tin|علبة معدنية، قصدير|boîte de conserve, étain|lata, estaño|konserve kutusu, kalay
expedition|بعثة استكشافية|expédition|expedición|keşif gezisi
rotten|فاسد، متعفّن|pourri|podrido|çürük
lining|بطانة|revêtement|revestimiento|iç kaplama`)},
{ title:"Passage 2. Saving the world's seeds", intro:"Spend about 20 minutes on questions 14–26. The passage has seven sections, A–G.", letters:true, text:[
"On a frozen island between Norway and the North Pole, a concrete doorway sticks out of the side of a mountain. Behind it, a tunnel leads more than a hundred metres into the rock, to three rooms kept at eighteen degrees below zero. On the shelves stand boxes from almost every country on Earth, including some that are not on speaking terms. They contain seeds. The Svalbard Global Seed Vault, which opened in 2008, holds copies of more than a million kinds of crop, and its purpose is simple: if a collection somewhere else is lost, it can be replaced.",
"The need for such collections is not obvious to everyone. A supermarket seems to offer more choice than ever. Yet the variety on the shelves hides a lack of variety in the fields. Of the thousands of plants that people have eaten, just three, rice, wheat and maize, now provide about half of the calories that we get from plants. Farmers, moreover, tend to grow a small number of modern types that give large harvests. As these spread, the local ones that were grown for centuries are abandoned, and once the last seeds have died, they are gone for ever.",
"Why does it matter? Because uniform crops are fragile. If every plant in a field is the same, a disease that can kill one of them can kill them all. In 1970 a fungus destroyed about fifteen per cent of the maize harvest in the United States, since most of the country's farmers were growing types that shared the same weakness. Plant breeders look for protection in old or wild relatives of the crop. A thin, unattractive grass from a dry hillside may turn out to carry exactly the quality that a modern wheat needs in order to survive a drought.",
"The first person to understand this on a global scale was a Russian, Nikolai Vavilov. Between the 1910s and the 1930s he visited more than fifty countries and brought back seeds from each of them, creating in Leningrad what was then the largest collection in the world. His end was tragic: he fell out of favour with Stalin's government and died in prison in 1943. During the same years, his colleagues guarded the collection while the city was surrounded by the German army. Several of them died of hunger in rooms full of rice, peas and corn that they refused to eat.",
"Seeds are alive, and that makes them awkward things to store. If they are dried and frozen, many kinds can sleep for decades and some for centuries, but none of them lasts for ever. A sample must be tested every few years. When too few of the seeds are able to grow, the rest have to be planted, so that a fresh supply can be harvested. This is slow and expensive work, and it is easily neglected when money is short. Certain important plants, among them coffee and cocoa, produce seeds that die if they are dried, so they have to be kept as living trees.",
"The value of a second copy was proved sooner than anyone had expected. An international centre near Aleppo, in Syria, had one of the world's finest collections of wheat, barley and beans from dry regions. As the war made it impossible to work there, its scientists, who had already sent copies to Svalbard, asked to have some of them back. In 2015 the first boxes were taken out of the mountain. The seeds were planted in Lebanon and Morocco, and two years later fresh ones were returned to the Arctic.",
"Not everybody is satisfied with this approach. Critics point out that a seed in a freezer has stopped changing, whereas one in a field continues to adapt to new insects, new diseases and a warmer climate. They argue that more help should be given to the small farmers who still grow old varieties, and who have been, after all, the guardians of this wealth for ten thousand years. Those who run the seed banks do not disagree. A frozen collection, they say, is an insurance policy. Nobody buys insurance instead of a house."],
groups:[{t:"Choose the correct heading for each section.", opts:["i. The dangers of growing the same thing","ii. A backup inside a mountain","iii. A collector and the people who protected his work","iv. Why storage is never finished","v. The copy that was needed early","vi. Freezers are not enough","vii. Fewer kinds of food than we think","viii. How seeds are sold around the world","ix. A new way to grow coffee"], qs:[
sel("Section A","ii. A backup inside a mountain","The vault holds copies in case another collection is lost."),
sel("Section B","vii. Fewer kinds of food than we think","Three plants give about half of our plant calories."),
sel("Section C","i. The dangers of growing the same thing","'Uniform crops are fragile.'"),
sel("Section D","iii. A collector and the people who protected his work","Vavilov and his colleagues."),
sel("Section E","iv. Why storage is never finished","Samples must be tested and grown again."),
sel("Section F","v. The copy that was needed early","'Proved sooner than anyone had expected.'"),
sel("Section G","vi. Freezers are not enough","Critics want more help for farmers.")]},
{t:"Match each statement with the correct place.", opts:["Leningrad","Svalbard","The United States","Lebanon"], qs:[
sel("People died rather than eat the seeds that they were protecting.","Leningrad","Section D."),
sel("A disease damaged a crop because most farmers grew similar plants.","The United States","Section C: the maize harvest of 1970."),
sel("New seeds were produced from copies that had been stored elsewhere.","Lebanon","Section F: 'planted in Lebanon and Morocco'.")]},
{t:"Complete the summary. Choose ONE WORD ONLY from the passage for each answer.", qs:[
gap("Seeds that have been dried and ______ may live for many years.",["frozen"],"Section E."),
gap("The seeds of coffee and ______ cannot be stored in this way.",["cocoa"],"Section E."),
gap("Supporters compare a seed bank to an ______ policy.",["insurance"],"Section G.")]}],
gloss:gl(`vault|قبو محصّن|chambre forte|bóveda|kasa dairesi
crop|محصول|culture|cultivo|ekin, mahsul
harvest|حصاد|récolte|cosecha|hasat
abandon|يتخلّى عن|abandonner|abandonar|terk etmek
fungus|فطر|champignon|hongo|mantar
drought|جفاف|sécheresse|sequía|kuraklık
tragic|مأساوي|tragique|trágico|trajik
supply|إمداد، مخزون|provision|suministro|stok, tedarik
adapt|يتكيّف|s'adapter|adaptarse|uyum sağlamak
insurance|تأمين|assurance|seguro|sigorta`)},
{ title:"Passage 3. Do we really learn from failure?", intro:"Spend about 20 minutes on questions 27–40.", text:[
"Failure has never been so fashionable. Business leaders describe their early disasters with obvious pride, and there are conferences at which speakers compete to have made the worst mistakes. 'Fail fast' is printed on posters and coffee cups. Behind it all lies a comfortable belief: that failure is a great teacher, and that those who fail today will, for that very reason, do better tomorrow. It is a kind thought. The evidence for it, unfortunately, is thin.",
"In 2019 the psychologists Lauren Eskreis-Winkler and Ayelet Fishbach published a series of experiments with a simple design. Volunteers were given questions with only two possible answers, so that being told 'wrong' contained exactly as much information as being told 'right'. Later they were tested again. Those who had been told that they were right remembered the correct answers well. Those who had been told that they were wrong learned much less, and sometimes nothing at all. The effect disappeared when people watched somebody else fail. They could learn from a stranger's mistakes perfectly well. It was their own that they could not bear to look at.",
"This suggests that the difficulty lies not in failure itself but in the feelings that come with it. A mistake threatens our picture of ourselves as capable people, and the quickest way to protect the picture is to stop paying attention. We forget the exam, we avoid the colleague, we tell ourselves that the job was not worth having. None of this is stupid. It allows us to get out of bed the next morning. But it is the opposite of learning.",
"There is a second problem, which has to do with the stories we hear. The founder who failed three times before making a fortune is invited to give a speech. The founder who failed three times and then a fourth is not. Since we meet only the first, we conclude that failure leads to success, when all we have really discovered is that successful people have usually failed at something. So has everybody else. Researchers at Harvard who examined the records of thousands of new companies found that people whose first business had failed were only slightly more likely to succeed with their next one than complete beginners. Those who had already succeeded did considerably better than either.",
"Must we give up, then, on the idea that mistakes can teach? Not at all, but we should ask under what conditions they do so. The most instructive example I know is aviation. Since 1976, pilots and other airline workers in the United States have been encouraged to report their own errors to a system run not by their employer, nor by the body that can take away their licence, but by the space agency, NASA. Names are removed, and people who report an honest mistake promptly are, in most cases, protected from punishment. More than a million reports have been sent in, and flying has become astonishingly safe.",
"What is striking about this system is how little it asks of the individual. Nobody expects the pilot who made the mistake to be inspired by it. The lesson is collected, studied by people whose pride is not at stake, and passed on to others who can hear it calmly. In other words, it turns my failure, from which I am likely to learn little, into somebody else's, from which you can learn a great deal. Hospitals have tried to copy the idea, with mixed results, chiefly because staff often do not believe that they will be protected.",
"There is a lesson here for schools and offices, and it is not that failure should be celebrated. A child whose drawing is laughed at gains nothing from being told that failure is wonderful. What helps is to make the mistake small, to look at it soon, and to separate it as far as possible from the person who made it. A teacher who says 'this step went wrong, and here is why' has done more than any poster.",
"I suspect that the fashion for failure is really a fashion for success. We enjoy these stories because we know how they end. Real failure, the kind that has not yet turned into an anecdote, is dull and painful, and those who are in the middle of it do not need a slogan. They need time, a clear explanation and another chance."],
groups:[{t:"Choose the correct answer.", qs:[
mc("In the first paragraph, the writer suggests that the popular view of failure is",["pleasant but not well supported","old-fashioned and rather dangerous","based on careful research","useful only for business leaders"],"'It is a kind thought. The evidence for it, unfortunately, is thin.'"),
mc("In the 2019 experiments, people learned little when",["they were told that their own answer was wrong","they watched another person fail","the questions had only two possible answers","they were told that they were right"],"Paragraph 2: those told that they were wrong 'learned much less'."),
mc("According to paragraph 3, people ignore their mistakes in order to",["protect their opinion of themselves","save time for other tasks","hide them from their employers and colleagues","avoid having to apologise"],"'The quickest way to protect the picture is to stop paying attention.'"),
mc("What did the Harvard researchers find?",["Earlier success helps more than earlier failure","Most new companies fail three times","Beginners do better than people with experience","Failure makes later success very likely"],"Paragraph 4: those who had already succeeded 'did considerably better'."),
mc("Why have hospitals had mixed results with error reports?",["Staff do not feel safe enough to report","The system is too expensive for them to run","Doctors make too few mistakes","The reports are not studied"],"Paragraph 6: 'staff often do not believe that they will be protected'.")]},
{t:"Do the statements agree with the views of the writer? Choose Yes, No or Not Given.", qs:[
yn("People who forget their failures are behaving foolishly.","No","Paragraph 3: 'None of this is stupid.'"),
yn("We hear more often about people who failed and later succeeded than about those who did not.","Yes","Paragraph 4: only the successful founder 'is invited to give a speech'."),
yn("The American system for pilots should be used in every country.","Not Given","The writer praises the system but does not discuss other countries."),
yn("Children should be told that failure is wonderful.","No","Paragraph 7: a child 'gains nothing' from being told this."),
yn("Stories of failure are popular because we know that they end well.","Yes","Paragraph 8: 'We enjoy these stories because we know how they end.'")]},
{t:"Complete each sentence with the correct ending.", opts:["are studied by people who did not make them.","should be small and examined quickly.","are remembered better than wrong ones.","need time and another chance.","should be kept secret from colleagues.","usually become successful in the end."], qs:[
sel("In the experiments, answers that people got right","are remembered better than wrong ones.","Paragraph 2."),
sel("In aviation, mistakes","are studied by people who did not make them.","Paragraph 6: 'people whose pride is not at stake'."),
sel("For learning at school, mistakes","should be small and examined quickly.","Paragraph 7: 'make the mistake small … look at it soon'."),
sel("People who are failing now","need time and another chance.","Paragraph 8.")]}],
gloss:gl(`fashionable|رائج|à la mode|de moda|moda olan
threaten|يهدّد|menacer|amenazar|tehdit etmek
capable|قادر، كفء|capable|capaz|yetenekli
fortune|ثروة|fortune|fortuna|servet
considerably|بشكل كبير|considérablement|considerablemente|önemli ölçüde
aviation|طيران|aviation|aviación|havacılık
licence|رخصة|licence, permis|licencia|lisans, ehliyet
at stake|على المحكّ|en jeu|en juego|tehlikede, söz konusu
anecdote|طُرفة، حكاية|anecdote|anécdota|anekdot
slogan|شعار|slogan|eslogan|slogan`)}]},
writing:{ min:60, parts:[
{ id:"mock-w1", title:"Task 1", words:150, adv:"Spend about 20 minutes. Write at least 150 words.", q:"The table shows the percentage of people in four age groups who took part in five free-time activities at least once a week in 2025. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
 chart:{ type:"table", head:"Activity", years:["Watching television","Playing sport","Reading books","Playing video games","Gardening"], series:[["16–24",[48,52,24,71,3]],["25–44",[61,39,27,42,14]],["45–64",[78,26,35,17,38]],["65 and over",[91,12,54,6,49]]] },
 model:"The table compares how often people of four different ages took part in five leisure activities in 2025.\n\nOverall, watching television was the most popular activity in every group except the youngest one. Television, reading and gardening became more common with age, whereas sport and video games were mainly activities for the young.\n\nAmong people aged 16 to 24, video games came first, at 71%, followed by sport, at 52%. Both figures fell steadily in the older groups. Only 6% of people aged 65 and over played video games every week, which was about one twelfth of the figure for the youngest group, and just 12% of them played sport.\n\nThe opposite pattern can be seen in the other activities. The proportion of people who watched television rose from just under half of the youngest group to 91% of the oldest. Similarly, reading was more than twice as common among those aged 65 and over, at 54%, as it was among 16- to 24-year-olds. The greatest difference of all was in gardening, which was done by almost half of the oldest group but by only 3% of the youngest." },
{ id:"mock-w2", title:"Task 2", words:250, adv:"Spend about 40 minutes. Write at least 250 words. This task counts twice as much as Task 1.", q:"More and more people now work from home for some or all of the week. Do the advantages of this development outweigh the disadvantages? Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
 model:"In the last few years, working from home has changed from a rare privilege into a normal part of many jobs. Although it creates some real difficulties, I believe that its advantages are greater, provided that people do not work alone all the time.\n\nThe main drawback is isolation. An office is not only a place to work but also a place where people make friends, ask quick questions and learn by watching others. This matters especially to those at the beginning of their careers. A friend of mine started her first job from her bedroom and told me that, after six months, she had still not met her manager. In addition, some people find it hard to stop working when their kitchen table is also their desk.\n\nThe benefits, however, are considerable. The most obvious is time. A person who no longer spends two hours a day on a crowded train can use those hours to sleep, exercise or look after children. Fewer journeys also mean less traffic and cleaner air for everybody. Furthermore, remote work opens doors to people who were previously shut out, such as those with disabilities, or those who live in regions with few employers.\n\nMost of the disadvantages can also be reduced. Many companies now ask their staff to come in on two fixed days a week, and use them for meetings and training. This keeps the team together while leaving the other days free for quiet work.\n\nIn conclusion, working from home can be lonely, but it saves time, reduces pollution and gives more people the chance to have a good job. If it is combined with regular contact, its advantages clearly outweigh its disadvantages." }]},
speaking:{ min:14, steps:[
["Part 1. Your home town","Let's talk about your home town. Where do you come from?",30],
["Part 1. Your home town","What is there for young people to do in your home town?",30],
["Part 1. Your home town","Has your home town changed much since you were a child?",30],
["Part 1. Music","Now let's talk about music. What kind of music do you enjoy?",30],
["Part 1. Music","When do you usually listen to music?",30],
["Part 1. Music","Have you ever learned to play an instrument?",30],
["Part 1. Mornings","Let's talk about mornings. What do you usually do first in the morning?",30],
["Part 1. Mornings","Do you work better in the morning or in the evening?",30],
["Part 2. Long talk","Describe a person who has helped you to achieve something important. You should say who this person is, how you know them, and what they helped you to do, and explain why their help was important to you.",120,60],
["Part 3. Discussion","We've been talking about people who help others. In what ways do people help their neighbours in your country?",50],
["Part 3. Discussion","Are people today less willing to help strangers than they were in the past?",50],
["Part 3. Discussion","Should schools ask students to do unpaid work in the community?",50],
["Part 3. Discussion","Is it always a good idea to help someone who is having difficulties?",50],
["Part 3. Discussion","Who should be responsible for looking after older people, families or the government?",50]],
 model:"I'd like to talk about my chemistry teacher, Mrs Haddad, who helped me to get into university. I met her when I was sixteen, in the first year of high school, and at that time I was close to the bottom of the class.\n\nThe truth is that I'd decided I was bad at science. I used to sit at the back and hope that nobody would ask me anything. One day she kept me behind after a test, and I expected to be in trouble. Instead, she showed me my paper and said, 'Look, your ideas are right, but your maths lets you down.' Nobody had ever told me that before.\n\nAfter that, I went to her room for half an hour every Wednesday. She never gave me the answers. She'd just ask, 'What do you know already?' and wait, sometimes for quite a long time, until I'd worked it out.\n\nBy the end of the second year I was one of the best students in the class, and I'm now studying engineering. What made her help so important wasn't really the chemistry. It was that she noticed exactly what my problem was, when I'd assumed that the problem was me. I still try to ask myself her question whenever I'm stuck." }
};
