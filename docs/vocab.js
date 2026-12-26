// One word per line: word|part of speech|IPA (British)|CEFR|definition|example|Arabic|French|Spanish|Turkish
const VOCAB_TEXT = `
#Education and scholarships
scholarship|noun|ˈskɒləʃɪp|B2|money given to a student to help pay for their studies|She won a full scholarship to study engineering.|منحة دراسية|bourse d'études|beca|burs
tuition|noun|tjuˈɪʃən|B2|teaching, or the money paid for it|Tuition fees have doubled in ten years.|رسوم دراسية|frais de scolarité|matrícula|öğrenim ücreti
undergraduate|noun|ˌʌndəˈɡrædʒuət|B2|a student who is studying for a first degree|Undergraduates must complete a final project.|طالب جامعي (مرحلة البكالوريوس)|étudiant de premier cycle|estudiante de grado|lisans öğrencisi
curriculum|noun|kəˈrɪkjələm|B2|the subjects taught in a school or course|Coding is now part of the national curriculum.|منهج دراسي|programme d'études|plan de estudios|müfredat
eligible|adjective|ˈelɪdʒəbəl|C1|having the right qualities or conditions for something|Only final-year students are eligible to apply.|مؤهل|éligible|que cumple los requisitos|uygun, hak sahibi
enrol|verb|ɪnˈrəʊl|B2|to join a course or school officially|He enrolled in an evening course.|يلتحق، يسجّل|s'inscrire|matricularse|kaydolmak
assignment|noun|əˈsaɪnmənt|B1|a piece of work given to a student|The assignment is due on Friday.|واجب، مهمة|devoir|tarea|ödev
literacy|noun|ˈlɪtərəsi|C1|the ability to read and write|Adult literacy rates have risen sharply.|معرفة القراءة والكتابة|alphabétisation|alfabetización|okuryazarlık
thesis|noun|ˈθiːsɪs|C1|a long piece of writing based on research, or the main idea of an essay|State your thesis in the introduction.|أطروحة|thèse|tesis|tez
discipline|noun|ˈdɪsəplɪn|B2|a subject of study, or controlled behaviour|Economics is a relatively young discipline.|تخصّص؛ انضباط|discipline|disciplina|disiplin, bilim dalı
compulsory|adjective|kəmˈpʌlsəri|B2|that must be done because of a rule|Attendance is compulsory.|إلزامي|obligatoire|obligatorio|zorunlu
seminar|noun|ˈsemɪnɑː|B2|a class in which a small group discusses a topic|The seminar was led by a visiting professor.|حلقة دراسية|séminaire|seminario|seminer
acquire|verb|əˈkwaɪə|B2|to get or learn something|Children acquire language naturally.|يكتسب|acquérir|adquirir|edinmek
faculty|noun|ˈfækəlti|C1|a university department, or its teaching staff|She joined the Faculty of Law.|كلية؛ هيئة التدريس|faculté|facultad|fakülte
vocational|adjective|vəʊˈkeɪʃənəl|C1|teaching the skills needed for a job|Vocational training leads directly to work.|مهني|professionnel|profesional|mesleki
assess|verb|əˈses|B2|to judge the quality or level of something|Essays are assessed by two examiners.|يقيّم|évaluer|evaluar|değerlendirmek
proficiency|noun|prəˈfɪʃənsi|C1|a high level of skill|You must prove your proficiency in English.|إتقان، كفاءة|maîtrise|dominio, competencia|yeterlik
diligent|adjective|ˈdɪlɪdʒənt|C1|working hard and carefully|Diligent students review their notes daily.|مجتهد|assidu|diligente|çalışkan
deadline|noun|ˈdedlaɪn|B1|the latest time by which something must be done|The application deadline is 15 March.|موعد نهائي|date limite|fecha límite|son tarih
graduate|verb|ˈɡrædʒueɪt|B1|to complete a degree successfully|He graduated in computer science.|يتخرّج|obtenir son diplôme|graduarse|mezun olmak
#Environment and climate
sustainable|adjective|səˈsteɪnəbəl|B2|able to continue without damaging the environment|Cities need sustainable transport.|مستدام|durable|sostenible|sürdürülebilir
emission|noun|iˈmɪʃən|B2|gas or heat sent out into the air|Carbon emissions fell last year.|انبعاث|émission|emisión|emisyon, salım
biodiversity|noun|ˌbaɪəʊdaɪˈvɜːsəti|C1|the variety of plants and animals in a place|Rainforests are rich in biodiversity.|تنوّع حيوي|biodiversité|biodiversidad|biyoçeşitlilik
habitat|noun|ˈhæbɪtæt|B2|the natural home of a plant or animal|Roads divide the animals' habitat.|موطن طبيعي|habitat|hábitat|yaşam alanı
deforestation|noun|diːˌfɒrɪˈsteɪʃən|B2|the cutting down of trees over a large area|Deforestation increases flooding.|إزالة الغابات|déforestation|deforestación|ormansızlaşma
renewable|adjective|rɪˈnjuːəbəl|B2|that can be replaced naturally|Wind is a renewable source of energy.|متجدّد|renouvelable|renovable|yenilenebilir
drought|noun|draʊt|B2|a long period with little or no rain|The drought destroyed the harvest.|جفاف|sécheresse|sequía|kuraklık
conserve|verb|kənˈsɜːv|B2|to protect something or avoid wasting it|We must conserve water in summer.|يحافظ على|préserver|conservar|korumak
contaminate|verb|kənˈtæmɪneɪt|C1|to make something dirty or harmful|Chemicals contaminated the river.|يلوّث|contaminer|contaminar|kirletmek
depletion|noun|dɪˈpliːʃən|C1|a reduction in the amount of something|The depletion of fish stocks is alarming.|استنزاف|épuisement|agotamiento|tükenme
ecosystem|noun|ˈiːkəʊˌsɪstəm|B2|all living things in an area and their relationships|Coral reefs are fragile ecosystems.|نظام بيئي|écosystème|ecosistema|ekosistem
fossil fuel|noun|ˈfɒsəl ˌfjuːəl|B2|fuel such as coal, oil or gas|Many countries still depend on fossil fuels.|وقود أحفوري|combustible fossile|combustible fósil|fosil yakıt
endangered|adjective|ɪnˈdeɪndʒəd|B2|at risk of disappearing completely|Tigers are an endangered species.|مهدّد بالانقراض|en voie de disparition|en peligro de extinción|nesli tükenmekte olan
mitigate|verb|ˈmɪtɪɡeɪt|C2|to make something less harmful|Trees help to mitigate the effects of heat.|يخفّف من|atténuer|mitigar|hafifletmek
scarce|adjective|skeəs|B2|not available in sufficient quantities|Clean water is scarce in the region.|نادر، شحيح|rare|escaso|kıt
landfill|noun|ˈlændfɪl|C1|a place where waste is buried|Most plastic ends up in landfill.|مكبّ نفايات|décharge|vertedero|çöp sahası
disposal|noun|dɪˈspəʊzəl|C1|the act of getting rid of something|Safe disposal of batteries is essential.|التخلّص من|élimination|eliminación|bertaraf, atma
erosion|noun|ɪˈrəʊʒən|C1|the gradual wearing away of land|Plants protect the soil from erosion.|تعرية، تآكل|érosion|erosión|erozyon
adapt|verb|əˈdæpt|B2|to change to suit new conditions|Some species adapt quickly to city life.|يتكيّف|s'adapter|adaptarse|uyum sağlamak
threat|noun|θret|B2|a possible danger|Plastic is a serious threat to sea life.|تهديد|menace|amenaza|tehdit
#Technology and innovation
innovation|noun|ˌɪnəˈveɪʃən|B2|a new idea, method or product|Innovation drives economic growth.|ابتكار|innovation|innovación|yenilik
obsolete|adjective|ˈɒbsəliːt|C1|no longer used because something newer exists|Fax machines are almost obsolete.|عفا عليه الزمن|obsolète|obsoleto|modası geçmiş
automation|noun|ˌɔːtəˈmeɪʃən|C1|the use of machines instead of people|Automation has changed factory work.|أتمتة|automatisation|automatización|otomasyon
device|noun|dɪˈvaɪs|B1|a piece of equipment made for a purpose|Switch off all electronic devices.|جهاز|appareil|dispositivo|cihaz
breakthrough|noun|ˈbreɪkθruː|C1|an important discovery or development|The vaccine was a medical breakthrough.|اختراق علمي، إنجاز كبير|percée|avance decisivo|çığır açan buluş
artificial|adjective|ˌɑːtɪˈfɪʃəl|B2|made by people, not natural|Artificial light can disturb sleep.|اصطناعي|artificiel|artificial|yapay
privacy|noun|ˈprɪvəsi|B2|the state of being free from public attention|Users worry about their online privacy.|خصوصية|vie privée|privacidad|gizlilik
surveillance|noun|səˈveɪləns|C1|careful watching of a person or place|The square is under video surveillance.|مراقبة|surveillance|vigilancia|gözetim
accessible|adjective|əkˈsesəbəl|B2|easy to reach, use or understand|The site is accessible to blind users.|سهل الوصول إليه|accessible|accesible|erişilebilir
implement|verb|ˈɪmplɪment|B2|to put a plan or system into action|The school implemented a new policy.|ينفّذ|mettre en œuvre|implementar|uygulamak
enhance|verb|ɪnˈhɑːns|B2|to improve something|Images can enhance learning.|يعزّز، يحسّن|améliorer|mejorar|geliştirmek
cutting-edge|adjective|ˌkʌtɪŋ ˈedʒ|C1|very modern and advanced|The lab uses cutting-edge equipment.|متطوّر جدًا|de pointe|de vanguardia|son teknoloji
reliable|adjective|rɪˈlaɪəbəl|B1|that can be trusted|Choose a reliable source of information.|موثوق|fiable|fiable|güvenilir
digital divide|noun|ˌdɪdʒɪtəl dɪˈvaɪd|C1|the gap between people with and without internet access|Cheap phones have narrowed the digital divide.|الفجوة الرقمية|fracture numérique|brecha digital|dijital uçurum
integrate|verb|ˈɪntɪɡreɪt|B2|to combine things so they work together|Teachers integrate video into lessons.|يدمج|intégrer|integrar|bütünleştirmek
sophisticated|adjective|səˈfɪstɪkeɪtɪd|B2|advanced and complicated|Phones contain sophisticated cameras.|متطوّر، معقّد|sophistiqué|sofisticado|gelişmiş
prototype|noun|ˈprəʊtətaɪp|C1|the first model of a new product|Engineers tested the prototype for months.|نموذج أولي|prototype|prototipo|prototip
vulnerable|adjective|ˈvʌlnərəbəl|B2|easily harmed or attacked|Old software is vulnerable to attack.|عرضة للخطر، ضعيف|vulnérable|vulnerable|savunmasız
rely on|verb|rɪˈlaɪ ɒn|B1|to need or trust someone or something|Hospitals rely on accurate data.|يعتمد على|compter sur, dépendre de|depender de, confiar en|-e güvenmek, bağlı olmak
transform|verb|trænsˈfɔːm|B2|to change something completely|The internet transformed shopping.|يحوّل|transformer|transformar|dönüştürmek
#Health and medicine
sedentary|adjective|ˈsedəntəri|C1|involving little movement or exercise|Office workers lead sedentary lives.|قليل الحركة|sédentaire|sedentario|hareketsiz
obesity|noun|əʊˈbiːsəti|B2|the condition of being dangerously overweight|Childhood obesity is increasing.|سمنة مفرطة|obésité|obesidad|obezite
symptom|noun|ˈsɪmptəm|B2|a sign of an illness|Fever is a common symptom.|عَرَض (مرضي)|symptôme|síntoma|belirti
diagnose|verb|ˈdaɪəɡnəʊz|C1|to say what illness someone has|She was diagnosed with asthma.|يشخّص|diagnostiquer|diagnosticar|teşhis koymak
chronic|adjective|ˈkrɒnɪk|C1|lasting for a long time|He suffers from chronic back pain.|مزمن|chronique|crónico|kronik
epidemic|noun|ˌepɪˈdemɪk|B2|a disease that spreads quickly to many people|The epidemic closed schools for weeks.|وباء|épidémie|epidemia|salgın
nutrition|noun|njuˈtrɪʃən|B2|the food you eat and its effect on health|Good nutrition improves concentration.|تغذية|nutrition|nutrición|beslenme
prevention|noun|prɪˈvenʃən|B2|the act of stopping something from happening|Prevention is better than cure.|وقاية|prévention|prevención|önleme
treatment|noun|ˈtriːtmənt|B1|medical care for an illness or injury|The treatment lasts six weeks.|علاج|traitement|tratamiento|tedavi
well-being|noun|ˌwelˈbiːɪŋ|C1|the state of being healthy and happy|Green spaces improve well-being.|رفاهية، عافية|bien-être|bienestar|esenlik
immune|adjective|ɪˈmjuːn|C1|protected against a disease|Sleep supports the immune system.|منيع، مناعي|immunisé, immunitaire|inmune|bağışık
prescribe|verb|prɪˈskraɪb|C1|to order a medicine for a patient|The doctor prescribed antibiotics.|يصف (دواء)|prescrire|recetar|reçete yazmak
addiction|noun|əˈdɪkʃən|B2|the state of being unable to stop a harmful habit|Phone addiction affects sleep.|إدمان|dépendance|adicción|bağımlılık
life expectancy|noun|ˈlaɪf ɪkˌspektənsi|C1|the length of time a person is likely to live|Life expectancy rose to 81.|متوسط العمر المتوقع|espérance de vie|esperanza de vida|yaşam beklentisi
fatigue|noun|fəˈtiːɡ|C1|extreme tiredness|Driver fatigue causes many accidents.|إرهاق|fatigue|fatiga|yorgunluk
recover|verb|rɪˈkʌvə|B2|to become well again|He recovered quickly after surgery.|يتعافى|se rétablir|recuperarse|iyileşmek
detrimental|adjective|ˌdetrɪˈmentəl|C1|causing harm|Smoking is detrimental to health.|ضارّ|préjudiciable|perjudicial|zararlı
alleviate|verb|əˈliːvieɪt|C1|to make pain or a problem less severe|Exercise can alleviate stress.|يخفّف|soulager|aliviar|hafifletmek
cognitive|adjective|ˈkɒɡnətɪv|C1|connected with thinking and learning|Reading keeps cognitive skills sharp.|معرفي، إدراكي|cognitif|cognitivo|bilişsel
balanced|adjective|ˈbælənst|B1|with all parts in the right amounts|Eat a balanced diet.|متوازن|équilibré|equilibrado|dengeli
#Work and economy
employment|noun|ɪmˈplɔɪmənt|B1|the state of having paid work|Tourism provides employment for thousands.|توظيف، عمل|emploi|empleo|istihdam
recession|noun|rɪˈseʃən|C1|a period when an economy is doing badly|Many firms closed during the recession.|ركود اقتصادي|récession|recesión|durgunluk
revenue|noun|ˈrevənjuː|C1|the money a business or government receives|Advertising revenue fell by 10%.|إيرادات|recettes, chiffre d'affaires|ingresos|gelir
expenditure|noun|ɪkˈspendɪtʃə|C1|the total amount of money spent|Public expenditure on health increased.|إنفاق|dépenses|gasto|harcama
inequality|noun|ˌɪnɪˈkwɒləti|C1|an unfair difference between groups|Income inequality is widening.|عدم المساواة|inégalité|desigualdad|eşitsizlik
wage|noun|weɪdʒ|B1|money paid regularly for work|The minimum wage has gone up.|أجر|salaire|salario|ücret
entrepreneur|noun|ˌɒntrəprəˈnɜː|B2|a person who starts businesses|Young entrepreneurs need funding.|رائد أعمال|entrepreneur|emprendedor|girişimci
productivity|noun|ˌprɒdʌkˈtɪvəti|C1|the rate at which work is done|Short breaks raise productivity.|إنتاجية|productivité|productividad|verimlilik
negotiate|verb|nɪˈɡəʊʃieɪt|B2|to discuss something to reach an agreement|They negotiated a better contract.|يتفاوض|négocier|negociar|müzakere etmek
poverty|noun|ˈpɒvəti|B2|the state of being very poor|Education helps families escape poverty.|فقر|pauvreté|pobreza|yoksulluk
affordable|adjective|əˈfɔːdəbəl|B2|cheap enough for most people|The city lacks affordable housing.|معقول التكلفة|abordable|asequible|uygun fiyatlı
workforce|noun|ˈwɜːkfɔːs|C1|all the people who work in a place|Women make up half the workforce.|القوى العاملة|main-d'œuvre|mano de obra|iş gücü
incentive|noun|ɪnˈsentɪv|C1|something that encourages you to act|Tax incentives attract investors.|حافز|incitation|incentivo|teşvik
allocate|verb|ˈæləkeɪt|C1|to give something for a particular purpose|Funds were allocated to rural schools.|يخصّص|allouer|asignar|tahsis etmek
prosperity|noun|prɒˈsperəti|C1|the state of being successful and rich|Trade brought prosperity to the port.|ازدهار|prospérité|prosperidad|refah
fluctuate|verb|ˈflʌktʃueɪt|C1|to go up and down often|Oil prices fluctuate daily.|يتقلّب|fluctuer|fluctuar|dalgalanmak
colleague|noun|ˈkɒliːɡ|B1|a person you work with|I discussed it with a colleague.|زميل عمل|collègue|colega|iş arkadaşı
remote|adjective|rɪˈməʊt|B2|far away, or done from a distance|Remote work saves travel time.|عن بُعد؛ ناءٍ|à distance; isolé|remoto|uzak, uzaktan
consumer|noun|kənˈsjuːmə|B2|a person who buys goods or services|Consumers want clearer labels.|مستهلك|consommateur|consumidor|tüketici
outsource|verb|ˈaʊtsɔːs|C1|to pay another company to do work for you|The bank outsourced its call centre.|يسند إلى جهة خارجية|externaliser|externalizar|dış kaynak kullanmak
#Society and culture
urbanisation|noun|ˌɜːbənaɪˈzeɪʃən|C1|the growth of cities as people move to them|Rapid urbanisation puts pressure on housing.|تحضّر، توسّع عمراني|urbanisation|urbanización|kentleşme
infrastructure|noun|ˈɪnfrəˌstrʌktʃə|C1|basic systems such as roads and power|Investment in infrastructure creates jobs.|بنية تحتية|infrastructure|infraestructura|altyapı
heritage|noun|ˈherɪtɪdʒ|B2|traditions and buildings passed down from the past|The old town is part of our heritage.|تراث|patrimoine|patrimonio|miras
diversity|noun|daɪˈvɜːsəti|B2|the presence of many different types|The city is proud of its cultural diversity.|تنوّع|diversité|diversidad|çeşitlilik
immigrant|noun|ˈɪmɪɡrənt|B2|a person who comes to live in another country|Immigrants opened many of the shops.|مهاجر|immigré|inmigrante|göçmen
prejudice|noun|ˈpredʒədɪs|C1|an unfair opinion formed without knowledge|Travel can reduce prejudice.|تحيّز، حكم مسبق|préjugé|prejuicio|önyargı
integration|noun|ˌɪntɪˈɡreɪʃən|C1|the process of becoming part of a group|Language classes support integration.|اندماج|intégration|integración|uyum, bütünleşme
generation|noun|ˌdʒenəˈreɪʃən|B1|all the people of about the same age|Older generations read more newspapers.|جيل|génération|generación|nesil, kuşak
legislation|noun|ˌledʒɪˈsleɪʃən|C1|laws passed by a parliament|New legislation bans plastic bags.|تشريع|législation|legislación|mevzuat
welfare|noun|ˈwelfeə|C1|health and happiness, or state help for people in need|The charity protects animal welfare.|رعاية، رفاه|bien-être; aide sociale|bienestar|refah, sosyal yardım
community|noun|kəˈmjuːnəti|B1|people living in one area or sharing an interest|The library serves the whole community.|مجتمع محلي|communauté|comunidad|topluluk
crime rate|noun|ˈkraɪm reɪt|B2|the number of crimes in a period|The crime rate has fallen steadily.|معدّل الجريمة|taux de criminalité|tasa de criminalidad|suç oranı
deter|verb|dɪˈtɜː|C1|to discourage someone from doing something|High fines deter drivers from speeding.|يردع|dissuader|disuadir|caydırmak
influence|verb|ˈɪnfluəns|B2|to affect how someone thinks or acts|Friends influence our choices.|يؤثّر في|influencer|influir en|etkilemek
norm|noun|nɔːm|C1|a usual or accepted way of behaving|Social norms differ between countries.|عُرف، معيار|norme|norma|norm
ageing population|noun|ˌeɪdʒɪŋ ˌpɒpjəˈleɪʃən|C1|a population with a growing share of older people|An ageing population needs more carers.|مجتمع آخذ في الشيخوخة|population vieillissante|población envejecida|yaşlanan nüfus
volunteer|verb|ˌvɒlənˈtɪə|B1|to offer to work without being paid|She volunteers at a hospital.|يتطوّع|faire du bénévolat|trabajar como voluntario|gönüllü olmak
privilege|noun|ˈprɪvəlɪdʒ|C1|a special advantage that only some people have|University was once a privilege of the rich.|امتياز|privilège|privilegio|ayrıcalık
controversial|adjective|ˌkɒntrəˈvɜːʃəl|B2|causing a lot of disagreement|The plan is highly controversial.|مثير للجدل|controversé|polémico|tartışmalı
tolerance|noun|ˈtɒlərəns|C1|willingness to accept different ideas|Schools should teach tolerance.|تسامح|tolérance|tolerancia|hoşgörü
#Research and science
hypothesis|noun|haɪˈpɒθəsɪs|C1|an idea that is tested by research|The results support our hypothesis.|فرضية|hypothèse|hipótesis|hipotez
evidence|noun|ˈevɪdəns|B2|facts that show something is true|There is little evidence for this claim.|دليل، أدلة|preuves|pruebas, evidencia|kanıt
analyse|verb|ˈænəlaɪz|B2|to examine something in detail|We analysed data from ten cities.|يحلّل|analyser|analizar|analiz etmek
significant|adjective|sɪɡˈnɪfɪkənt|B2|important or large enough to notice|There was a significant rise in sales.|كبير، ملحوظ|significatif|significativo|önemli, anlamlı
methodology|noun|ˌmeθəˈdɒlədʒi|C1|the set of methods used in a study|The methodology is clearly explained.|منهجية|méthodologie|metodología|yöntem bilgisi, metodoloji
participant|noun|pɑːˈtɪsɪpənt|B2|a person who takes part in something|Each participant completed a survey.|مشارك|participant|participante|katılımcı
survey|noun|ˈsɜːveɪ|B2|a set of questions asked to many people|The survey covered 2,000 households.|استطلاع|enquête|encuesta|anket
conduct|verb|kənˈdʌkt|B2|to organise and carry out something|Researchers conducted interviews.|يُجري|mener|llevar a cabo|yürütmek, yapmak
derive|verb|dɪˈraɪv|C1|to get something from a source|The word derives from Latin.|يستمدّ، يشتقّ|provenir, tirer|derivar|türetmek, elde etmek
demonstrate|verb|ˈdemənstreɪt|B2|to show something clearly|The study demonstrates a clear link.|يُثبت، يوضّح|démontrer|demostrar|göstermek, kanıtlamak
variable|noun|ˈveəriəbəl|C1|something that can change in an experiment|Temperature was the key variable.|متغيّر|variable|variable|değişken
correlation|noun|ˌkɒrəˈleɪʃən|C1|a connection between two things|Correlation does not prove cause.|ارتباط|corrélation|correlación|korelasyon, ilişki
bias|noun|ˈbaɪəs|C1|an unfair preference that affects results|A small sample can cause bias.|تحيّز|biais|sesgo|yanlılık
outcome|noun|ˈaʊtkʌm|B2|the result of something|The outcome surprised everyone.|نتيجة|résultat|resultado|sonuç
phenomenon|noun|fəˈnɒmɪnən|C1|something that exists and can be observed|Lightning is a natural phenomenon.|ظاهرة|phénomène|fenómeno|olgu
infer|verb|ɪnˈfɜː|C1|to form an opinion from information|What can we infer from the graph?|يستنتج|déduire|inferir|çıkarım yapmak
theory|noun|ˈθɪəri|B2|a set of ideas that explains something|His theory was later proved right.|نظرية|théorie|teoría|kuram, teori
precise|adjective|prɪˈsaɪs|B2|exact and accurate|We need precise measurements.|دقيق|précis|preciso|kesin, hassas
comprehensive|adjective|ˌkɒmprɪˈhensɪv|C1|including everything that is necessary|The report is comprehensive.|شامل|complet, exhaustif|exhaustivo|kapsamlı
validate|verb|ˈvælɪdeɪt|C1|to prove that something is correct|Later studies validated the findings.|يتحقّق من صحة|valider|validar|doğrulamak
#Describing data
increase|verb|ɪnˈkriːs|B1|to become or make larger|Sales increased by 20%.|يزداد|augmenter|aumentar|artmak
decline|verb|dɪˈklaɪn|B2|to become smaller or weaker|Birth rates declined after 1990.|ينخفض|diminuer|disminuir|azalmak
soar|verb|sɔː|C1|to rise very quickly to a high level|House prices soared in 2021.|يرتفع بشدّة|monter en flèche|dispararse|hızla yükselmek
plummet|verb|ˈplʌmɪt|C1|to fall suddenly and quickly|Visitor numbers plummeted.|يهوي، ينخفض بحدّة|s'effondrer|desplomarse|hızla düşmek
peak|verb|piːk|C1|to reach the highest point|Demand peaked in July.|يبلغ الذروة|atteindre son maximum|alcanzar el máximo|zirveye ulaşmak
plateau|verb|ˈplætəʊ|C2|to stop rising and stay level|Growth plateaued after May.|يستقرّ بعد ارتفاع|se stabiliser|estabilizarse|sabit kalmak
steady|adjective|ˈstedi|B2|gradual and regular|There was a steady rise in income.|ثابت، مطّرد|régulier|constante|istikrarlı
sharp|adjective|ʃɑːp|B2|sudden and large|A sharp fall followed the crisis.|حادّ|brusque, marqué|brusco|keskin, ani
gradual|adjective|ˈɡrædʒuəl|B2|happening slowly over time|The change was gradual.|تدريجي|progressif|gradual|kademeli
slight|adjective|slaɪt|B2|small in degree|We saw a slight drop in March.|طفيف|léger|leve|hafif
proportion|noun|prəˈpɔːʃən|B2|a part of a whole|A large proportion of users are young.|نسبة|proportion|proporción|oran
approximately|adverb|əˈprɒksɪmətli|B2|about, not exactly|Approximately half of them agreed.|تقريبًا|environ|aproximadamente|yaklaşık olarak
respectively|adverb|rɪˈspektɪvli|C1|in the same order as already mentioned|Paris and Rome scored 8 and 6 respectively.|على التوالي|respectivement|respectivamente|sırasıyla
majority|noun|məˈdʒɒrəti|B2|more than half of a group|The majority of students passed.|أغلبية|majorité|mayoría|çoğunluk
account for|verb|əˈkaʊnt fɔː|C1|to form a particular part of a total|Rent accounts for a third of spending.|يشكّل (نسبة)|représenter|representar|oluşturmak
exceed|verb|ɪkˈsiːd|C1|to be more than a number or limit|Costs exceeded two million.|يتجاوز|dépasser|superar|aşmak
whereas|conjunction|weərˈæz|B2|used to compare two different facts|Men preferred tea, whereas women chose coffee.|في حين أنّ|tandis que|mientras que|oysa, iken
trend|noun|trend|B2|a general direction of change|The upward trend continued.|اتجاه|tendance|tendencia|eğilim
double|verb|ˈdʌbəl|B1|to become twice as much|The population doubled in 30 years.|يتضاعف|doubler|duplicarse|iki katına çıkmak
overall|adverb|ˌəʊvərˈɔːl|B2|in general, considering everything|Overall, energy use increased.|بشكل عام|dans l'ensemble|en general|genel olarak
#Academic verbs and arguments
argue|verb|ˈɑːɡjuː|B1|to give reasons for an opinion|Critics argue that the law is unfair.|يجادل، يحاجج|soutenir|sostener, argumentar|savunmak
advocate|verb|ˈædvəkeɪt|C1|to support an idea publicly|Doctors advocate daily exercise.|يدعو إلى|préconiser|abogar por|savunmak, desteklemek
undermine|verb|ˌʌndəˈmaɪn|C1|to make something weaker|Errors undermine your credibility.|يقوّض|saper|socavar|zayıflatmak
emphasise|verb|ˈemfəsaɪz|B2|to show that something is important|The report emphasises safety.|يؤكّد|souligner|enfatizar|vurgulamak
contribute|verb|kənˈtrɪbjuːt|B2|to help to cause or give something|Traffic contributes to pollution.|يساهم|contribuer|contribuir|katkıda bulunmak
justify|verb|ˈdʒʌstɪfaɪ|B2|to give a good reason for something|Can the cost be justified?|يبرّر|justifier|justificar|haklı çıkarmak
imply|verb|ɪmˈplaɪ|B2|to suggest something without saying it directly|His tone implied that he disagreed.|يلمّح، يعني ضمنًا|laisser entendre|dar a entender|ima etmek
address|verb|əˈdres|C1|to deal with a problem|Governments must address this issue.|يعالج (مشكلة)|traiter, aborder|abordar|ele almak
facilitate|verb|fəˈsɪlɪteɪt|C1|to make something easier|Technology facilitates communication.|يسهّل|faciliter|facilitar|kolaylaştırmak
acknowledge|verb|əkˈnɒlɪdʒ|C1|to accept that something is true|The author acknowledges the limits.|يقرّ، يعترف|reconnaître|reconocer|kabul etmek
perspective|noun|pəˈspektɪv|B2|a way of thinking about something|Consider the issue from another perspective.|منظور|perspective, point de vue|perspectiva|bakış açısı
drawback|noun|ˈdrɔːbæk|B2|a disadvantage|The main drawback is the price.|عيب، سلبية|inconvénient|inconveniente|dezavantaj
inevitable|adjective|ɪˈnevɪtəbəl|C1|certain to happen|Some mistakes are inevitable.|حتمي|inévitable|inevitable|kaçınılmaz
crucial|adjective|ˈkruːʃəl|B2|extremely important|Practice is crucial to success.|بالغ الأهمية|crucial|crucial|çok önemli
feasible|adjective|ˈfiːzəbəl|C1|possible and likely to work|Is the plan feasible?|قابل للتنفيذ|réalisable|viable|uygulanabilir
consequence|noun|ˈkɒnsɪkwəns|B2|a result of an action|Every decision has consequences.|عاقبة، نتيجة|conséquence|consecuencia|sonuç
abundant|adjective|əˈbʌndənt|C1|existing in large quantities|Sunlight is abundant in the desert.|وفير|abondant|abundante|bol
valid|adjective|ˈvælɪd|B2|based on good reasons, or officially acceptable|That is a valid argument.|صحيح، ساري المفعول|valable|válido|geçerli
assumption|noun|əˈsʌmpʃən|C1|something believed without proof|This assumption is wrong.|افتراض|supposition|suposición|varsayım
compelling|adjective|kəmˈpelɪŋ|C1|strong and convincing|She gave compelling reasons.|مقنع، قويّ|convaincant|convincente|ikna edici
#Linking words and phrases
furthermore|adverb|ˌfɜːðəˈmɔː|B2|used to add another point|The job is well paid. Furthermore, it is secure.|علاوة على ذلك|de plus|además|ayrıca
moreover|adverb|mɔːrˈəʊvə|B2|used to add an important point|It is cheap; moreover, it works.|فضلًا عن ذلك|en outre|es más, además|üstelik
however|adverb|haʊˈevə|B1|used to introduce a contrast|It rained. However, we went out.|ومع ذلك|cependant|sin embargo|ancak
nevertheless|adverb|ˌnevəðəˈles|B2|in spite of what has just been said|It was risky. Nevertheless, she tried.|رغم ذلك|néanmoins|no obstante|yine de
therefore|adverb|ˈðeəfɔː|B1|for that reason|He was ill and therefore stayed home.|لذلك|donc, par conséquent|por lo tanto|bu nedenle
consequently|adverb|ˈkɒnsɪkwəntli|B2|as a result|Demand fell; consequently, prices dropped.|وبالتالي|en conséquence|en consecuencia|sonuç olarak
although|conjunction|ɔːlˈðəʊ|B1|used to introduce a contrasting fact|Although it was late, we continued.|على الرغم من أنّ|bien que|aunque|-e rağmen
despite|preposition|dɪˈspaɪt|B2|without being affected by something|Despite the rain, we played.|على الرغم من|malgré|a pesar de|-e rağmen
in contrast|phrase|ɪn ˈkɒntrɑːst|B2|used to show a clear difference|In contrast, rural areas lost people.|في المقابل|en revanche|en cambio|buna karşılık
for instance|phrase|fər ˈɪnstəns|B1|for example|Some jobs, for instance nursing, are demanding.|على سبيل المثال|par exemple|por ejemplo|örneğin
on the other hand|phrase|ɒn ði ˈʌðə hænd|B1|used to give an opposite point|On the other hand, it costs more.|من ناحية أخرى|d'un autre côté|por otro lado|diğer yandan
as a result|phrase|æz ə rɪˈzʌlt|B1|because of this|Roads closed. As a result, I was late.|نتيجةً لذلك|par conséquent|como resultado|sonuç olarak
in addition|phrase|ɪn əˈdɪʃən|B1|used to add information|In addition, meals are free.|بالإضافة إلى ذلك|de plus, en outre|además|ek olarak
due to|preposition|ˈdjuː tuː|B2|because of|The delay was due to fog.|بسبب|en raison de|debido a|-den dolayı
provided that|conjunction|prəˈvaɪdɪd ðæt|B2|only if|You can go provided that you finish.|شريطة أن|à condition que|siempre que|-mesi şartıyla
unless|conjunction|ənˈles|B1|except if|You will fail unless you practise.|إلّا إذا، ما لم|à moins que|a menos que|-medikçe
to some extent|phrase|tə ˌsʌm ɪkˈstent|C1|partly, but not completely|I agree to some extent.|إلى حدّ ما|dans une certaine mesure|hasta cierto punto|bir dereceye kadar
in conclusion|phrase|ɪn kənˈkluːʒən|B2|used to introduce your final point|In conclusion, both views have merit.|في الختام|en conclusion|en conclusión|sonuç olarak
meanwhile|adverb|ˈmiːnwaɪl|B2|at the same time|Meanwhile, costs kept rising.|في غضون ذلك|pendant ce temps|mientras tanto|bu arada
similarly|adverb|ˈsɪmələli|B2|in almost the same way|Similarly, exports increased.|وبالمثل|de même|del mismo modo|benzer şekilde
#Crime and law
offence|noun|əˈfens|B2|an illegal act|Driving without a licence is an offence.|مخالفة، جريمة|infraction|delito, infracción|suç
sentence|verb|ˈsentəns|C1|to give a criminal an official punishment|He was sentenced to two years in prison.|يحكم على|condamner|condenar|mahkûm etmek
imprisonment|noun|ɪmˈprɪzənmənt|C1|the state of being kept in prison|The crime carries life imprisonment.|سجن، حبس|emprisonnement|encarcelamiento|hapis
fine|noun|faɪn|B1|money paid as a punishment|She paid a fine for parking there.|غرامة|amende|multa|para cezası
witness|noun|ˈwɪtnəs|B2|a person who sees an event and can describe it|Police are looking for witnesses.|شاهد|témoin|testigo|tanık
guilty|adjective|ˈɡɪlti|B2|having broken the law or done wrong|The jury found him guilty.|مذنب|coupable|culpable|suçlu
innocent|adjective|ˈɪnəsənt|B2|not having done wrong|She has always said she is innocent.|بريء|innocent|inocente|masum
commit|verb|kəˈmɪt|B2|to do something illegal or wrong|He committed the crime at night.|يرتكب|commettre|cometer|işlemek (suç)
fraud|noun|frɔːd|C1|the crime of getting money by lying|Online fraud is increasing.|احتيال|fraude|fraude|dolandırıcılık
theft|noun|θeft|B2|the crime of stealing|Bicycle theft is common near the station.|سرقة|vol|robo, hurto|hırsızlık
rehabilitation|noun|ˌriːəˌbɪlɪˈteɪʃən|C1|help that returns someone to a normal life|Prisons should focus on rehabilitation.|إعادة تأهيل|réinsertion|rehabilitación|rehabilitasyon
offender|noun|əˈfendə|C1|a person who has broken the law|Young offenders need support.|مجرم، مخالف|délinquant|delincuente|suçlu (kişi)
enforce|verb|ɪnˈfɔːs|C1|to make people obey a rule|The police enforce traffic laws.|يفرض، يطبّق|faire respecter|hacer cumplir|(yasayı) uygulatmak
evade|verb|ɪˈveɪd|C1|to avoid something you should do or face|The company evaded tax for years.|يتهرّب من|échapper à, frauder|evadir|kaçınmak, kaçırmak
suspect|noun|ˈsʌspekt|B2|a person who may have committed a crime|The suspect was released yesterday.|مشتبه به|suspect|sospechoso|şüpheli
trial|noun|ˈtraɪəl|B2|a legal process in a court|The trial lasted three weeks.|محاكمة|procès|juicio|duruşma, yargılama
verdict|noun|ˈvɜːdɪkt|C1|the decision made at the end of a trial|The verdict surprised the public.|حُكم (قضائي)|verdict|veredicto|karar, hüküm
abolish|verb|əˈbɒlɪʃ|C1|to end a law or system officially|Many countries have abolished the death penalty.|يلغي|abolir|abolir|yürürlükten kaldırmak
lenient|adjective|ˈliːniənt|C1|not as strict as expected|Some people think the judge was too lenient.|متساهل|indulgent|indulgente|hoşgörülü, yumuşak
violation|noun|ˌvaɪəˈleɪʃən|C1|an action that breaks a law or right|This is a clear violation of the rules.|انتهاك|violation|violación, infracción|ihlal
#Media and advertising
broadcast|verb|ˈbrɔːdkɑːst|B2|to send out programmes on television or radio|The match was broadcast live.|يبثّ|diffuser|emitir|yayınlamak
headline|noun|ˈhedlaɪn|B2|the title of a news story|The headline was misleading.|عنوان رئيسي|gros titre|titular|manşet
misleading|adjective|ˌmɪsˈliːdɪŋ|C1|giving a wrong idea|The advert was withdrawn because it was misleading.|مضلّل|trompeur|engañoso|yanıltıcı
censorship|noun|ˈsensəʃɪp|C1|the control of what people may read or see|Journalists protested against censorship.|رقابة|censure|censura|sansür
objective|adjective|əbˈdʒektɪv|C1|based on facts, not on feelings|Reporters should be objective.|موضوعي|objectif|objetivo|nesnel
subjective|adjective|səbˈdʒektɪv|C1|based on personal opinion|Beauty is subjective.|ذاتي، غير موضوعي|subjectif|subjetivo|öznel
persuade|verb|pəˈsweɪd|B1|to make someone agree to do something|Adverts persuade us to buy things.|يقنع|persuader|persuadir, convencer|ikna etmek
target|verb|ˈtɑːɡɪt|B2|to aim something at a particular group|The campaign targets teenagers.|يستهدف|cibler|dirigirse a|hedeflemek
publicity|noun|pʌˈblɪsəti|B2|attention from newspapers, television or the internet|The film received a lot of publicity.|دعاية، شهرة|publicité, médiatisation|publicidad|tanıtım
coverage|noun|ˈkʌvərɪdʒ|C1|the reporting of an event in the news|The election received wide coverage.|تغطية إعلامية|couverture médiatique|cobertura|haber kapsamı
credible|adjective|ˈkredɪbəl|C1|able to be believed|We need a credible source.|موثوق، جدير بالتصديق|crédible|creíble|inandırıcı
rumour|noun|ˈruːmə|B2|information that may not be true|The rumour spread in minutes.|إشاعة|rumeur|rumor|söylenti
exaggerate|verb|ɪɡˈzædʒəreɪt|B2|to make something seem bigger than it is|The newspaper exaggerated the danger.|يبالغ|exagérer|exagerar|abartmak
journalism|noun|ˈdʒɜːnəlɪzəm|B2|the work of reporting news|She studied journalism in London.|صحافة|journalisme|periodismo|gazetecilik
audience|noun|ˈɔːdiəns|B1|the people who watch or listen to something|The show has a young audience.|جمهور|public, audience|público, audiencia|izleyici, dinleyici
subscribe|verb|səbˈskraɪb|B2|to pay regularly for a service|I subscribe to two magazines.|يشترك في|s'abonner|suscribirse|abone olmak
sensational|adjective|senˈseɪʃənəl|C1|presenting news in a shocking way|The website is known for sensational stories.|مثير، مبالغ في الإثارة|à sensation|sensacionalista|sansasyonel
brand|noun|brænd|B1|a product with a particular name|People trust well-known brands.|علامة تجارية|marque|marca|marka
slogan|noun|ˈsləʊɡən|B2|a short phrase used to advertise something|The slogan is easy to remember.|شعار|slogan|eslogan|slogan
manipulate|verb|məˈnɪpjəleɪt|C1|to control people cleverly or unfairly|Some posts are designed to manipulate voters.|يتلاعب بـ|manipuler|manipular|manipüle etmek
#Travel and tourism
destination|noun|ˌdestɪˈneɪʃən|B1|the place where someone is going|Istanbul is a popular destination.|وجهة|destination|destino|varış noktası
itinerary|noun|aɪˈtɪnərəri|C1|a plan of a journey|Our itinerary includes three cities.|مسار الرحلة، برنامج السفر|itinéraire|itinerario|gezi planı
accommodation|noun|əˌkɒməˈdeɪʃən|B1|a place to stay or live|The price includes accommodation.|سكن، إقامة|hébergement|alojamiento|konaklama
souvenir|noun|ˌsuːvənˈɪə|B1|something you buy to remember a place|I bought a small lamp as a souvenir.|تذكار|souvenir|recuerdo|hediyelik eşya
local|adjective|ˈləʊkəl|B1|from or in a particular area|Try the local food.|محلي|local|local|yerel
breathtaking|adjective|ˈbreθˌteɪkɪŋ|C1|extremely beautiful or impressive|The view from the top is breathtaking.|خلّاب، يحبس الأنفاس|à couper le souffle|impresionante|nefes kesici
authentic|adjective|ɔːˈθentɪk|C1|real, not a copy|Visitors look for authentic experiences.|أصيل|authentique|auténtico|özgün, gerçek
overcrowded|adjective|ˌəʊvəˈkraʊdɪd|B2|containing too many people|The beaches are overcrowded in August.|مكتظّ|surpeuplé, bondé|abarrotado|aşırı kalabalık
landmark|noun|ˈlændmɑːk|B2|a famous building or place that is easy to recognise|The bridge is the city's best-known landmark.|معلم بارز|monument, point de repère|lugar emblemático|simge yapı
hospitality|noun|ˌhɒspɪˈtæləti|C1|friendly behaviour towards guests|We were grateful for their hospitality.|ضيافة|hospitalité|hospitalidad|misafirperverlik
excursion|noun|ɪkˈskɜːʃən|B2|a short trip for pleasure|The hotel organises excursions to the desert.|رحلة قصيرة|excursion|excursión|gezi
seasonal|adjective|ˈsiːzənəl|C1|happening only at certain times of the year|Tourism offers mostly seasonal work.|موسمي|saisonnier|estacional, de temporada|mevsimlik
abroad|adverb|əˈbrɔːd|B1|in or to a foreign country|She wants to study abroad.|في الخارج، إلى الخارج|à l'étranger|en el extranjero|yurt dışında
departure|noun|dɪˈpɑːtʃə|B1|the act of leaving a place|Our departure was delayed by fog.|مغادرة|départ|salida|kalkış, ayrılış
commute|verb|kəˈmjuːt|B2|to travel regularly between home and work|He commutes by train every day.|يتنقّل يوميًا إلى العمل|faire la navette|viajar a diario al trabajo|işe gidip gelmek
congestion|noun|kənˈdʒestʃən|C1|too much traffic in one place|A new tram line reduced congestion.|ازدحام مروري|embouteillages, congestion|congestión|trafik sıkışıklığı
pedestrian|noun|pəˈdestriən|B2|a person who is walking in a street|This road is closed to all but pedestrians.|ماشٍ، من المشاة|piéton|peatón|yaya
scenery|noun|ˈsiːnəri|B2|the natural features of an area|The mountain scenery is beautiful.|مناظر طبيعية|paysage|paisaje|manzara
wilderness|noun|ˈwɪldənəs|C1|a natural area where few people live|They walked through the wilderness for days.|برّية|nature sauvage|zona salvaje|yaban, el değmemiş doğa
hectic|adjective|ˈhektɪk|C1|very busy and full of activity|We had a hectic week of travel.|محموم، شديد الانشغال|mouvementé|ajetreado|çok yoğun, telaşlı
#Food and farming
agriculture|noun|ˈæɡrɪkʌltʃə|B2|the work of growing crops and keeping animals|Most of the water is used in agriculture.|زراعة|agriculture|agricultura|tarım
harvest|noun|ˈhɑːvɪst|B2|the time or act of collecting crops|A good harvest keeps prices low.|حصاد|récolte|cosecha|hasat
crop|noun|krɒp|B2|a plant grown in large quantities for food|Rice is the main crop here.|محصول|culture (agricole)|cultivo|ekin
soil|noun|sɔɪl|B2|the earth in which plants grow|The soil is rich near the river.|تربة|sol, terre|suelo, tierra|toprak
fertile|adjective|ˈfɜːtaɪl|C1|able to produce many good crops|The valley is extremely fertile.|خصب|fertile|fértil|verimli
irrigation|noun|ˌɪrɪˈɡeɪʃən|C1|the supply of water to land|Modern irrigation saves water.|ريّ|irrigation|riego|sulama
pesticide|noun|ˈpestɪsaɪd|C1|a chemical that kills harmful insects|Organic farms avoid pesticides.|مبيد حشرات|pesticide|pesticida|tarım ilacı
organic|adjective|ɔːˈɡænɪk|B2|produced without artificial chemicals|Organic vegetables are more expensive.|عضوي|biologique|ecológico, orgánico|organik
livestock|noun|ˈlaɪvstɒk|C1|animals kept on a farm|Livestock produce large amounts of methane.|ماشية|bétail|ganado|çiftlik hayvanları
starvation|noun|stɑːˈveɪʃən|C1|suffering or death caused by lack of food|Millions were saved from starvation.|مجاعة، موت جوعًا|famine, inanition|hambre, inanición|açlık (ölümcül)
famine|noun|ˈfæmɪn|C1|a serious lack of food in a region|The famine lasted two years.|مجاعة|famine|hambruna|kıtlık
ingredient|noun|ɪnˈɡriːdiənt|B1|one of the foods used to make a dish|Mix all the ingredients in a bowl.|مكوّن|ingrédient|ingrediente|malzeme
processed|adjective|ˈprəʊsest|B2|treated with chemicals or machines before being sold|Processed food often contains too much salt.|مُصنَّع، معالَج|transformé|procesado|işlenmiş
consumption|noun|kənˈsʌmpʃən|B2|the amount of something that is used or eaten|Meat consumption has fallen.|استهلاك|consommation|consumo|tüketim
appetite|noun|ˈæpɪtaɪt|B2|the feeling of wanting food|Stress can reduce your appetite.|شهية|appétit|apetito|iştah
cuisine|noun|kwɪˈziːn|C1|a style of cooking|Thai cuisine uses fresh herbs.|مطبخ (أسلوب طهي)|cuisine|gastronomía, cocina|mutfak (yemek kültürü)
nourishing|adjective|ˈnʌrɪʃɪŋ|C1|giving the body what it needs to be healthy|Lentil soup is cheap and nourishing.|مغذٍّ|nourrissant|nutritivo|besleyici
shortage|noun|ˈʃɔːtɪdʒ|B2|a situation in which there is not enough of something|The war caused a shortage of wheat.|نقص|pénurie|escasez|eksiklik, kıtlık
yield|noun|jiːld|C1|the amount of food produced on an area of land|Better seeds increased the yield.|غلّة، مردود|rendement|rendimiento|verim, rekolte
staple|noun|ˈsteɪpəl|C1|a basic food that people eat regularly|Bread is a staple in many countries.|غذاء أساسي|aliment de base|alimento básico|temel gıda
#Housing and cities
suburb|noun|ˈsʌbɜːb|B2|an area where people live outside a city centre|They moved to a quiet suburb.|ضاحية|banlieue|barrio de las afueras|banliyö
rural|adjective|ˈrʊərəl|B2|connected with the countryside|Rural areas need better buses.|ريفي|rural|rural|kırsal
urban|adjective|ˈɜːbən|B2|connected with a city|Urban life can be stressful.|حضري|urbain|urbano|kentsel
resident|noun|ˈrezɪdənt|B2|a person who lives in a place|Residents complained about the noise.|ساكن، مقيم|habitant|residente|sakin
tenant|noun|ˈtenənt|C1|a person who pays rent to live somewhere|The tenant must pay by the first of the month.|مستأجر|locataire|inquilino|kiracı
landlord|noun|ˈlændlɔːd|B2|a person who rents a home to others|My landlord repaired the heating.|مالك العقار، المؤجّر|propriétaire|casero, arrendador|ev sahibi
mortgage|noun|ˈmɔːɡɪdʒ|C1|a loan used to buy a home|They took out a mortgage for 25 years.|رهن عقاري|prêt immobilier|hipoteca|konut kredisi
amenity|noun|əˈmiːnəti|C1|something that makes a place comfortable to live in|The area has every amenity, including a pool.|مرفق، وسيلة راحة|équipement, commodité|servicio, comodidad|olanak, tesis
construction|noun|kənˈstrʌkʃən|B2|the work of building something|The construction of the bridge took years.|بناء، تشييد|construction|construcción|inşaat
skyscraper|noun|ˈskaɪˌskreɪpə|B2|a very tall building|New skyscrapers changed the skyline.|ناطحة سحاب|gratte-ciel|rascacielos|gökdelen
slum|noun|slʌm|C1|a very poor and crowded area of a city|Many workers live in slums.|حيّ فقير عشوائي|bidonville|barrio marginal|gecekondu mahallesi
homeless|adjective|ˈhəʊmləs|B2|without a place to live|The charity helps homeless people.|بلا مأوى|sans-abri|sin hogar|evsiz
spacious|adjective|ˈspeɪʃəs|B2|having a lot of space|The flat is light and spacious.|واسع|spacieux|espacioso|ferah, geniş
renovate|verb|ˈrenəveɪt|C1|to repair and improve an old building|They renovated a farmhouse.|يجدّد، يرمّم|rénover|renovar, reformar|yenilemek
demolish|verb|dɪˈmɒlɪʃ|C1|to destroy a building completely|The old cinema was demolished.|يهدم|démolir|demoler|yıkmak
neighbourhood|noun|ˈneɪbəhʊd|B1|an area of a town where people live|It is a friendly neighbourhood.|حيّ|quartier|vecindario|mahalle
density|noun|ˈdensəti|C1|the number of people or things in an area|Population density is high on the coast.|كثافة|densité|densidad|yoğunluk
relocate|verb|ˌriːləʊˈkeɪt|C1|to move to a new place|The firm relocated to Leeds.|ينتقل إلى مكان آخر|déménager, délocaliser|trasladarse|taşınmak
migration|noun|maɪˈɡreɪʃən|C1|the movement of people from one place to another|Migration to cities has slowed.|هجرة|migration|migración|göç
planning permission|noun|ˈplænɪŋ pəˌmɪʃən|C1|official agreement to build something|They applied for planning permission.|رخصة بناء|permis de construire|licencia de obras|inşaat izni
#Family and relationships
upbringing|noun|ˈʌpˌbrɪŋɪŋ|C1|the way a child is raised|She had a strict upbringing.|تربية، نشأة|éducation (familiale)|crianza|yetiştirilme
sibling|noun|ˈsɪblɪŋ|C1|a brother or sister|I have two younger siblings.|أخ أو أخت|frère ou sœur|hermano o hermana|kardeş
nuclear family|noun|ˌnjuːkliə ˈfæməli|C1|parents and their children only|The nuclear family is now the most common type.|أسرة نووية|famille nucléaire|familia nuclear|çekirdek aile
extended family|noun|ɪkˌstendɪd ˈfæməli|C1|a family including grandparents, aunts and uncles|He grew up in an extended family.|أسرة ممتدة|famille élargie|familia extensa|geniş aile
bond|noun|bɒnd|C1|a close connection between people|The twins have a strong bond.|رابطة|lien|vínculo|bağ
adolescent|noun|ˌædəˈlesənt|C1|a young person who is becoming an adult|Adolescents need more sleep than adults.|مراهق|adolescent|adolescente|ergen
childhood|noun|ˈtʃaɪldhʊd|B1|the time when someone is a child|He spent his childhood in Lisbon.|طفولة|enfance|infancia|çocukluk
spouse|noun|spaʊs|C1|a husband or wife|You may bring your spouse to the event.|زوج أو زوجة|conjoint|cónyuge|eş
nurture|verb|ˈnɜːtʃə|C1|to care for someone and help them develop|Good schools nurture talent.|يرعى، ينمّي|élever, cultiver|criar, fomentar|yetiştirmek, beslemek
responsibility|noun|rɪˌspɒnsəˈbɪləti|B1|a duty to deal with something|Caring for a pet teaches responsibility.|مسؤولية|responsabilité|responsabilidad|sorumluluk
role model|noun|ˈrəʊl ˌmɒdəl|B2|a person whom others admire and copy|Teachers can be important role models.|قدوة|modèle à suivre|modelo a seguir|rol model
divorce|noun|dɪˈvɔːs|B1|the legal end of a marriage|Divorce is less common in rural areas.|طلاق|divorce|divorcio|boşanma
inherit|verb|ɪnˈherɪt|C1|to receive something from someone who has died|She inherited the house from her aunt.|يرث|hériter|heredar|miras almak
resemble|verb|rɪˈzembəl|C1|to look like someone or something|He resembles his grandfather.|يشبه|ressembler à|parecerse a|benzemek
get along with|verb|ɡet əˈlɒŋ wɪð|B1|to have a friendly relationship with someone|I get along with all my colleagues.|ينسجم مع|bien s'entendre avec|llevarse bien con|iyi geçinmek
peer|noun|pɪə|C1|a person of the same age or position|Teenagers want to be accepted by their peers.|نظير، قرين|pair|igual, compañero|akran
mutual|adjective|ˈmjuːtʃuəl|C1|felt or done equally by two people|Their friendship is based on mutual respect.|متبادل|mutuel|mutuo|karşılıklı
loyal|adjective|ˈlɔɪəl|B2|always supporting someone|She is a loyal friend.|وفيّ، مخلص|loyal|leal|sadık
conflict|noun|ˈkɒnflɪkt|B2|a serious disagreement|Good listening can prevent conflict.|نزاع، صراع|conflit|conflicto|çatışma
household|noun|ˈhaʊshəʊld|B2|all the people living together in one home|The average household has three members.|أسرة معيشية|ménage, foyer|hogar|hane
#Personality and character
ambitious|adjective|æmˈbɪʃəs|B2|having a strong wish to be successful|She is an ambitious young lawyer.|طموح|ambitieux|ambicioso|hırslı
confident|adjective|ˈkɒnfɪdənt|B1|sure of your own abilities|He sounded confident in the interview.|واثق بنفسه|sûr de soi|seguro de sí mismo|kendine güvenen
stubborn|adjective|ˈstʌbən|B2|refusing to change your mind|My brother is too stubborn to apologise.|عنيد|têtu|terco|inatçı
generous|adjective|ˈdʒenərəs|B1|willing to give time or money|It was generous of you to help.|كريم|généreux|generoso|cömert
sensible|adjective|ˈsensɪbəl|B2|showing good judgement|Wearing a helmet is sensible.|عاقل، حكيم|raisonnable|sensato|makul, aklı başında
sensitive|adjective|ˈsensɪtɪv|B2|easily hurt, or aware of others' feelings|He is sensitive to criticism.|حسّاس|sensible|sensible|hassas, duyarlı
outgoing|adjective|ˌaʊtˈɡəʊɪŋ|B2|friendly and enjoying the company of others|You need an outgoing person for this job.|اجتماعي، منفتح|extraverti, sociable|extrovertido, sociable|dışa dönük
reserved|adjective|rɪˈzɜːvd|C1|slow to show feelings or opinions|She seemed reserved at first.|متحفّظ|réservé|reservado|çekingen, mesafeli
resilient|adjective|rɪˈzɪliənt|C1|able to recover quickly from difficulties|Children are often remarkably resilient.|مرن، قادر على التعافي|résilient|resiliente|dirençli
determined|adjective|dɪˈtɜːmɪnd|B2|wanting something strongly and not giving up|She was determined to win a place.|مصمّم، عازم|déterminé|decidido|kararlı
arrogant|adjective|ˈærəɡənt|C1|believing you are better than others|His arrogant manner annoyed the staff.|متغطرس|arrogant|arrogante|kibirli
modest|adjective|ˈmɒdɪst|B2|not talking proudly about your abilities|He is modest about his success.|متواضع|modeste|modesto|alçakgönüllü
versatile|adjective|ˈvɜːsətaɪl|C1|having many different skills or uses|She is a versatile musician.|متعدّد المهارات أو الاستخدامات|polyvalent|versátil|çok yönlü
conscientious|adjective|ˌkɒnʃiˈenʃəs|C1|careful to do your work well|A conscientious student checks every reference.|ذو ضمير حيّ، متقن لعمله|consciencieux|concienzudo|özenli, işini ciddiye alan
impulsive|adjective|ɪmˈpʌlsɪv|C1|acting suddenly without thinking|Impulsive shoppers often regret their choices.|متهوّر، مندفع|impulsif|impulsivo|dürtüsel, düşünmeden davranan
open-minded|adjective|ˌəʊpən ˈmaɪndɪd|B2|willing to consider new ideas|Travel makes people more open-minded.|منفتح الذهن|ouvert d'esprit|de mente abierta|açık fikirli
courageous|adjective|kəˈreɪdʒəs|C1|brave|It was a courageous decision.|شجاع|courageux|valiente|cesur
trait|noun|treɪt|C1|a particular quality in someone's character|Patience is a useful trait in a teacher.|سمة، صفة|trait de caractère|rasgo|özellik (kişilik)
integrity|noun|ɪnˈteɡrəti|C1|the quality of being honest and having strong principles|Nobody doubts her integrity.|نزاهة|intégrité|integridad|dürüstlük
empathy|noun|ˈempəθi|C1|the ability to understand another person's feelings|Reading novels may increase empathy.|تعاطف|empathie|empatía|empati
#Feelings and reactions
anxious|adjective|ˈæŋkʃəs|B2|worried and nervous|Many students feel anxious before exams.|قلق|anxieux|ansioso, preocupado|kaygılı
delighted|adjective|dɪˈlaɪtɪd|B1|very pleased|We were delighted with the results.|مسرور جدًا|ravi|encantado|çok memnun
exhausted|adjective|ɪɡˈzɔːstɪd|B2|extremely tired|She was exhausted after the journey.|منهك|épuisé|agotado|bitkin
frustrated|adjective|frʌsˈtreɪtɪd|B2|annoyed because you cannot achieve something|He felt frustrated by the slow progress.|محبَط|frustré|frustrado|hüsrana uğramış
astonished|adjective|əˈstɒnɪʃt|B2|very surprised|I was astonished by the price.|مندهش|stupéfait|asombrado|hayrete düşmüş
grateful|adjective|ˈɡreɪtfəl|B1|feeling thankful|I am grateful for your support.|ممتنّ|reconnaissant|agradecido|minnettar
embarrassed|adjective|ɪmˈbærəst|B1|feeling ashamed or shy in front of others|He was embarrassed by his mistake.|محرَج|gêné|avergonzado|utanmış, mahcup
overwhelmed|adjective|ˌəʊvəˈwelmd|C1|unable to deal with something because it is too much|New students often feel overwhelmed.|مثقَل، غير قادر على المواجهة|dépassé, submergé|abrumado|bunalmış
indifferent|adjective|ɪnˈdɪfərənt|C1|not interested or caring|Voters seem indifferent to the issue.|لا مبالٍ|indifférent|indiferente|kayıtsız
enthusiastic|adjective|ɪnˌθjuːziˈæstɪk|B2|showing great interest and energy|The class was enthusiastic about the trip.|متحمّس|enthousiaste|entusiasta|hevesli
envy|noun|ˈenvi|B2|the wish to have what someone else has|She looked at his new car with envy.|حسد|envie, jalousie|envidia|imrenme, haset
regret|verb|rɪˈɡret|B2|to feel sorry about something you did|I regret leaving school early.|يندم على|regretter|arrepentirse de|pişman olmak
relieved|adjective|rɪˈliːvd|B2|happy because something bad has ended or not happened|We were relieved to hear the news.|مرتاح (بعد قلق)|soulagé|aliviado|rahatlamış
nostalgia|noun|nɒsˈtældʒə|C1|a sad but pleasant feeling about the past|Old songs fill him with nostalgia.|حنين إلى الماضي|nostalgie|nostalgia|nostalji, geçmiş özlemi
curiosity|noun|ˌkjʊəriˈɒsəti|B2|the wish to know or learn something|Good teachers encourage curiosity.|فضول|curiosité|curiosidad|merak
despair|noun|dɪˈspeə|C1|the feeling that there is no hope|She gave up in despair.|يأس|désespoir|desesperación|umutsuzluk
satisfaction|noun|ˌsætɪsˈfækʃən|B2|a pleasant feeling after achieving something|Teaching gives her great satisfaction.|رضا|satisfaction|satisfacción|memnuniyet
motivate|verb|ˈməʊtɪveɪt|B2|to make someone want to do something|Clear goals motivate learners.|يحفّز|motiver|motivar|motive etmek
sympathy|noun|ˈsɪmpəθi|B2|the feeling of being sorry for someone|I have great sympathy for the families.|شفقة، تعاطف مع مصاب|compassion|compasión|acıma, anlayış
tempting|adjective|ˈtemptɪŋ|B2|making you want to do or have something|It is tempting to give up.|مغرٍ|tentant|tentador|cazip
#Arts and literature
exhibition|noun|ˌeksɪˈbɪʃən|B1|a public show of art or objects|The exhibition runs until May.|معرض|exposition|exposición|sergi
sculpture|noun|ˈskʌlptʃə|B2|a work of art made from stone, wood or metal|A large sculpture stands in the square.|منحوتة، نحت|sculpture|escultura|heykel
masterpiece|noun|ˈmɑːstəpiːs|C1|an excellent work of art|Critics call the novel a masterpiece.|تحفة فنية|chef-d'œuvre|obra maestra|başyapıt
contemporary|adjective|kənˈtempərəri|C1|belonging to the present time|The gallery shows contemporary art.|معاصر|contemporain|contemporáneo|çağdaş
performance|noun|pəˈfɔːməns|B1|an act of entertaining people with music or acting|The evening performance is sold out.|عرض، أداء|représentation|actuación|gösteri, performans
fiction|noun|ˈfɪkʃən|B2|books about people and events that are not real|I read more fiction than history.|أدب قصصي، خيال|fiction|ficción|kurgu
plot|noun|plɒt|B2|the main events of a story|The plot is difficult to follow.|حبكة|intrigue|argumento, trama|olay örgüsü
narrator|noun|nəˈreɪtə|C1|the person who tells a story|The narrator is a ten-year-old boy.|راوٍ|narrateur|narrador|anlatıcı
biography|noun|baɪˈɒɡrəfi|B2|the story of a person's life written by someone else|She wrote a biography of the president.|سيرة ذاتية (يكتبها آخر)|biographie|biografía|biyografi
genre|noun|ˈʒɒnrə|C1|a particular type of art, writing or music|Crime is his favourite genre.|نوع أدبي أو فنّي|genre|género|tür (sanat)
metaphor|noun|ˈmetəfə|C1|a description that compares two things without 'like' or 'as'|The journey is a metaphor for life.|استعارة|métaphore|metáfora|metafor, eğretileme
creativity|noun|ˌkriːeɪˈtɪvəti|B2|the ability to produce new ideas|Music lessons develop creativity.|إبداع|créativité|creatividad|yaratıcılık
imaginative|adjective|ɪˈmædʒɪnətɪv|B2|showing new and interesting ideas|It is an imaginative use of space.|واسع الخيال، مبتكر|imaginatif|imaginativo|yaratıcı, hayal gücü kuvvetli
craft|noun|krɑːft|C1|a skill of making things by hand|Weaving is a traditional craft.|حرفة|artisanat, métier d'art|artesanía|zanaat
inspire|verb|ɪnˈspaɪə|B2|to give someone an idea or the wish to do something|The sea inspired many of her poems.|يلهم|inspirer|inspirar|ilham vermek
portray|verb|pɔːˈtreɪ|C1|to describe or show someone in a particular way|The film portrays him as a hero.|يصوّر|dépeindre|retratar|betimlemek, canlandırmak
aesthetic|adjective|iːsˈθetɪk|C1|connected with beauty|The change was made for aesthetic reasons.|جمالي|esthétique|estético|estetik
critic|noun|ˈkrɪtɪk|B2|a person who gives opinions about art or books|The critics loved the play.|ناقد|critique|crítico|eleştirmen
renowned|adjective|rɪˈnaʊnd|C1|famous and respected|The city is renowned for its music.|مشهور، ذائع الصيت|renommé|renombrado|ünlü, saygın
restore|verb|rɪˈstɔː|C1|to return something to its original condition|Experts restored the painting.|يرمّم، يستعيد|restaurer|restaurar|restore etmek
#Science and space
experiment|noun|ɪkˈsperɪmənt|B1|a scientific test|The experiment was repeated twice.|تجربة|expérience|experimento|deney
laboratory|noun|ləˈbɒrətəri|B2|a room for scientific work|Samples were sent to a laboratory.|مختبر|laboratoire|laboratorio|laboratuvar
species|noun|ˈspiːʃiːz|B2|a group of similar animals or plants that can breed together|A new species of frog was discovered.|نوع (من الكائنات)|espèce|especie|tür (canlı)
evolve|verb|ɪˈvɒlv|C1|to develop gradually|Birds evolved from dinosaurs.|يتطوّر|évoluer|evolucionar|evrimleşmek
gravity|noun|ˈɡrævəti|C1|the force that pulls objects towards the ground|Gravity is weaker on the Moon.|جاذبية|gravité|gravedad|yer çekimi
orbit|noun|ˈɔːbɪt|C1|the path of an object around a planet or star|The satellite is in orbit around the Earth.|مدار|orbite|órbita|yörünge
satellite|noun|ˈsætəlaɪt|B2|a machine sent into space to travel around the Earth|Satellites help to predict the weather.|قمر صناعي|satellite|satélite|uydu
universe|noun|ˈjuːnɪvɜːs|B2|everything that exists, including all the stars|The universe is still expanding.|كون|univers|universo|evren
particle|noun|ˈpɑːtɪkəl|C1|an extremely small piece of matter|Tiny particles of dust fill the air.|جُسيم|particule|partícula|parçacık
genetic|adjective|dʒəˈnetɪk|C1|connected with genes|The disease has a genetic cause.|وراثي، جيني|génétique|genético|genetik
cell|noun|sel|B2|the smallest living part of an animal or plant|Red blood cells carry oxygen.|خليّة|cellule|célula|hücre
substance|noun|ˈsʌbstəns|B2|a solid, liquid or gas of a particular type|The substance is dangerous if swallowed.|مادة|substance|sustancia|madde
observe|verb|əbˈzɜːv|B2|to watch something carefully|Scientists observed the birds for a year.|يلاحظ، يراقب|observer|observar|gözlemlemek
measure|verb|ˈmeʒə|B1|to find the size or amount of something|The device measures heart rate.|يقيس|mesurer|medir|ölçmek
detect|verb|dɪˈtekt|C1|to discover something that is hard to notice|Dogs can detect some illnesses.|يكتشف، يرصد|détecter|detectar|tespit etmek
exploration|noun|ˌekspləˈreɪʃən|B2|travel to a place to learn about it|Space exploration is expensive.|استكشاف|exploration|exploración|keşif
launch|verb|lɔːntʃ|B2|to send into space, or to start something new|The rocket was launched at dawn.|يُطلق|lancer|lanzar|fırlatmak, başlatmak
discovery|noun|dɪˈskʌvəri|B1|the act of finding something new|The discovery changed medicine.|اكتشاف|découverte|descubrimiento|buluş, keşif
extinct|adjective|ɪkˈstɪŋkt|B2|no longer existing as a species|Dodos have been extinct for centuries.|منقرض|disparu, éteint|extinto|nesli tükenmiş
climate|noun|ˈklaɪmət|B1|the usual weather in a place|The island has a mild climate.|مناخ|climat|clima|iklim
#Government and politics
democracy|noun|dɪˈmɒkrəsi|B2|a system in which people choose their government|Free newspapers are essential to democracy.|ديمقراطية|démocratie|democracia|demokrasi
election|noun|ɪˈlekʃən|B2|an event in which people vote|The election will be held in May.|انتخابات|élection|elecciones|seçim
policy|noun|ˈpɒləsi|B2|a plan of action chosen by a government or company|The new housing policy is popular.|سياسة|politique (mesure)|política (medida)|politika (izlenen yol)
citizen|noun|ˈsɪtɪzən|B1|a person who belongs to a country|All citizens over 18 can vote.|مواطن|citoyen|ciudadano|vatandaş
authority|noun|ɔːˈθɒrəti|B2|the power to make decisions, or an organisation with this power|The local authority closed the road.|سلطة|autorité|autoridad|yetki, makam
regulation|noun|ˌreɡjəˈleɪʃən|B2|an official rule|Safety regulations must be followed.|لائحة، تنظيم|réglementation|normativa, regulación|yönetmelik
reform|noun|rɪˈfɔːm|C1|a change that improves a system|The teachers demanded reform.|إصلاح|réforme|reforma|reform
corruption|noun|kəˈrʌpʃən|C1|dishonest behaviour by people in power|The minister was accused of corruption.|فساد|corruption|corrupción|yolsuzluk
taxation|noun|tækˈseɪʃən|C1|the system of collecting money for the government|Taxation pays for public services.|نظام الضرائب|fiscalité|impuestos, tributación|vergilendirme
subsidy|noun|ˈsʌbsɪdi|C1|government money that keeps a price low|Farmers receive a subsidy.|دعم حكومي|subvention|subvención|sübvansiyon
ban|verb|bæn|B2|to forbid something officially|Smoking is banned in restaurants.|يحظر|interdire|prohibir|yasaklamak
campaign|noun|kæmˈpeɪn|B2|planned activities to achieve a goal|They started a campaign against litter.|حملة|campagne|campaña|kampanya
sector|noun|ˈsektə|B2|one part of an economy|Wages rose in the private sector.|قطاع|secteur|sector|sektör
impose|verb|ɪmˈpəʊz|C1|to force people to accept a rule or tax|The council imposed a parking charge.|يفرض|imposer|imponer|dayatmak, uygulamak
transparency|noun|trænsˈpærənsi|C1|the quality of doing things openly|Voters want greater transparency.|شفافية|transparence|transparencia|şeffaflık
stability|noun|stəˈbɪləti|C1|the state of not changing suddenly|Trade depends on political stability.|استقرار|stabilité|estabilidad|istikrar
crisis|noun|ˈkraɪsɪs|B2|a time of great danger or difficulty|The country faces an energy crisis.|أزمة|crise|crisis|kriz
treaty|noun|ˈtriːti|C1|a written agreement between countries|Twenty states signed the treaty.|معاهدة|traité|tratado|antlaşma
intervene|verb|ˌɪntəˈviːn|C1|to become involved in order to change a situation|The government intervened to save the bank.|يتدخّل|intervenir|intervenir|müdahale etmek
accountable|adjective|əˈkaʊntəbəl|C1|expected to explain your actions|Leaders must be accountable to the public.|خاضع للمساءلة|responsable, redevable|que debe rendir cuentas|hesap verebilir
#Business and money
profit|noun|ˈprɒfɪt|B2|money gained after costs are paid|The company made a small profit.|ربح|bénéfice|beneficio, ganancia|kâr
loss|noun|lɒs|B2|money that a business has lost|The airline reported a huge loss.|خسارة|perte|pérdida|zarar, kayıp
investment|noun|ɪnˈvestmənt|B2|money put into something to make a profit|Education is an investment in the future.|استثمار|investissement|inversión|yatırım
debt|noun|det|B2|money that is owed|Many graduates are in debt.|دَين|dette|deuda|borç
loan|noun|ləʊn|B2|money that is borrowed|He applied for a student loan.|قرض|prêt|préstamo|kredi, borç para
budget|noun|ˈbʌdʒɪt|B2|a plan of how to spend money|We must keep within the budget.|ميزانية|budget|presupuesto|bütçe
bankruptcy|noun|ˈbæŋkrʌptsi|C1|the state of being unable to pay debts|The shop was saved from bankruptcy.|إفلاس|faillite|bancarrota|iflas
competitive|adjective|kəmˈpetɪtɪv|B2|involving strong competition|Medicine is a highly competitive field.|تنافسي|compétitif, concurrentiel|competitivo|rekabetçi
merger|noun|ˈmɜːdʒə|C1|the joining of two companies|The merger created the largest bank in the region.|اندماج (شركات)|fusion|fusión|şirket birleşmesi
corporation|noun|ˌkɔːpərˈeɪʃən|B2|a large company|She works for an international corporation.|شركة كبرى|grande entreprise, société|corporación|büyük şirket
wealth|noun|welθ|B2|a large amount of money or property|The country's wealth comes from oil.|ثروة|richesse|riqueza|servet
inflation|noun|ɪnˈfleɪʃən|C1|a general rise in prices|Inflation reached six per cent.|تضخّم|inflation|inflación|enflasyon
currency|noun|ˈkʌrənsi|B2|the money used in a country|The yen is the currency of Japan.|عملة|monnaie, devise|moneda, divisa|para birimi
export|verb|ɪkˈspɔːt|B2|to sell goods to another country|Brazil exports coffee.|يُصدّر|exporter|exportar|ihraç etmek
import|verb|ɪmˈpɔːt|B2|to buy goods from another country|We import most of our gas.|يستورد|importer|importar|ithal etmek
retail|noun|ˈriːteɪl|C1|the sale of goods to the public|She has worked in retail for years.|بيع بالتجزئة|vente au détail|venta al por menor|perakende
contract|noun|ˈkɒntrækt|B2|a written legal agreement|Read the contract before you sign it.|عقد|contrat|contrato|sözleşme
promotion|noun|prəˈməʊʃən|B2|a move to a higher job|He was given a promotion after a year.|ترقية|promotion|ascenso|terfi
redundant|adjective|rɪˈdʌndənt|C1|having lost your job because it is no longer needed|Fifty workers were made redundant.|مسرَّح من العمل؛ زائد عن الحاجة|licencié (économique)|despedido por reducción de plantilla|işten çıkarılmış
lucrative|adjective|ˈluːkrətɪv|C1|producing a lot of money|He signed a lucrative contract.|مُربح|lucratif|lucrativo|kazançlı
#Academic nouns
aspect|noun|ˈæspekt|B2|one part of a situation or subject|Cost is only one aspect of the problem.|جانب|aspect|aspecto|yön
factor|noun|ˈfæktə|B2|one of the things that cause a result|Diet is a key factor in health.|عامل|facteur|factor|etken
approach|noun|əˈprəʊtʃ|B2|a way of dealing with something|We need a new approach to teaching.|نهج، أسلوب|approche|enfoque|yaklaşım
impact|noun|ˈɪmpækt|B2|a strong effect|Tourism has a huge impact on the island.|أثر، تأثير|impact|impacto|etki
context|noun|ˈkɒntekst|B2|the situation in which something happens or is said|Guess the meaning from the context.|سياق|contexte|contexto|bağlam
criterion|noun|kraɪˈtɪəriən|C1|a standard used to judge something|Price is not the only criterion.|معيار|critère|criterio|ölçüt
framework|noun|ˈfreɪmwɜːk|C1|a set of ideas or rules that supports something|The law provides a framework for change.|إطار|cadre|marco|çerçeve
implication|noun|ˌɪmplɪˈkeɪʃən|C1|a possible effect of an action|The study has implications for schools.|تداعيات، دلالة|implication|implicación|olası sonuç, çıkarım
distinction|noun|dɪˈstɪŋkʃən|C1|a clear difference between two things|Make a distinction between fact and opinion.|تمييز، فرق|distinction|distinción|ayrım
notion|noun|ˈnəʊʃən|C1|an idea or belief|He rejects the notion that talent is fixed.|فكرة، مفهوم|notion|noción|kavram, fikir
emphasis|noun|ˈemfəsɪs|B2|special importance given to something|The course puts emphasis on speaking.|تركيز، تشديد|accent, importance|énfasis|vurgu
controversy|noun|ˈkɒntrəvɜːsi|C1|public disagreement about something|The decision caused controversy.|جدل|controverse|controversia, polémica|tartışma, ihtilaf
tendency|noun|ˈtendənsi|B2|the way something usually happens or behaves|He has a tendency to arrive late.|ميل، نزعة|tendance|tendencia|eğilim, yatkınlık
discrepancy|noun|dɪˈskrepənsi|C1|a difference between things that should be the same|There is a discrepancy between the two figures.|تفاوت، تناقض|écart, divergence|discrepancia|tutarsızlık
scope|noun|skəʊp|C1|the range of subjects that something covers|This is beyond the scope of the essay.|نطاق|portée|alcance|kapsam
priority|noun|praɪˈɒrəti|B2|something that is more important than other things|Safety is our first priority.|أولوية|priorité|prioridad|öncelik
alternative|noun|ɔːlˈtɜːnətɪv|B2|another possible choice|Trains are a cheaper alternative.|بديل|alternative, solution de rechange|alternativa|alternatif, seçenek
constraint|noun|kənˈstreɪnt|C1|something that limits what you can do|Time is the main constraint.|قيد|contrainte|restricción, limitación|kısıtlama
consensus|noun|kənˈsensəs|C1|general agreement in a group|There is no consensus on the causes.|إجماع، توافق|consensus|consenso|görüş birliği
insight|noun|ˈɪnsaɪt|C1|a clear understanding of something|The book offers insight into rural life.|نظرة ثاقبة، فهم عميق|aperçu, éclairage|perspectiva, comprensión profunda|içgörü, kavrayış
#Strong adjectives for essays
beneficial|adjective|ˌbenɪˈfɪʃəl|B2|having a good effect|Regular exercise is beneficial to everyone.|مفيد|bénéfique|beneficioso|yararlı
adequate|adjective|ˈædɪkwət|B2|enough, or good enough|Many schools lack adequate equipment.|كافٍ، ملائم|suffisant, adéquat|adecuado, suficiente|yeterli
substantial|adjective|səbˈstænʃəl|C1|large in amount or importance|The project needs substantial funding.|كبير، جوهري|considérable|considerable, sustancial|önemli ölçüde, büyük
profound|adjective|prəˈfaʊnd|C1|very great or deep|Printing had a profound effect on Europe.|عميق|profond|profundo|derin, köklü
vital|adjective|ˈvaɪtəl|B2|necessary and extremely important|Water is vital for life.|حيوي، ضروري|vital, essentiel|vital, esencial|hayati
prevalent|adjective|ˈprevələnt|C1|common in a place or at a time|The disease is prevalent in hot countries.|سائد، منتشر|répandu|frecuente, extendido|yaygın
widespread|adjective|ˈwaɪdspred|B2|existing in many places or among many people|The plan has widespread support.|واسع الانتشار|généralisé, très répandu|generalizado|geniş çapta yaygın
rigorous|adjective|ˈrɪɡərəs|C1|careful and thorough|All medicines go through rigorous testing.|صارم، دقيق|rigoureux|riguroso|titiz, sıkı
flawed|adjective|flɔːd|C1|containing mistakes or weaknesses|The argument is seriously flawed.|معيب، فيه خلل|imparfait, erroné|defectuoso, erróneo|kusurlu
plausible|adjective|ˈplɔːzəbəl|C1|seeming likely to be true|She gave a plausible explanation.|معقول، محتمل التصديق|plausible|verosímil, plausible|akla yatkın
ambiguous|adjective|æmˈbɪɡjuəs|C1|having more than one possible meaning|The final sentence is ambiguous.|غامض، ملتبس|ambigu|ambiguo|belirsiz, iki anlamlı
explicit|adjective|ɪkˈsplɪsɪt|C1|clear and exact|The instructions were quite explicit.|صريح، واضح|explicite|explícito|açık, net
arbitrary|adjective|ˈɑːbɪtrəri|C1|not based on a reason or system|The age limit seems arbitrary.|اعتباطي|arbitraire|arbitrario|keyfî
unprecedented|adjective|ʌnˈpresɪdentɪd|C1|never having happened before|The country saw unprecedented growth.|غير مسبوق|sans précédent|sin precedentes|eşi görülmemiş
futile|adjective|ˈfjuːtaɪl|C1|having no chance of success|All attempts to stop them were futile.|عقيم، بلا جدوى|vain, futile|inútil, vano|beyhude
equivalent|adjective|ɪˈkwɪvələnt|C1|equal in value, amount or meaning|A diploma is equivalent to one year of study.|معادل، مكافئ|équivalent|equivalente|eş değer
relevant|adjective|ˈreləvənt|B2|connected with the subject|Include only relevant examples.|ذو صلة|pertinent|pertinente, relevante|ilgili
consistent|adjective|kənˈsɪstənt|C1|always happening or behaving in the same way|She has made consistent progress.|ثابت، متّسق|constant, cohérent|constante, coherente|tutarlı
excessive|adjective|ɪkˈsesɪv|C1|more than is reasonable|Excessive noise harms children.|مفرط|excessif|excesivo|aşırı
devastating|adjective|ˈdevəsteɪtɪŋ|C1|causing great damage|The flood was devastating.|مدمّر|dévastateur|devastador|yıkıcı
#Phrasal verbs for exams
carry out|verb|ˌkæri ˈaʊt|B2|to do or complete something|The team carried out a survey.|ينفّذ، يجري|réaliser, effectuer|llevar a cabo, realizar|gerçekleştirmek
bring about|verb|ˌbrɪŋ əˈbaʊt|C1|to make something happen|The law brought about real change.|يُحدِث، يسبّب|provoquer, entraîner|provocar, ocasionar|yol açmak
cut down on|verb|ˌkʌt ˈdaʊn ɒn|B2|to do or use less of something|Try to cut down on sugar.|يقلّل من|réduire (sa consommation de)|reducir el consumo de|azaltmak (tüketimi)
give up|verb|ˌɡɪv ˈʌp|B1|to stop doing something|He gave up smoking last year.|يقلع عن، يستسلم|abandonner, arrêter|dejar de, rendirse|bırakmak, vazgeçmek
put off|verb|ˌpʊt ˈɒf|B2|to delay something|Don't put off your revision.|يؤجّل|remettre à plus tard|posponer|ertelemek
set up|verb|ˌset ˈʌp|B2|to start a business or organisation|She set up her own company.|يؤسّس|créer, fonder|montar, fundar|kurmak
turn down|verb|ˌtɜːn ˈdaʊn|B2|to refuse an offer|He turned down the job.|يرفض|refuser|rechazar|reddetmek
look into|verb|ˌlʊk ˈɪntuː|B2|to examine the facts about something|Police are looking into the matter.|يبحث في، يحقّق في|examiner, enquêter sur|investigar|araştırmak, incelemek
come up with|verb|ˌkʌm ˈʌp wɪð|B2|to think of an idea or plan|We came up with a better solution.|يبتكر، يتوصّل إلى (فكرة)|trouver, imaginer|idear, dar con|(fikir) bulmak, üretmek
deal with|verb|ˈdiːl wɪð|B1|to take action to solve something|Schools must deal with bullying.|يتعامل مع|s'occuper de, faire face à|tratar, hacer frente a|başa çıkmak, ilgilenmek
keep up with|verb|ˌkiːp ˈʌp wɪð|B2|to move or learn at the same speed as others|It is hard to keep up with new technology.|يواكب|suivre le rythme de|mantenerse al día con|ayak uydurmak
point out|verb|ˌpɔɪnt ˈaʊt|B2|to tell someone about a fact|She pointed out a mistake in the figures.|يشير إلى، يلفت الانتباه إلى|signaler, faire remarquer|señalar|dikkat çekmek, belirtmek
run out of|verb|ˌrʌn ˈaʊt əv|B1|to use all of something so that none is left|We ran out of time.|ينفد منه|manquer de, ne plus avoir de|quedarse sin|tükenmek, bitirmek
take up|verb|ˌteɪk ˈʌp|B2|to start a new hobby or activity|He took up running at fifty.|يبدأ بممارسة (هواية)|se mettre à|empezar a practicar|(hobiye) başlamak
break down|verb|ˌbreɪk ˈdaʊn|B1|to stop working|The bus broke down on the motorway.|يتعطّل|tomber en panne|averiarse, estropearse|bozulmak
phase out|verb|ˌfeɪz ˈaʊt|C1|to stop using something gradually|Petrol cars will be phased out.|يتخلّص تدريجيًا من|supprimer progressivement|eliminar gradualmente|aşamalı olarak kaldırmak
cope with|verb|ˈkəʊp wɪð|B2|to manage a difficult situation|Hospitals struggled to cope with demand.|يتأقلم مع، يواجه|faire face à, gérer|sobrellevar, hacer frente a|üstesinden gelmek
result in|verb|rɪˈzʌlt ɪn|B2|to cause a particular situation|Poor planning resulted in long delays.|يؤدّي إلى|aboutir à, entraîner|dar lugar a|ile sonuçlanmak
make up for|verb|ˌmeɪk ˈʌp fɔː|C1|to replace something lost or put right something bad|Hard work can make up for a slow start.|يعوّض عن|compenser, rattraper|compensar|telafi etmek
back up|verb|ˌbæk ˈʌp|B2|to support a claim with facts|Back up your opinion with examples.|يدعم (بالأدلة)|étayer, appuyer|respaldar, apoyar|desteklemek (kanıtla)
`;
const LANGS = { ar: "Arabic العربية", fr: "French Français", es: "Spanish Español", tr: "Turkish Türkçe" };
const VOCAB = [], TOPICS = [];
for (const line of VOCAB_TEXT.trim().split("\n")) {
  if (line[0] === "#") { TOPICS.push(line.slice(1)); continue; }
  const [w, pos, ipa, lv, def, ex, ar, fr, es, tr] = line.split("|");
  VOCAB.push({ w, pos, ipa, lv, def, ex, ar, fr, es, tr, topic: TOPICS.length - 1 });
}
