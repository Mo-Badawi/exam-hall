// The app language: menus, buttons and messages. Lessons, texts and exam tasks stay in English, because this is an English course.
// One line each: English | Arabic | French | Spanish | Turkish. {n} is a number, {x} is any text and is translated too.
const UI_LANGS = { en: "English", ar: "العربية", fr: "Français", es: "Español", tr: "Türkçe" };
const UI_TEXT = `
Learn|تعلّم|Apprendre|Aprender|Öğren
Words|الكلمات|Mots|Palabras|Kelimeler
Grammar|القواعد|Grammaire|Gramática|Dil bilgisi
Practice|تدريب|Pratique|Práctica|Alıştırma
Coach|المدرّب|Coach|Entrenador|Koç
Skills|المهارات|Compétences|Destrezas|Beceriler
Exams|الاختبارات|Examens|Exámenes|Sınavlar
Profile|ملفي|Profil|Perfil|Profil
Settings|الإعدادات|Réglages|Ajustes|Ayarlar
Main|القائمة الرئيسية|Menu principal|Menú principal|Ana menü
Exam Hall, home|Exam Hall، الرئيسية|Exam Hall, accueil|Exam Hall, inicio|Exam Hall, ana sayfa
Dark mode|الوضع الداكن|Mode sombre|Modo oscuro|Koyu mod
Light mode|الوضع الفاتح|Mode clair|Modo claro|Açık mod
Word translation|ترجمة الكلمة|Traduction du mot|Traducción de la palabra|Kelime çevirisi
Close|إغلاق|Fermer|Cerrar|Kapat
Back|رجوع|Retour|Atrás|Geri
Setup|الإعداد|Configuration|Configuración|Kurulum
Progress|التقدّم|Progression|Progreso|İlerleme
Listen|استمع|Écouter|Escuchar|Dinle
Listen slowly|استمع ببطء|Écouter lentement|Escuchar despacio|Yavaş dinle
Hear {x}|استمع إلى {x}|Écouter {x}|Escuchar {x}|Dinle: {x}
{n}-day streak|سلسلة الأيام: {n}|Série : {n} j|Racha de {n} d|{n} günlük seri
{n}-day streak!|سلسلة الأيام: {n}!|Série de {n} j !|¡Racha de {n} d!|{n} günlük seri!
{n} XP|{n} نقطة|{n} XP|{n} XP|{n} XP
+{n} XP|+{n} نقطة|+{n} XP|+{n} XP|+{n} XP
+{n} XP. Daily goal reached!|+{n} نقطة. حقّقت هدف اليوم!|+{n} XP. Objectif du jour atteint !|+{n} XP. ¡Meta diaria cumplida!|+{n} XP. Günlük hedefe ulaştın!
{n} word to review|كلمات للمراجعة: {n}|{n} mot à réviser|{n} palabra para repasar|Tekrar edilecek kelime: {n}
{n} words to review|كلمات للمراجعة: {n}|{n} mots à réviser|{n} palabras para repasar|Tekrar edilecek kelime: {n}
Exam Hall is an independent study course. It is not connected with or approved by Cambridge, Oxford, ETS, IELTS, Pearson or Duolingo. All practice material here is original. Exam details were compiled in December 2026 from published guides, and score equivalents are approximate, so confirm requirements with the exam board and your scholarship office.|Exam Hall دورة دراسية مستقلة، لا ترتبط بـ Cambridge أو Oxford أو ETS أو IELTS أو Pearson أو Duolingo وليست معتمدة منها. كل مواد التدريب هنا أصلية. جُمعت معلومات الاختبارات في ديسمبر 2026 من أدلة منشورة، ومعادلات الدرجات تقريبية، لذا تأكّد من الشروط لدى جهة الاختبار ومكتب المنحة.|Exam Hall est un cours indépendant. Il n'est ni lié à Cambridge, Oxford, ETS, IELTS, Pearson ou Duolingo, ni approuvé par eux. Tous les exercices sont originaux. Les informations sur les examens datent de décembre 2026 et les équivalences de scores sont approximatives : vérifiez les exigences auprès de l'organisme d'examen et du bureau des bourses.|Exam Hall es un curso independiente. No está vinculado a Cambridge, Oxford, ETS, IELTS, Pearson ni Duolingo, ni aprobado por ellos. Todo el material es original. Los datos de los exámenes se recopilaron en diciembre de 2026 y las equivalencias son aproximadas, así que confirma los requisitos con la entidad examinadora y la oficina de becas.|Exam Hall bağımsız bir kurstur. Cambridge, Oxford, ETS, IELTS, Pearson veya Duolingo ile bağlantılı ya da onlar tarafından onaylı değildir. Tüm alıştırmalar özgündür. Sınav bilgileri Aralık 2026'da yayımlanmış kılavuzlardan derlenmiştir ve puan karşılıkları yaklaşıktır; koşulları sınav kurumundan ve burs ofisinden doğrula.
Hi! I'm Fenn. I'll help you get the English score you need.|مرحبًا! أنا فِن. سأساعدك على تحقيق درجة الإنجليزية التي تحتاجها.|Salut ! Je suis Fenn. Je vais t'aider à obtenir le score d'anglais qu'il te faut.|¡Hola! Soy Fenn. Te ayudaré a conseguir la nota de inglés que necesitas.|Merhaba! Ben Fenn. İhtiyacın olan İngilizce puanını almana yardım edeceğim.
Continue|متابعة|Continuer|Continuar|Devam
What should I call you?|ماذا أناديك؟|Comment dois-je t'appeler ?|¿Cómo te llamo?|Sana nasıl hitap edeyim?
Name|الاسم|Nom|Nombre|Ad
It stays on this device. You can leave it empty.|يبقى الاسم على هذا الجهاز. يمكنك تركه فارغًا.|Il reste sur cet appareil. Tu peux laisser ce champ vide.|Se queda en este dispositivo. Puedes dejarlo vacío.|Bu cihazda kalır. Boş bırakabilirsin.
Which language should I translate into?|إلى أي لغة أترجم؟|Dans quelle langue dois-je traduire ?|¿A qué idioma traduzco?|Hangi dile çevireyim?
Arabic|العربية|Arabe|Árabe|Arapça
French|الفرنسية|Français|Francés|Fransızca
Spanish|الإسبانية|Espagnol|Español|İspanyolca
Turkish|التركية|Turc|Turco|Türkçe
Which exam will you take?|أي اختبار ستقدّم؟|Quel examen vas-tu passer ?|¿Qué examen vas a hacer?|Hangi sınava gireceksin?
Which level does your scholarship ask for?|ما المستوى الذي تطلبه منحتك؟|Quel niveau demande ta bourse ?|¿Qué nivel pide tu beca?|Bursun hangi seviyeyi istiyor?
B1, everyday English|B1، إنجليزية الحياة اليومية|B1, anglais courant|B1, inglés cotidiano|B1, günlük İngilizce
B2, many bachelor's degrees|B2، كثير من برامج البكالوريوس|B2, beaucoup de licences|B2, muchos grados|B2, birçok lisans programı
C1, most master's degrees|C1، معظم برامج الماجستير|C1, la plupart des masters|C1, la mayoría de los másteres|C1, çoğu yüksek lisans programı
C2, near-native|C2، قريب من المتحدث الأصلي|C2, presque natif|C2, casi nativo|C2, ana dile yakın
How much will you study each day?|كم ستدرس كل يوم؟|Combien vas-tu étudier chaque jour ?|¿Cuánto estudiarás cada día?|Her gün ne kadar çalışacaksın?
{n} XP a day, {x}|{n} نقطة في اليوم، {x}|{n} XP par jour, {x}|{n} XP al día, {x}|Günde {n} XP, {x}
{n} XP, {x}|{n} نقطة، {x}|{n} XP, {x}|{n} XP, {x}|{n} XP, {x}
casual|خفيف|tranquille|tranquilo|rahat
regular|منتظم|régulier|constante|düzenli
serious|جاد|sérieux|serio|ciddi
intense|مكثّف|intense|intenso|yoğun
When is your exam?|متى اختبارك؟|Quand est ton examen ?|¿Cuándo es tu examen?|Sınavın ne zaman?
Exam date, if you know it|تاريخ الاختبار، إن كنت تعرفه|Date de l'examen, si tu la connais|Fecha del examen, si la sabes|Biliyorsan sınav tarihi
Start learning|ابدأ التعلّم|Commencer|Empezar a aprender|Öğrenmeye başla
Daily goal: {n} of {n} XP|هدف اليوم: {n} من {n} نقطة|Objectif du jour : {n} XP sur {n}|Meta diaria: {n} de {n} XP|Günlük hedef: {n} / {n} XP
Daily goal reached. Well done!|حقّقت هدف اليوم. أحسنت!|Objectif du jour atteint. Bravo !|Meta diaria cumplida. ¡Bien hecho!|Günlük hedefe ulaştın. Aferin!
Daily goal|هدف اليوم|Objectif du jour|Meta diaria|Günlük hedef
Unit {n}|الوحدة {n}|Unité {n}|Unidad {n}|Ünite {n}
Start|ابدأ|Commencer|Empezar|Başla
Start a streak today|ابدأ سلسلة أيامك اليوم|Commence une série aujourd'hui|Empieza una racha hoy|Bugün seriye başla
Daily quests|مهام اليوم|Quêtes du jour|Desafíos del día|Günlük görevler
Earn {n} XP|اجمع {n} نقطة|Gagne {n} XP|Gana {n} XP|{n} XP kazan
Finish 2 lessons|أكمل درسين|Termine 2 leçons|Termina 2 lecciones|2 ders bitir
Practise 15 words|تدرّب على 15 كلمة|Révise 15 mots|Practica 15 palabras|15 kelime çalış
Done|تم|Fait|Hecho|Tamam
days until {x}|يوم حتى {x}|jours avant {x}|días para {x}|gün kaldı: {x}
day until {x}|يوم حتى {x}|jour avant {x}|día para {x}|gün kaldı: {x}
Set the date to get a study plan.|حدّد التاريخ لتحصل على خطة دراسة.|Indique la date pour obtenir un plan d'étude.|Pon la fecha para tener un plan de estudio.|Çalışma planı için tarihi gir.
Set exam date|حدّد تاريخ الاختبار|Choisir la date|Poner la fecha|Sınav tarihini gir
Your level: {x}|مستواك: {x}|Ton niveau : {x}|Tu nivel: {x}|Seviyen: {x}
Find your level|اعرف مستواك|Trouve ton niveau|Descubre tu nivel|Seviyeni öğren
16 questions, about 8 minutes.|16 سؤالًا، نحو 8 دقائق.|16 questions, environ 8 minutes.|16 preguntas, unos 8 minutos.|16 soru, yaklaşık 8 dakika.
Check again|اختبر من جديد|Refaire le test|Repetir la prueba|Yeniden ölç
Take the test|ابدأ الاختبار|Faire le test|Hacer la prueba|Teste gir
{x}, done|{x}، مكتمل|{x}, terminé|{x}, hecho|{x}, tamamlandı
{x}, next lesson|{x}، الدرس التالي|{x}, prochaine leçon|{x}, próxima lección|{x}, sıradaki ders
Words: {x}|الكلمات: {x}|Mots : {x}|Palabras: {x}|Kelimeler: {x}
Grammar: {x}|القواعد: {x}|Grammaire : {x}|Gramática: {x}|Dil bilgisi: {x}
Reading: {x}|القراءة: {x}|Lecture : {x}|Lectura: {x}|Okuma: {x}
Listening: {x}|الاستماع: {x}|Écoute : {x}|Escucha: {x}|Dinleme: {x}
Writing: {x}|الكتابة: {x}|Écriture : {x}|Escritura: {x}|Yazma: {x}
Speaking: {x}|المحادثة: {x}|Expression orale : {x}|Expresión oral: {x}|Konuşma: {x}
Skill guide: {x}|دليل المهارة: {x}|Guide : {x}|Guía: {x}|Beceri rehberi: {x}
Unit review: {x}|مراجعة الوحدة: {x}|Révision de l'unité : {x}|Repaso de la unidad: {x}|Ünite tekrarı: {x}
Use of English: {x}|استخدام اللغة: {x}|Usage de l'anglais : {x}|Uso del inglés: {x}|İngilizce kullanımı: {x}
Final exam: {x}|الاختبار النهائي: {x}|Examen final : {x}|Examen final: {x}|Final sınavı: {x}
Education and climate|التعليم والمناخ|Éducation et climat|Educación y clima|Eğitim ve iklim
Technology and health|التكنولوجيا والصحة|Technologie et santé|Tecnología y salud|Teknoloji ve sağlık
Work and society|العمل والمجتمع|Travail et société|Trabajo y sociedad|İş ve toplum
Research and data|البحث والبيانات|Recherche et données|Investigación y datos|Araştırma ve veri
Building an argument|بناء الحجة|Construire un argument|Construir un argumento|Argüman kurmak
Law and media|القانون والإعلام|Droit et médias|Ley y medios|Hukuk ve medya
Travel and food|السفر والطعام|Voyage et alimentation|Viajes y comida|Seyahat ve yemek
Home and family|المنزل والعائلة|Maison et famille|Hogar y familia|Ev ve aile
People and feelings|الناس والمشاعر|Les gens et les émotions|Personas y sentimientos|İnsanlar ve duygular
Arts and science|الفنون والعلوم|Arts et sciences|Artes y ciencia|Sanat ve bilim
Government and money|الحكومة والمال|État et argent|Gobierno y dinero|Devlet ve para
Academic style|الأسلوب الأكاديمي|Style académique|Estilo académico|Akademik üslup
The final push|الدفعة الأخيرة|La dernière ligne droite|El último esfuerzo|Son hamle
Education and scholarships|التعليم والمنح|Éducation et bourses|Educación y becas|Eğitim ve burslar
Environment and climate|البيئة والمناخ|Environnement et climat|Medio ambiente y clima|Çevre ve iklim
Technology and innovation|التكنولوجيا والابتكار|Technologie et innovation|Tecnología e innovación|Teknoloji ve yenilik
Health and medicine|الصحة والطب|Santé et médecine|Salud y medicina|Sağlık ve tıp
Work and economy|العمل والاقتصاد|Travail et économie|Trabajo y economía|İş ve ekonomi
Society and culture|المجتمع والثقافة|Société et culture|Sociedad y cultura|Toplum ve kültür
Research and science|البحث والعلم|Recherche et science|Investigación y ciencia|Araştırma ve bilim
Describing data|وصف البيانات|Décrire des données|Describir datos|Veri betimleme
Academic verbs and arguments|الأفعال الأكاديمية والحجج|Verbes académiques et arguments|Verbos académicos y argumentos|Akademik fiiller ve argümanlar
Linking words and phrases|أدوات الربط وعباراته|Mots et expressions de liaison|Conectores y expresiones|Bağlaçlar ve bağlama ifadeleri
Crime and law|الجريمة والقانون|Crime et droit|Delito y ley|Suç ve hukuk
Media and advertising|الإعلام والإعلان|Médias et publicité|Medios y publicidad|Medya ve reklam
Travel and tourism|السفر والسياحة|Voyage et tourisme|Viajes y turismo|Seyahat ve turizm
Food and farming|الطعام والزراعة|Alimentation et agriculture|Comida y agricultura|Gıda ve tarım
Housing and cities|السكن والمدن|Logement et villes|Vivienda y ciudades|Konut ve şehirler
Family and relationships|العائلة والعلاقات|Famille et relations|Familia y relaciones|Aile ve ilişkiler
Personality and character|الشخصية والطباع|Personnalité et caractère|Personalidad y carácter|Kişilik ve karakter
Feelings and reactions|المشاعر وردود الفعل|Émotions et réactions|Sentimientos y reacciones|Duygular ve tepkiler
Arts and literature|الفنون والأدب|Arts et littérature|Arte y literatura|Sanat ve edebiyat
Science and space|العلوم والفضاء|Science et espace|Ciencia y espacio|Bilim ve uzay
Government and politics|الحكومة والسياسة|État et politique|Gobierno y política|Devlet ve siyaset
Business and money|الأعمال والمال|Affaires et argent|Negocios y dinero|İş dünyası ve para
Academic nouns|الأسماء الأكاديمية|Noms académiques|Sustantivos académicos|Akademik isimler
Strong adjectives for essays|صفات قوية للمقالات|Adjectifs forts pour les essais|Adjetivos potentes para ensayos|Kompozisyon için güçlü sıfatlar
Phrasal verbs for exams|أفعال مركّبة للاختبارات|Verbes à particule pour les examens|Phrasal verbs para exámenes|Sınavlar için öbek fiiller
{n} exam words with {x} translations. You have studied {n}.|{n} كلمة للاختبارات مع ترجمتها إلى {x}. درست منها {n}.|{n} mots d'examen avec traduction ({x}). Tu en as étudié {n}.|{n} palabras de examen con traducción ({x}). Has estudiado {n}.|{n} sınav kelimesi ve çevirisi ({x}). Çalıştığın: {n}.
Review {n} word|راجع الكلمات ({n})|Réviser {n} mot|Repasar {n} palabra|{n} kelime tekrar et
Review {n} words|راجع الكلمات ({n})|Réviser {n} mots|Repasar {n} palabras|{n} kelime tekrar et
Study flashcards|ادرس بالبطاقات|Étudier les cartes|Estudiar tarjetas|Kartlarla çalış
Flashcards|البطاقات|Cartes mémoire|Tarjetas|Bilgi kartları
Flip, check, remember|اقلب، تحقّق، تذكّر|Retourne, vérifie, retiens|Gira, comprueba, recuerda|Çevir, kontrol et, hatırla
Quick quiz|اختبار سريع|Quiz rapide|Prueba rápida|Hızlı test
Mixed words from every topic|كلمات منوّعة من كل المواضيع|Des mots de tous les thèmes|Palabras de todos los temas|Her konudan karışık kelimeler
Search words|ابحث في الكلمات|Chercher des mots|Buscar palabras|Kelime ara
Search in English or {x}|ابحث بالإنجليزية أو {x}|Chercher en anglais ou : {x}|Buscar en inglés o: {x}|İngilizce veya {x} ara
Topics|المواضيع|Thèmes|Temas|Konular
All words|كل الكلمات|Tous les mots|Todas las palabras|Tüm kelimeler
{n} of {n} words studied|درست {n} من {n} كلمة|{n} mots étudiés sur {n}|{n} de {n} palabras estudiadas|Çalışılan kelime: {n} / {n}
Start lesson|ابدأ الدرس|Commencer la leçon|Empezar la lección|Derse başla
Practise|تدرّب|S'entraîner|Practicar|Çalış
{n} left|المتبقي: {n}|Reste : {n}|Quedan {n}|Kalan: {n}
Review, {x}|مراجعة، {x}|Révision, {x}|Repaso, {x}|Tekrar, {x}
New word, {x}|كلمة جديدة، {x}|Nouveau mot, {x}|Palabra nueva, {x}|Yeni kelime, {x}
Show translation|أظهر الترجمة|Voir la traduction|Ver la traducción|Çeviriyi göster
Say the meaning aloud, then check.|قل المعنى بصوت عالٍ ثم تحقّق.|Dis le sens à voix haute, puis vérifie.|Di el significado en voz alta y comprueba.|Anlamını sesli söyle, sonra kontrol et.
Words you know come back after 1, 3, 7, 16 and 35 days.|الكلمات التي تعرفها تعود بعد 1 و3 و7 و16 و35 يومًا.|Les mots connus reviennent après 1, 3, 7, 16 et 35 jours.|Las palabras que sabes vuelven a los 1, 3, 7, 16 y 35 días.|Bildiğin kelimeler 1, 3, 7, 16 ve 35 gün sonra geri gelir.
Cards done|البطاقات المنجزة|Cartes faites|Tarjetas hechas|Biten kartlar
Not yet|ليس بعد|Pas encore|Todavía no|Henüz değil
I knew it|عرفتها|Je le savais|La sabía|Biliyordum
Session complete!|اكتملت الجلسة!|Session terminée !|¡Sesión completada!|Oturum tamamlandı!
Nothing to review|لا شيء للمراجعة|Rien à réviser|Nada que repasar|Tekrar edilecek bir şey yok
Come back tomorrow for your reviews.|عُد غدًا لمراجعاتك.|Reviens demain pour tes révisions.|Vuelve mañana para repasar.|Tekrarların için yarın gel.
You have studied every word. Come back when reviews are due.|درست كل الكلمات. عُد عندما يحين موعد المراجعة.|Tu as étudié tous les mots. Reviens quand il y aura des révisions.|Has estudiado todas las palabras. Vuelve cuando toque repasar.|Tüm kelimeleri çalıştın. Tekrar zamanı gelince dön.
Learn 10 more|تعلّم 10 أخرى|10 de plus|Aprender 10 más|10 tane daha öğren
This word is not in the course list.|هذه الكلمة ليست في قائمة الدورة.|Ce mot n'est pas dans la liste du cours.|Esta palabra no está en la lista del curso.|Bu kelime kurs listesinde yok.
Translate “{x}” with Claude|ترجم «{x}» باستخدام Claude|Traduire « {x} » avec Claude|Traducir «{x}» con Claude|“{x}” kelimesini Claude ile çevir
{n} word|الكلمات: {n}|{n} mot|{n} palabra|{n} kelime
{n} words|الكلمات: {n}|{n} mots|{n} palabras|{n} kelime
Strength {n} of 5|القوة {n} من 5|Maîtrise {n} sur 5|Dominio {n} de 5|Güç {n} / 5
The 14 rules that raise your score most. You have finished {n}.|14 قاعدة هي الأكثر رفعًا لدرجتك. أكملت منها {n}.|Les 14 règles qui font le plus monter ton score. Terminées : {n}.|Las 14 reglas que más suben tu nota. Terminadas: {n}.|Puanını en çok yükselten 14 kural. Bitirdiğin: {n}.
All grammar|كل القواعد|Toute la grammaire|Toda la gramática|Tüm dil bilgisi
The rule|القاعدة|La règle|La regla|Kural
In use|في الاستخدام|En pratique|En uso|Kullanımda
Common mistake|خطأ شائع|Erreur fréquente|Error frecuente|Yaygın hata
Next: {x}|التالي: {x}|Suivant : {x}|Siguiente: {x}|Sonraki: {x}
Four methods that work in every exam, because every exam tests the same abilities.|أربع طرق تنجح في كل اختبار، لأن كل الاختبارات تقيس القدرات نفسها.|Quatre méthodes valables pour tous les examens, car ils évaluent les mêmes capacités.|Cuatro métodos que sirven en todos los exámenes, porque todos miden lo mismo.|Her sınavda işe yarayan dört yöntem; çünkü her sınav aynı becerileri ölçer.
Reading|القراءة|Lecture|Lectura|Okuma
Listening|الاستماع|Écoute|Escucha|Dinleme
Writing|الكتابة|Écriture|Escritura|Yazma
Speaking|المحادثة|Expression orale|Expresión oral|Konuşma
Use of English|استخدام اللغة|Usage de l'anglais|Uso del inglés|İngilizce kullanımı
Find the answer in the text, prove it, move on.|جد الإجابة في النص، أثبتها، ثم انتقل.|Trouve la réponse dans le texte, prouve-la, avance.|Encuentra la respuesta en el texto, demuéstrala y sigue.|Cevabı metinde bul, kanıtla, devam et.
Predict before you hear, then follow the signposts.|توقّع قبل أن تسمع، ثم اتبع الإشارات.|Anticipe avant d'écouter, puis suis les repères.|Predice antes de oír y sigue las señales.|Dinlemeden önce tahmin et, sonra işaretleri izle.
Answer the question fully with one clear idea per paragraph.|أجب عن السؤال كاملًا بفكرة واضحة في كل فقرة.|Réponds à toute la question, avec une idée claire par paragraphe.|Responde a toda la pregunta con una idea clara por párrafo.|Soruyu tam yanıtla, her paragrafta tek net fikir olsun.
Speak smoothly, give reasons, and correct yourself calmly.|تحدّث بسلاسة، اذكر الأسباب، وصحّح نفسك بهدوء.|Parle avec fluidité, justifie-toi et corrige-toi calmement.|Habla con fluidez, da razones y corrígete con calma.|Akıcı konuş, neden göster ve hatanı sakince düzelt.
What examiners reward|ما يكافئه المصحّحون|Ce que les examinateurs récompensent|Lo que premian los examinadores|Sınav görevlileri neye puan verir
Answering the task|الإجابة عن المطلوب|Répondre au sujet|Responder a la tarea|Görevi yanıtlamak
Organisation|التنظيم|Organisation|Organización|Düzen
Vocabulary|المفردات|Vocabulaire|Vocabulario|Kelime bilgisi
Fluency and pronunciation|الطلاقة والنطق|Aisance et prononciation|Fluidez y pronunciación|Akıcılık ve telaffuz
Cover every part of the question and keep to the topic.|غطِّ كل أجزاء السؤال والتزم بالموضوع.|Traite chaque partie de la question sans sortir du sujet.|Cubre cada parte de la pregunta sin salirte del tema.|Sorunun her bölümünü yanıtla ve konudan sapma.
One idea per paragraph, linked logically, without a linking word in every sentence.|فكرة واحدة لكل فقرة، مترابطة منطقيًا، دون أداة ربط في كل جملة.|Une idée par paragraphe, bien reliée, sans mot de liaison dans chaque phrase.|Una idea por párrafo, con lógica y sin un conector en cada frase.|Her paragrafta tek fikir, mantıklı bağ, her cümlede bağlaç yok.
Precise words in natural combinations: 'a sharp rise', not 'a strong rise'.|كلمات دقيقة في تراكيب طبيعية: 'a sharp rise' وليس 'a strong rise'.|Des mots précis bien associés : 'a sharp rise', pas 'a strong rise'.|Palabras precisas en combinaciones naturales: 'a sharp rise', no 'a strong rise'.|Doğal birleşimlerde kesin kelimeler: 'a strong rise' değil, 'a sharp rise'.
A mix of simple and complex sentences, most of them free of errors.|مزيج من الجمل البسيطة والمركّبة، معظمها بلا أخطاء.|Des phrases simples et complexes, pour la plupart sans erreur.|Mezcla de frases simples y complejas, casi todas sin errores.|Çoğu hatasız, basit ve karmaşık cümlelerin karışımı.
In speaking, a steady pace, clear word stress and few long pauses.|في المحادثة: سرعة ثابتة، ونبر واضح، ووقفات طويلة قليلة.|À l'oral, un rythme régulier, un accent tonique clair et peu de longues pauses.|Al hablar, ritmo constante, acentuación clara y pocas pausas largas.|Konuşurken sabit hız, net vurgu ve az sayıda uzun duraklama.
All skills|كل المهارات|Toutes les compétences|Todas las destrezas|Tüm beceriler
The method|الطريقة|La méthode|El método|Yöntem
Traps|أفخاخ|Pièges|Trampas|Tuzaklar
Daily habit|عادة يومية|Habitude quotidienne|Hábito diario|Günlük alışkanlık
Essay frame|هيكل المقال|Plan d'essai|Esquema de ensayo|Kompozisyon iskeleti
Useful phrases|عبارات مفيدة|Expressions utiles|Frases útiles|Yararlı ifadeler
Use the structure, but always write your own sentences.|استخدم الهيكل، لكن اكتب جملك بنفسك دائمًا.|Utilise la structure, mais écris toujours tes propres phrases.|Usa la estructura, pero escribe siempre tus propias frases.|Yapıyı kullan ama cümleleri hep kendin yaz.
Learn two a week until they feel natural.|تعلّم عبارتين أسبوعيًا حتى تصبحا طبيعيتين.|Apprends-en deux par semaine jusqu'à ce qu'elles soient naturelles.|Aprende dos por semana hasta que te salgan solas.|Doğal gelene kadar haftada iki tane öğren.
I've read it|قرأته|J'ai lu|Ya lo leí|Okudum
Practise reading|تدرّب على القراءة|S'entraîner à lire|Practicar la lectura|Okuma çalış
Practise listening|تدرّب على الاستماع|S'entraîner à écouter|Practicar la escucha|Dinleme çalış
Practise writing|تدرّب على الكتابة|S'entraîner à écrire|Practicar la escritura|Yazma çalış
Practise speaking|تدرّب على المحادثة|S'entraîner à parler|Practicar la expresión oral|Konuşma çalış
Full IELTS mock exam|اختبار IELTS تجريبي كامل|Examen blanc IELTS complet|Simulacro completo de IELTS|Tam IELTS deneme sınavı
80 questions, 2 essays and an interview, with real timing. About 2 h 45 min.|80 سؤالًا ومقالان ومقابلة، بتوقيت حقيقي. نحو ساعتين و45 دقيقة.|80 questions, 2 essais et un entretien, en temps réel. Environ 2 h 45.|80 preguntas, 2 ensayos y una entrevista, con tiempo real. Unas 2 h 45 min.|80 soru, 2 kompozisyon ve bir mülakat, gerçek sürelerle. Yaklaşık 2 sa 45 dk.
Open the exam|افتح الاختبار|Ouvrir l'examen|Abrir el examen|Sınavı aç
Continue your exam|تابع اختبارك|Reprendre l'examen|Continuar el examen|Sınava devam et
Tap any word in a text to translate it.|اضغط على أي كلمة في النص لترجمتها.|Touche un mot du texte pour le traduire.|Toca una palabra del texto para traducirla.|Çevirmek için metindeki bir kelimeye dokun.
Play the recording, answer, then read the script.|شغّل التسجيل، أجب، ثم اقرأ النص.|Lance l'enregistrement, réponds, puis lis le texte.|Pon la grabación, responde y lee el guion.|Kaydı çal, yanıtla, sonra metni oku.
Cambridge-style tasks that sharpen every exam.|تمارين بأسلوب Cambridge تفيدك في كل اختبار.|Des exercices de style Cambridge, utiles à tous les examens.|Ejercicios tipo Cambridge, útiles para cualquier examen.|Her sınava yarayan Cambridge tarzı görevler.
Best: {x}|الأفضل: {x}|Record : {x}|Mejor: {x}|En iyi: {x}
All practice|كل التدريبات|Tous les exercices|Todas las prácticas|Tüm alıştırmalar
Start timer|شغّل المؤقّت|Lancer le chrono|Iniciar el tiempo|Süreyi başlat
Time is up|انتهى الوقت|Temps écoulé|Se acabó el tiempo|Süre doldu
Tap any word to translate it.|اضغط على أي كلمة لترجمتها.|Touche un mot pour le traduire.|Toca una palabra para traducirla.|Çevirmek için bir kelimeye dokun.
Check answers|تحقّق من الإجابات|Vérifier les réponses|Comprobar respuestas|Yanıtları kontrol et
Words from the text|كلمات من النص|Mots du texte|Palabras del texto|Metindeki kelimeler
Type your answer|اكتب إجابتك|Écris ta réponse|Escribe tu respuesta|Yanıtını yaz
Answer {n}|الإجابة {n}|Réponse {n}|Respuesta {n}|Yanıt {n}
Read the questions first, then play the recording.|اقرأ الأسئلة أولًا، ثم شغّل التسجيل.|Lis d'abord les questions, puis lance l'enregistrement.|Lee primero las preguntas y luego pon la grabación.|Önce soruları oku, sonra kaydı çal.
Stop|إيقاف|Arrêter|Parar|Durdur
Show the script|أظهر النص|Voir le texte|Ver el guion|Metni göster
Play recording|شغّل التسجيل|Lire l'enregistrement|Reproducir la grabación|Kaydı çal
Play slowly|شغّل ببطء|Lire lentement|Reproducir despacio|Yavaş çal
Playing…|جارٍ التشغيل…|Lecture…|Reproduciendo…|Çalıyor…
Finished.|انتهى.|Terminé.|Terminado.|Bitti.
Stopped.|توقّف.|Arrêté.|Parado.|Durduruldu.
Audio is not available in this browser. Open the script and read it aloud instead.|الصوت غير متاح في هذا المتصفّح. افتح النص واقرأه بصوت عالٍ.|Le son n'est pas disponible dans ce navigateur. Ouvre le texte et lis-le à voix haute.|El audio no está disponible en este navegador. Abre el guion y léelo en voz alta.|Bu tarayıcıda ses kullanılamıyor. Metni açıp sesli oku.
Perfect. Every answer is right.|ممتاز. كل الإجابات صحيحة.|Parfait. Toutes les réponses sont justes.|Perfecto. Todas las respuestas son correctas.|Mükemmel. Tüm yanıtlar doğru.
Good work. Read the explanations below.|عمل جيد. اقرأ الشرح أدناه.|Bon travail. Lis les explications ci-dessous.|Buen trabajo. Lee las explicaciones.|İyi iş. Aşağıdaki açıklamaları oku.
Read the explanations, then try again.|اقرأ الشرح ثم حاول من جديد.|Lis les explications, puis réessaie.|Lee las explicaciones e inténtalo otra vez.|Açıklamaları oku, sonra tekrar dene.
Try again|حاول من جديد|Réessayer|Intentar otra vez|Tekrar dene
{n} min|{n} د|{n} min|{n} min|{n} dk
{n} seconds|{n} ثانية|{n} secondes|{n} segundos|{n} saniye
minutes|دقيقة|minutes|minutos|dakika
All tasks|كل المهام|Toutes les tâches|Todas las tareas|Tüm görevler
Aim for at least {n} words.|اكتب {n} كلمة على الأقل.|Vise au moins {n} mots.|Escribe al menos {n} palabras.|En az {n} kelime yaz.
Your answer|إجابتك|Ta réponse|Tu respuesta|Yanıtın
Feedback|الملاحظات|Commentaires|Comentarios|Geri bildirim
Model answer|إجابة نموذجية|Réponse modèle|Respuesta modelo|Örnek yanıt
Write here. Your draft is saved as you type.|اكتب هنا. تُحفظ مسودتك أثناء الكتابة.|Écris ici. Ton brouillon est enregistré au fur et à mesure.|Escribe aquí. Tu borrador se guarda mientras escribes.|Buraya yaz. Taslağın yazarken kaydedilir.
Write at least 15 words first.|اكتب 15 كلمة على الأقل أولًا.|Écris d'abord au moins 15 mots.|Escribe primero al menos 15 palabras.|Önce en az 15 kelime yaz.
Start speaking time|ابدأ وقت التحدّث|Lancer le temps de parole|Iniciar el tiempo de habla|Konuşma süresini başlat
Prepare for {n} s|استعد {n} ثانية|Préparation : {n} s|Prepárate {n} s|{n} sn hazırlan
Your spoken answer, as text|إجابتك المنطوقة كنص|Ta réponse orale, en texte|Tu respuesta hablada, en texto|Sözlü yanıtın, metin olarak
Speak now|تحدّث الآن|Parler|Hablar ahora|Şimdi konuş
Press “Speak now”, or type what you said.|اضغط «تحدّث الآن» أو اكتب ما قلته.|Touche « Parler » ou écris ce que tu as dit.|Pulsa «Hablar ahora» o escribe lo que dijiste.|“Şimdi konuş”a bas ya da söylediğini yaz.
Allow the microphone, then try again|اسمح باستخدام الميكروفون ثم حاول من جديد|Autorise le micro, puis réessaie|Permite el micrófono e inténtalo otra vez|Mikrofona izin ver, sonra tekrar dene
Dictation did not start. Try again, or type|لم يبدأ الإملاء. حاول من جديد أو اكتب|La dictée n'a pas démarré. Réessaie ou écris|El dictado no empezó. Reinténtalo o escribe|Dikte başlamadı. Tekrar dene ya da yaz
Claude works only when you run the app on your computer. Everything else works here.|يعمل Claude فقط عند تشغيل التطبيق على حاسوبك. كل شيء آخر يعمل هنا.|Claude ne fonctionne que si tu lances l'application sur ton ordinateur. Tout le reste fonctionne ici.|Claude solo funciona cuando ejecutas la aplicación en tu ordenador. Todo lo demás funciona aquí.|Claude yalnızca uygulamayı bilgisayarında çalıştırdığında çalışır. Diğer her şey burada çalışır.
Claude works only when you run the app on your computer. Everything else works here. Your draft is saved.|يعمل Claude فقط عند تشغيل التطبيق على حاسوبك. كل شيء آخر يعمل هنا. مسودتك محفوظة.|Claude ne fonctionne que si tu lances l'application sur ton ordinateur. Tout le reste fonctionne ici. Ton brouillon est enregistré.|Claude solo funciona cuando ejecutas la aplicación en tu ordenador. Todo lo demás funciona aquí. Tu borrador está guardado.|Claude yalnızca uygulamayı bilgisayarında çalıştırdığında çalışır. Diğer her şey burada çalışır. Taslağın kaydedildi.
Choose the right exam|اختر الاختبار المناسب|Choisis le bon examen|Elige el examen adecuado|Doğru sınavı seç
First read your scholarship's rules: which exams it accepts, and the score you need in each skill.|اقرأ شروط منحتك أولًا: أي الاختبارات تقبل، والدرجة المطلوبة في كل مهارة.|Lis d'abord le règlement de ta bourse : examens acceptés et score exigé dans chaque compétence.|Lee primero las bases de tu beca: qué exámenes acepta y qué nota pide en cada destreza.|Önce bursunun kurallarını oku: hangi sınavları kabul ediyor ve her beceride kaç puan istiyor.
about {n} h {n} min|نحو {n} س {n} د|environ {n} h {n} min|unas {n} h {n} min|yaklaşık {n} sa {n} dk
about {n} h|نحو {n} س|environ {n} h|unas {n} h|yaklaşık {n} sa
about {n} min|نحو {n} د|environ {n} min|unos {n} min|yaklaşık {n} dk
{n} h {n} min|{n} س {n} د|{n} h {n} min|{n} h {n} min|{n} sa {n} dk
{n} h|{n} س|{n} h|{n} h|{n} sa
four separate modules|أربع وحدات منفصلة|quatre modules séparés|cuatro módulos separados|dört ayrı modül
What score do you need?|ما الدرجة التي تحتاجها؟|De quel score as-tu besoin ?|¿Qué nota necesitas?|Hangi puana ihtiyacın var?
Tap the level your scholarship asks for.|اضغط على المستوى الذي تطلبه منحتك.|Touche le niveau demandé par ta bourse.|Toca el nivel que pide tu beca.|Bursunun istediği seviyeye dokun.
Exam|الاختبار|Examen|Examen|Sınav
Approximate equivalents. A dash means the exam does not report that level.|معادلات تقريبية. الشرطة تعني أن الاختبار لا يغطي هذا المستوى.|Équivalences approximatives. Un tiret signifie que l'examen ne couvre pas ce niveau.|Equivalencias aproximadas. Un guion significa que el examen no informa de ese nivel.|Yaklaşık karşılıklar. Tire, sınavın o seviyeyi raporlamadığını gösterir.
IELTS band calculator|حاسبة درجات IELTS|Calculateur de score IELTS|Calculadora de banda IELTS|IELTS puan hesaplayıcı
The average is rounded to the nearest half band, and .25 and .75 round up.|يُقرّب المتوسط إلى أقرب نصف درجة، و‎.25 و‎.75 يُقرّبان للأعلى.|La moyenne est arrondie à la demi-bande la plus proche ; ,25 et ,75 montent.|La media se redondea a la media banda más cercana; ,25 y ,75 suben.|Ortalama en yakın yarım banda yuvarlanır; ,25 ve ,75 yukarı yuvarlanır.
Overall band|الدرجة الكلية|Score global|Banda global|Genel puan
Before you book|قبل أن تحجز|Avant de réserver|Antes de reservar|Kayıttan önce
Ask the scholarship office in writing which exams and versions they accept.|اسأل مكتب المنحة كتابيًا عن الاختبارات والنسخ المقبولة.|Demande par écrit au bureau des bourses quels examens et versions il accepte.|Pregunta por escrito a la oficina de becas qué exámenes y versiones acepta.|Burs ofisine hangi sınav ve sürümleri kabul ettiklerini yazılı olarak sor.
Take the test at least two months before the deadline, so that you have time for a retake.|قدّم الاختبار قبل الموعد النهائي بشهرين على الأقل، لتتمكن من الإعادة.|Passe le test au moins deux mois avant la date limite, pour pouvoir le repasser.|Haz el examen al menos dos meses antes del plazo, por si tienes que repetirlo.|Tekrar girebilmek için sınava son tarihten en az iki ay önce gir.
Check that your name on the booking matches your passport exactly.|تأكّد أن اسمك في الحجز يطابق جواز سفرك تمامًا.|Vérifie que ton nom correspond exactement à ton passeport.|Comprueba que tu nombre coincide exactamente con el pasaporte.|Kayıttaki adının pasaportunla birebir aynı olduğunu kontrol et.
Take one full official practice test before you pay.|جرّب اختبارًا رسميًا كاملًا قبل الدفع.|Fais un test blanc officiel complet avant de payer.|Haz una prueba oficial completa antes de pagar.|Ödemeden önce tam bir resmî deneme sınavı çöz.
Ask about fee waivers. Some universities and boards offer them.|اسأل عن الإعفاء من الرسوم. بعض الجامعات والجهات تقدّمه.|Renseigne-toi sur les exonérations de frais : certaines universités en proposent.|Pregunta por exenciones de tasas. Algunas universidades y entidades las ofrecen.|Ücret muafiyetini sor. Bazı üniversiteler ve kurumlar sunuyor.
All exams|كل الاختبارات|Tous les examens|Todos los exámenes|Tüm sınavlar
What is in the test|محتوى الاختبار|Contenu du test|Qué hay en el examen|Sınavda neler var
Key facts|معلومات أساسية|L'essentiel|Datos clave|Temel bilgiler
Made by|الجهة|Organisme|Organiza|Hazırlayan
Scores|الدرجات|Scores|Puntuación|Puanlar
Length|المدة|Durée|Duración|Süre
Valid for|الصلاحية|Validité|Validez|Geçerlilik
2 years|سنتان|2 ans|2 años|2 yıl
Official website|الموقع الرسمي|Site officiel|Web oficial|Resmî site
How to score high|كيف تحصل على درجة عالية|Comment obtenir un bon score|Cómo sacar buena nota|Nasıl yüksek puan alınır
Take the mock exam|ابدأ الاختبار التجريبي|Passer l'examen blanc|Hacer el simulacro|Deneme sınavına gir
Start practising|ابدأ التدريب|Commencer l'entraînement|Empezar a practicar|Çalışmaya başla
Your profile|ملفك الشخصي|Ton profil|Tu perfil|Profilin
Learning since|يتعلّم منذ|Apprend depuis|Aprendiendo desde|Öğrenmeye başlama:
Edit profile|تعديل الملف|Modifier le profil|Editar perfil|Profili düzenle
day streak|أيام متتالية|jours de suite|días de racha|günlük seri
total XP|مجموع النقاط|XP au total|XP en total|toplam XP
of {n} words studied|من {n} كلمة دُرست|mots étudiés sur {n}|de {n} palabras estudiadas|/ {n} kelime çalışıldı
level, by last check|المستوى حسب آخر اختبار|niveau, au dernier test|nivel, según la última prueba|son teste göre seviye
XP this week|نقاط هذا الأسبوع|XP cette semaine|XP esta semana|Bu haftaki XP
Badges|الأوسمة|Badges|Insignias|Rozetler
On fire|متوهّج|En feu|En llamas|Alev alev
High voltage|طاقة عالية|Haute tension|Alto voltaje|Yüksek voltaj
Word collector|جامع الكلمات|Collectionneur de mots|Coleccionista de palabras|Kelime koleksiyoncusu
Perfectionist|باحث عن الكمال|Perfectionniste|Perfeccionista|Mükemmeliyetçi
Rule master|خبير القواعد|Maître des règles|Maestro de las reglas|Kural ustası
Exam ready|جاهز للاختبار|Prêt pour l'examen|Listo para el examen|Sınava hazır
Complete|مكتمل|Complet|Completa|Tamamlandı
Reach a {n}-day streak|حقّق سلسلة من {n} أيام|Atteins une série de {n} jours|Consigue una racha de {n} días|{n} günlük seriye ulaş
Study {n} words|ادرس {n} كلمة|Étudie {n} mots|Estudia {n} palabras|{n} kelime çalış
Finish {n} lesson with no mistakes|أكمل {n} درس بلا أخطاء|Termine {n} leçon sans erreur|Termina {n} lección sin errores|{n} dersi hatasız bitir
Finish {n} lessons with no mistakes|دروس بلا أخطاء: {n}|Termine {n} leçons sans erreur|Termina {n} lecciones sin errores|{n} dersi hatasız bitir
Finish {n} grammar unit|أكمل وحدات القواعد: {n}|Termine {n} unité de grammaire|Termina {n} unidad de gramática|{n} dil bilgisi ünitesi bitir
Finish {n} grammar units|أكمل وحدات القواعد: {n}|Termine {n} unités de grammaire|Termina {n} unidades de gramática|{n} dil bilgisi ünitesi bitir
Finish {n} mock exam|أكمل اختبارات تجريبية: {n}|Termine {n} examen blanc|Termina {n} simulacro|{n} deneme sınavı bitir
Finish {n} mock exams|أكمل اختبارات تجريبية: {n}|Termine {n} examens blancs|Termina {n} simulacros|{n} deneme sınavı bitir
Study plan|خطة الدراسة|Plan d'étude|Plan de estudio|Çalışma planı
Set your exam date|حدّد تاريخ اختبارك|Indique la date de ton examen|Pon la fecha de tu examen|Sınav tarihini gir
to see your study plan.|لترى خطة دراستك.|pour voir ton plan d'étude.|para ver tu plan de estudio.|ve çalışma planını gör.
Your exam is today. Eat well, arrive early and trust your work.|اختبارك اليوم. كُل جيدًا، واحضر مبكرًا، وثق بعملك.|Ton examen est aujourd'hui. Mange bien, arrive tôt et fais-toi confiance.|Tu examen es hoy. Come bien, llega pronto y confía en tu trabajo.|Sınavın bugün. İyi beslen, erken git ve emeğine güven.
That date has passed. Choose your next exam date in Settings.|مضى هذا التاريخ. اختر موعد اختبارك القادم من الإعدادات.|Cette date est passée. Choisis la prochaine dans les Réglages.|Esa fecha ya pasó. Elige la próxima en Ajustes.|Bu tarih geçti. Ayarlar'dan yeni sınav tarihini seç.
Foundations, {x}|الأساسيات، {x}|Bases, {x}|Bases, {x}|Temeller, {x}
Exam skills, {x}|مهارات الاختبار، {x}|Compétences d'examen, {x}|Destrezas de examen, {x}|Sınav becerileri, {x}
Timed practice, {x}|تدريب بتوقيت، {x}|Entraînement chronométré, {x}|Práctica con tiempo, {x}|Süreli alıştırma, {x}
Final review, {x}|المراجعة النهائية، {x}|Révision finale, {x}|Repaso final, {x}|Son tekrar, {x}
{n} day|{n} يوم|{n} jour|{n} día|{n} gün
{n} days|{n} يومًا|{n} jours|{n} días|{n} gün
More to explore|المزيد لاستكشافه|À explorer aussi|Más para explorar|Keşfedilecek daha çok şey
Writing and speaking tasks|مهام الكتابة والمحادثة|Tâches d'écriture et d'oral|Tareas de escritura y habla|Yazma ve konuşma görevleri
Four step-by-step methods|أربع طرق خطوة بخطوة|Quatre méthodes pas à pas|Cuatro métodos paso a paso|Dört adım adım yöntem
Compare seven exams and scores|قارن سبعة اختبارات ودرجاتها|Compare sept examens et leurs scores|Compara siete exámenes y notas|Yedi sınavı ve puanlarını karşılaştır
Ten minutes every day beats two hours on Sunday.|عشر دقائق كل يوم أفضل من ساعتين يوم الأحد.|Dix minutes par jour valent mieux que deux heures le dimanche.|Diez minutos al día valen más que dos horas el domingo.|Her gün on dakika, pazar günü iki saatten iyidir.
Say each new word aloud. Your mouth learns too.|قل كل كلمة جديدة بصوت عالٍ. فمك يتعلّم أيضًا.|Dis chaque nouveau mot à voix haute. Ta bouche apprend aussi.|Di cada palabra nueva en voz alta. Tu boca también aprende.|Her yeni kelimeyi sesli söyle. Ağzın da öğrenir.
Mistakes show you what to study next.|الأخطاء تدلّك على ما تدرسه بعد ذلك.|Les erreurs te montrent quoi étudier ensuite.|Los errores te dicen qué estudiar después.|Hatalar sana sırada neyi çalışacağını gösterir.
Read one short article in English today.|اقرأ اليوم مقالًا قصيرًا بالإنجليزية.|Lis un court article en anglais aujourd'hui.|Lee hoy un artículo corto en inglés.|Bugün İngilizce kısa bir makale oku.
Use my photo|استخدم صورتي|Utiliser ma photo|Usar mi foto|Fotoğrafımı kullan
Remove photo|أزل الصورة|Supprimer la photo|Quitar la foto|Fotoğrafı kaldır
Character|الشخصية|Personnage|Personaje|Karakter
Colour|اللون|Couleur|Color|Renk
Colour {n}|اللون {n}|Couleur {n}|Color {n}|Renk {n}
My goal|هدفي|Mon objectif|Mi meta|Hedefim
What should Fenn call you?|بماذا يناديك فِن؟|Comment Fenn doit-il t'appeler ?|¿Cómo te llama Fenn?|Fenn sana ne desin?
For example: a master's scholarship in 2027|مثلًا: منحة ماجستير في 2027|Par exemple : une bourse de master en 2027|Por ejemplo: una beca de máster en 2027|Örneğin: 2027'de yüksek lisans bursu
Save changes|احفظ التغييرات|Enregistrer|Guardar cambios|Değişiklikleri kaydet
Cancel|إلغاء|Annuler|Cancelar|İptal
This picture could not be opened. Try a JPG or PNG.|تعذّر فتح هذه الصورة. جرّب JPG أو PNG.|Impossible d'ouvrir cette image. Essaie un JPG ou un PNG.|No se pudo abrir esta imagen. Prueba con JPG o PNG.|Bu resim açılamadı. JPG veya PNG dene.
Edit your name, picture and goal|عدّل اسمك وصورتك وهدفك|Modifie ton nom, ton image et ton objectif|Edita tu nombre, imagen y meta|Adını, resmini ve hedefini düzenle
App|التطبيق|Application|Aplicación|Uygulama
App language|لغة التطبيق|Langue de l'application|Idioma de la aplicación|Uygulama dili
Menus, buttons and messages. Lessons stay in English.|القوائم والأزرار والرسائل. تبقى الدروس بالإنجليزية.|Menus, boutons et messages. Les leçons restent en anglais.|Menús, botones y mensajes. Las lecciones siguen en inglés.|Menüler, düğmeler ve mesajlar. Dersler İngilizce kalır.
Translate words to|ترجمة الكلمات إلى|Traduire les mots en|Traducir palabras al|Kelimeleri şu dile çevir
The language of word meanings in lessons.|لغة معاني الكلمات في الدروس.|La langue des traductions dans les leçons.|El idioma de los significados en las lecciones.|Derslerdeki kelime anlamlarının dili.
Appearance|المظهر|Apparence|Apariencia|Görünüm
System follows your phone or computer.|«النظام» يتبع إعداد هاتفك أو حاسوبك.|« Système » suit ton téléphone ou ton ordinateur.|«Sistema» sigue tu teléfono u ordenador.|“Sistem”, telefonuna veya bilgisayarına uyar.
System|النظام|Système|Sistema|Sistem
Light|فاتح|Clair|Claro|Açık
Dark|داكن|Sombre|Oscuro|Koyu
Text size|حجم النص|Taille du texte|Tamaño del texto|Yazı boyutu
Makes everything on the page bigger.|يكبّر كل ما في الصفحة.|Agrandit toute la page.|Agranda toda la página.|Sayfadaki her şeyi büyütür.
Normal|عادي|Normal|Normal|Normal
Large|كبير|Grand|Grande|Büyük
Largest|الأكبر|Très grand|Muy grande|En büyük
Animations|الحركات|Animations|Animaciones|Animasyonlar
Confetti, moving buttons and transitions.|القصاصات الملوّنة وحركة الأزرار والانتقالات.|Confettis, boutons animés et transitions.|Confeti, botones animados y transiciones.|Konfeti, hareketli düğmeler ve geçişler.
Sound and voice|الصوت والنطق|Son et voix|Sonido y voz|Ses ve konuşma
Sound effects|المؤثرات الصوتية|Effets sonores|Efectos de sonido|Ses efektleri
Short sounds for right and wrong answers.|أصوات قصيرة للإجابات الصحيحة والخاطئة.|Petits sons pour les bonnes et mauvaises réponses.|Sonidos cortos para aciertos y errores.|Doğru ve yanlış yanıtlar için kısa sesler.
Say words automatically|نطق الكلمات تلقائيًا|Prononcer les mots automatiquement|Pronunciar palabras automáticamente|Kelimeleri otomatik söyle
Hear each word when it appears in a lesson.|استمع إلى كل كلمة عند ظهورها في الدرس.|Entends chaque mot quand il apparaît dans une leçon.|Oye cada palabra cuando aparece en una lección.|Derste çıkan her kelimeyi duy.
Listening questions|أسئلة الاستماع|Questions d'écoute|Preguntas de escucha|Dinleme soruları
Turn this off when you cannot listen.|أوقفها عندما لا تستطيع الاستماع.|Désactive-les quand tu ne peux pas écouter.|Desactívalas cuando no puedas escuchar.|Dinleyemediğin zaman kapat.
Voice accent|لهجة الصوت|Accent de la voix|Acento de la voz|Ses aksanı
Used when your device has that voice.|تُستخدم إذا كان الصوت متاحًا على جهازك.|Utilisé si ton appareil a cette voix.|Se usa si tu dispositivo tiene esa voz.|Cihazında o ses varsa kullanılır.
British|بريطانية|Britannique|Británico|İngiliz
American|أمريكية|Américain|Americano|Amerikan
Voice speed|سرعة الصوت|Vitesse de la voix|Velocidad de la voz|Ses hızı
For words, sentences and recordings.|للكلمات والجمل والتسجيلات.|Pour les mots, phrases et enregistrements.|Para palabras, frases y grabaciones.|Kelimeler, cümleler ve kayıtlar için.
Slow|بطيء|Lente|Lenta|Yavaş
Fast|سريع|Rapide|Rápida|Hızlı
Test the voice|جرّب الصوت|Tester la voix|Probar la voz|Sesi dene
No voice on this device|لا يوجد صوت على هذا الجهاز|Aucune voix sur cet appareil|No hay voz en este dispositivo|Bu cihazda ses yok
Learning|التعلّم|Apprentissage|Aprendizaje|Öğrenme
Shown on your home page and study plan.|يظهر في صفحتك الرئيسية وخطة دراستك.|Affiché sur ton accueil et ton plan d'étude.|Aparece en tu inicio y tu plan de estudio.|Ana sayfanda ve çalışma planında görünür.
Exam date|تاريخ الاختبار|Date de l'examen|Fecha del examen|Sınav tarihi
Needed for your study plan.|مطلوب لخطة دراستك.|Nécessaire pour ton plan d'étude.|Necesaria para tu plan de estudio.|Çalışma planın için gerekli.
Target level|المستوى المستهدف|Niveau visé|Nivel objetivo|Hedef seviye
The level your scholarship asks for.|المستوى الذي تطلبه منحتك.|Le niveau demandé par ta bourse.|El nivel que pide tu beca.|Bursunun istediği seviye.
How much you want to do each day.|مقدار ما تريد إنجازه كل يوم.|Ce que tu veux faire chaque jour.|Cuánto quieres hacer cada día.|Her gün ne kadar yapmak istediğin.
Your data|بياناتك|Tes données|Tus datos|Verilerin
Move your progress|انقل تقدّمك|Transférer ta progression|Mover tu progreso|İlerlemeni taşı
Save a file here, send it to your other device, and load it there. Both sets of progress are combined.|احفظ ملفًا هنا، أرسله إلى جهازك الآخر، وحمّله هناك. يُدمج تقدّم الجهازين.|Enregistre un fichier ici, envoie-le à ton autre appareil et charge-le là-bas. Les deux progressions sont réunies.|Guarda un archivo aquí, envíalo a tu otro dispositivo y cárgalo allí. Se combinan ambos progresos.|Burada bir dosya kaydet, diğer cihazına gönder ve orada yükle. İki ilerleme birleştirilir.
Save progress file|احفظ ملف التقدّم|Enregistrer le fichier|Guardar archivo|İlerleme dosyasını kaydet
Load progress file|حمّل ملف التقدّم|Charger un fichier|Cargar archivo|İlerleme dosyası yükle
This browser is not saving your progress. Free some space or leave private mode.|هذا المتصفّح لا يحفظ تقدّمك. حرّر بعض المساحة أو اخرج من وضع التصفّح الخاص.|Ce navigateur n'enregistre pas ta progression. Libère de l'espace ou quitte la navigation privée.|Este navegador no guarda tu progreso. Libera espacio o sal del modo privado.|Bu tarayıcı ilerlemeni kaydetmiyor. Biraz yer aç ya da gizli moddan çık.
Your progress|تقدّمك|Ta progression|Tu progreso|İlerlemen
Text|النص|Texte|Texto|Metin
Progress loaded.|تم تحميل التقدّم.|Progression chargée.|Progreso cargado.|İlerleme yüklendi.
This is not an Exam Hall progress file.|هذا ليس ملف تقدّم من Exam Hall.|Ce n'est pas un fichier de progression Exam Hall.|Este no es un archivo de progreso de Exam Hall.|Bu bir Exam Hall ilerleme dosyası değil.
Reset progress|إعادة ضبط التقدّم|Réinitialiser la progression|Restablecer el progreso|İlerlemeyi sıfırla
Clears lessons, words, XP and streak. Keeps your profile and settings.|يمسح الدروس والكلمات والنقاط والسلسلة. يبقي ملفك وإعداداتك.|Efface leçons, mots, XP et série. Garde ton profil et tes réglages.|Borra lecciones, palabras, XP y racha. Conserva tu perfil y ajustes.|Dersleri, kelimeleri, XP'yi ve seriyi siler. Profilin ve ayarların kalır.
Reset|إعادة ضبط|Réinitialiser|Restablecer|Sıfırla
Delete everything|حذف كل شيء|Tout supprimer|Borrar todo|Her şeyi sil
Removes your profile, settings and progress from this device.|يحذف ملفك وإعداداتك وتقدّمك من هذا الجهاز.|Supprime ton profil, tes réglages et ta progression de cet appareil.|Elimina tu perfil, ajustes y progreso de este dispositivo.|Profilini, ayarlarını ve ilerlemeni bu cihazdan siler.
Delete|حذف|Supprimer|Borrar|Sil
Your profile and progress stay on this device. There is no account, and nobody else can see them.|يبقى ملفك وتقدّمك على هذا الجهاز. لا يوجد حساب، ولا يراهما أحد غيرك.|Ton profil et ta progression restent sur cet appareil. Il n'y a pas de compte et personne d'autre ne peut les voir.|Tu perfil y progreso se quedan en este dispositivo. No hay cuenta y nadie más puede verlos.|Profilin ve ilerlemen bu cihazda kalır. Hesap yoktur ve başka kimse göremez.
Reset your progress?|إعادة ضبط تقدّمك؟|Réinitialiser ta progression ?|¿Restablecer tu progreso?|İlerlemen sıfırlansın mı?
Your lessons, words, XP and streak will be cleared. This cannot be undone.|ستُمسح دروسك وكلماتك ونقاطك وسلسلتك. لا يمكن التراجع عن ذلك.|Tes leçons, mots, XP et ta série seront effacés. C'est irréversible.|Se borrarán tus lecciones, palabras, XP y racha. No se puede deshacer.|Derslerin, kelimelerin, XP'n ve serin silinecek. Bu geri alınamaz.
Keep it|احتفظ بها|Garder|Conservar|Kalsın
Delete everything?|حذف كل شيء؟|Tout supprimer ?|¿Borrar todo?|Her şey silinsin mi?
Your profile, settings and progress will be removed from this device. This cannot be undone.|سيُحذف ملفك وإعداداتك وتقدّمك من هذا الجهاز. لا يمكن التراجع عن ذلك.|Ton profil, tes réglages et ta progression seront supprimés de cet appareil. C'est irréversible.|Se eliminarán tu perfil, ajustes y progreso de este dispositivo. No se puede deshacer.|Profilin, ayarların ve ilerlemen bu cihazdan silinecek. Bu geri alınamaz.
Sixteen questions, about eight minutes. If you do not know an answer, press Skip and do not guess. It is a quick estimate of grammar and vocabulary only.|ستة عشر سؤالًا، نحو ثماني دقائق. إن لم تعرف الإجابة فاضغط «تخطَّ» ولا تخمّن. هذا تقدير سريع للقواعد والمفردات فقط.|Seize questions, environ huit minutes. Si tu ne sais pas, touche « Passer » sans deviner. C'est une estimation rapide de la grammaire et du vocabulaire.|Dieciséis preguntas, unos ocho minutos. Si no sabes una, pulsa «Saltar» y no adivines. Es solo una estimación rápida de gramática y vocabulario.|On altı soru, yaklaşık sekiz dakika. Yanıtı bilmiyorsan tahmin etme, “Atla”ya bas. Bu yalnızca dil bilgisi ve kelime için hızlı bir tahmindir.
Your last result was|نتيجتك الأخيرة:|Ton dernier résultat :|Tu último resultado:|Son sonucun:
Start with unit 1 of the path and take your time with the words.|ابدأ بالوحدة 1 من المسار وخذ وقتك مع الكلمات.|Commence par l'unité 1 et prends ton temps avec les mots.|Empieza por la unidad 1 y tómate tu tiempo con las palabras.|Yolun 1. ünitesiyle başla ve kelimelere zaman ayır.
Follow the path and do two lessons a day.|اتبع المسار وأنجز درسين يوميًا.|Suis le parcours et fais deux leçons par jour.|Sigue el camino y haz dos lecciones al día.|Yolu izle ve günde iki ders yap.
You are close to most scholarship requirements. Add practice sets every week.|أنت قريب من متطلبات معظم المنح. أضف تدريبات كل أسبوع.|Tu es proche des exigences de la plupart des bourses. Ajoute des exercices chaque semaine.|Estás cerca de lo que pide la mayoría de las becas. Añade prácticas cada semana.|Çoğu bursun koşullarına yakınsın. Her hafta alıştırma ekle.
Focus on timed practice, accuracy and precise vocabulary.|ركّز على التدريب بتوقيت والدقة والمفردات المحكمة.|Concentre-toi sur le chronomètre, l'exactitude et un vocabulaire précis.|Céntrate en practicar con tiempo, la corrección y un vocabulario preciso.|Süreli alıştırmaya, doğruluğa ve kesin kelimelere odaklan.
Start the test|ابدأ الاختبار|Commencer le test|Empezar la prueba|Teste başla
Not now|ليس الآن|Pas maintenant|Ahora no|Şimdi değil
A complete Academic-style test with real timing. Rest between sections if you need to, but a running clock does not stop.|اختبار أكاديمي كامل بتوقيت حقيقي. استرح بين الأقسام إن احتجت، لكن الوقت لا يتوقف بعد بدئه.|Un test complet de type Academic, en temps réel. Repose-toi entre les sections, mais le chrono lancé ne s'arrête pas.|Una prueba completa tipo Academic con tiempo real. Descansa entre secciones, pero el reloj no se detiene una vez iniciado.|Gerçek süreli tam bir Academic tarzı sınav. Bölümler arasında dinlenebilirsin ama başlayan süre durmaz.
Start the mock exam|ابدأ الاختبار التجريبي|Commencer l'examen blanc|Empezar el simulacro|Deneme sınavına başla
Four sections|أربعة أقسام|Quatre sections|Cuatro secciones|Dört bölüm
Four recordings, 40 questions.|أربعة تسجيلات، 40 سؤالًا.|Quatre enregistrements, 40 questions.|Cuatro grabaciones, 40 preguntas.|Dört kayıt, 40 soru.
Three passages, 40 questions.|ثلاثة نصوص، 40 سؤالًا.|Trois textes, 40 questions.|Tres textos, 40 preguntas.|Üç metin, 40 soru.
Two tasks. Task 2 counts twice as much as Task 1.|مهمتان. تُحتسب المهمة 2 ضعف المهمة 1.|Deux tâches. La tâche 2 compte double.|Dos tareas. La tarea 2 vale el doble que la 1.|İki görev. 2. görev, 1. görevin iki katı sayılır.
A three-part interview. Answer aloud.|مقابلة من ثلاثة أجزاء. أجب بصوت عالٍ.|Un entretien en trois parties. Réponds à voix haute.|Una entrevista en tres partes. Responde en voz alta.|Üç bölümlü mülakat. Sesli yanıtla.
Before you start|قبل أن تبدأ|Avant de commencer|Antes de empezar|Başlamadan önce
Find a quiet room and about 2 hours 45 minutes. You can also do one section a day.|جد غرفة هادئة ونحو ساعتين و45 دقيقة. يمكنك أيضًا إنجاز قسم كل يوم.|Trouve une pièce calme et environ 2 h 45. Tu peux aussi faire une section par jour.|Busca un lugar tranquilo y unas 2 h 45 min. También puedes hacer una sección al día.|Sessiz bir oda ve yaklaşık 2 saat 45 dakika ayarla. Günde bir bölüm de yapabilirsin.
Use headphones, and test your sound on a practice recording first.|استخدم سماعات، وجرّب الصوت على تسجيل تدريبي أولًا.|Mets un casque et teste d'abord le son sur un exercice.|Usa auriculares y prueba antes el sonido con una práctica.|Kulaklık kullan ve sesi önce bir alıştırmada dene.
Put your phone away and keep paper and a pencil beside you.|أبعد هاتفك واحتفظ بورقة وقلم بجانبك.|Range ton téléphone et garde papier et crayon à portée.|Guarda el teléfono y ten papel y lápiz a mano.|Telefonunu kaldır, yanında kâğıt kalem bulundur.
Afterwards you get your bands, every answer explained, and the hard words translated.|بعد ذلك تحصل على درجاتك وشرح كل إجابة وترجمة الكلمات الصعبة.|Ensuite, tu obtiens tes scores, chaque réponse expliquée et les mots difficiles traduits.|Después tendrás tus bandas, cada respuesta explicada y las palabras difíciles traducidas.|Sonunda puanlarını, her yanıtın açıklamasını ve zor kelimelerin çevirisini alırsın.
Section {n} of {n}|القسم {n} من {n}|Section {n} sur {n}|Sección {n} de {n}|Bölüm {n} / {n}
Start Listening|ابدأ الاستماع|Commencer l'écoute|Empezar la escucha|Dinlemeye başla
Start Reading|ابدأ القراءة|Commencer la lecture|Empezar la lectura|Okumaya başla
Start Writing|ابدأ الكتابة|Commencer l'écriture|Empezar la escritura|Yazmaya başla
Start Speaking|ابدأ المحادثة|Commencer l'oral|Empezar a hablar|Konuşmaya başla
Skip this section|تخطَّ هذا القسم|Passer cette section|Saltar esta sección|Bu bölümü atla
Cancel this mock exam|ألغِ هذا الاختبار|Annuler cet examen blanc|Cancelar este simulacro|Bu denemeyi iptal et
Your mock exam results|نتائج اختبارك التجريبي|Résultats de ton examen blanc|Resultados de tu simulacro|Deneme sınavı sonuçların
estimated overall band|الدرجة الكلية التقديرية|score global estimé|banda global estimada|tahmini genel puan
Estimated band|درجة تقديرية|Score estimé|Banda estimada|Tahmini puan
{n} of {n} correct|{n} من {n} صحيحة|{n} bonnes réponses sur {n}|{n} de {n} correctas|{n} / {n} doğru
Not marked yet|لم يُصحّح بعد|Pas encore corrigé|Aún sin corregir|Henüz değerlendirilmedi
Mark my writing|صحّح كتابتي|Corriger mon écrit|Corregir mi escritura|Yazımı değerlendir
Mark my speaking|صحّح محادثتي|Corriger mon oral|Corregir mi expresión oral|Konuşmamı değerlendir
Mark again|صحّح من جديد|Corriger à nouveau|Corregir otra vez|Yeniden değerlendir
Or set the band yourself|أو حدّد الدرجة بنفسك|Ou fixe le score toi-même|O pon la banda tú|Ya da puanı kendin gir
Not set|غير محدّد|Non défini|Sin definir|Girilmedi
Your answers|إجاباتك|Tes réponses|Tus respuestas|Yanıtların
No answer.|لا توجد إجابة.|Pas de réponse.|Sin respuesta.|Yanıt yok.
Listening and Reading review|مراجعة الاستماع والقراءة|Correction de l'écoute et de la lecture|Revisión de escucha y lectura|Dinleme ve okuma incelemesi
Open each part to see every answer explained. Tap any word to translate it.|افتح كل جزء لترى شرح كل إجابة. اضغط على أي كلمة لترجمتها.|Ouvre chaque partie pour voir les explications. Touche un mot pour le traduire.|Abre cada parte para ver las explicaciones. Toca una palabra para traducirla.|Her yanıtın açıklaması için bölümleri aç. Çevirmek için kelimeye dokun.
Words to learn|كلمات للتعلّم|Mots à apprendre|Palabras para aprender|Öğrenilecek kelimeler
Bands are approximate, because each real test has its own conversion table. This is an original practice test, not an official IELTS paper.|الدرجات تقريبية لأن لكل اختبار حقيقي جدول تحويل خاصًا. هذا اختبار تدريبي أصلي وليس اختبار IELTS رسميًا.|Les scores sont approximatifs, car chaque test a son propre barème. Ceci est un test original, pas un sujet IELTS officiel.|Las bandas son aproximadas, porque cada examen real tiene su propia tabla. Es una práctica original, no un examen oficial de IELTS.|Puanlar yaklaşıktır, çünkü her gerçek sınavın kendi dönüşüm tablosu vardır. Bu özgün bir denemedir, resmî IELTS sınavı değildir.
Save results and close this exam|احفظ النتائج وأغلق الاختبار|Enregistrer et fermer l'examen|Guardar resultados y cerrar|Sonuçları kaydet ve sınavı kapat
Words. All 20 words studied. Practise the weakest ones.|الكلمات. درست الكلمات العشرين كلها. تدرّب على الأضعف.|Mots. Les 20 mots sont étudiés. Revois les plus faibles.|Palabras. Has estudiado las 20. Practica las más flojas.|Kelimeler. 20 kelimenin hepsi çalışıldı. En zayıfları çalış.
Words. Lesson {n} of 4, five new words|الكلمات. الدرس {n} من 4، خمس كلمات جديدة|Mots. Leçon {n} sur 4, cinq nouveaux mots|Palabras. Lección {n} de 4, cinco palabras nuevas|Kelimeler. Ders {n} / 4, beş yeni kelime
Grammar. Learn the rule, then use it|القواعد. تعلّم القاعدة ثم استخدمها|Grammaire. Apprends la règle, puis utilise-la|Gramática. Aprende la regla y úsala|Dil bilgisi. Kuralı öğren, sonra kullan
Skill guide. A step-by-step method|دليل المهارة. طريقة خطوة بخطوة|Guide. Une méthode pas à pas|Guía. Un método paso a paso|Beceri rehberi. Adım adım bir yöntem
Speaking. Answer a real exam question|المحادثة. أجب عن سؤال بأسلوب الاختبار|Oral. Réponds à une question d'examen|Expresión oral. Responde a una pregunta de examen|Konuşma. Bir sınav sorusunu yanıtla
Writing. Write a real exam answer|الكتابة. اكتب إجابة بأسلوب الاختبار|Écriture. Rédige une réponse d'examen|Escritura. Escribe una respuesta de examen|Yazma. Bir sınav yanıtı yaz
Reading. One text with questions|القراءة. نص واحد مع أسئلة|Lecture. Un texte avec des questions|Lectura. Un texto con preguntas|Okuma. Soruları olan bir metin
Listening. One recording with questions|الاستماع. تسجيل واحد مع أسئلة|Écoute. Un enregistrement avec des questions|Escucha. Una grabación con preguntas|Dinleme. Soruları olan bir kayıt
Use of English. Cambridge-style questions|استخدام اللغة. أسئلة بأسلوب Cambridge|Usage de l'anglais. Questions de style Cambridge|Uso del inglés. Preguntas tipo Cambridge|İngilizce kullanımı. Cambridge tarzı sorular
Unit review. Mixed words from this unit|مراجعة الوحدة. كلمات منوّعة من هذه الوحدة|Révision. Des mots variés de cette unité|Repaso. Palabras variadas de esta unidad|Ünite tekrarı. Bu üniteden karışık kelimeler
Final exam. All four sections, with real timing|الاختبار النهائي. الأقسام الأربعة بتوقيت حقيقي|Examen final. Les quatre sections, en temps réel|Examen final. Las cuatro secciones, con tiempo real|Final sınavı. Gerçek süreyle dört bölüm
Show what you know|أظهر ما تعرفه|Montre ce que tu sais|Demuestra lo que sabes|Bildiklerini göster
Practise again|تدرّب من جديد|S'entraîner encore|Practicar otra vez|Tekrar çalış
Jump here|انتقل إلى هنا|Aller ici|Saltar aquí|Buraya atla
See the words|اعرض الكلمات|Voir les mots|Ver las palabras|Kelimeleri gör
Read the rule first|اقرأ القاعدة أولًا|Lire d'abord la règle|Leer primero la regla|Önce kuralı oku
New word|كلمة جديدة|Nouveau mot|Palabra nueva|Yeni kelime
Leave the lesson|اترك الدرس|Quitter la leçon|Salir de la lección|Dersten çık
Lesson progress|تقدّم الدرس|Progression de la leçon|Progreso de la lección|Ders ilerlemesi
What does this word mean?|ما معنى هذه الكلمة؟|Que signifie ce mot ?|¿Qué significa esta palabra?|Bu kelime ne demek?
Choose the English word|اختر الكلمة الإنجليزية|Choisis le mot anglais|Elige la palabra en inglés|İngilizce kelimeyi seç
Tap what you hear|اضغط على ما تسمعه|Touche ce que tu entends|Toca lo que oyes|Duyduğuna dokun
Complete the sentence|أكمل الجملة|Complète la phrase|Completa la frase|Cümleyi tamamla
Write this in English|اكتب هذا بالإنجليزية|Écris ceci en anglais|Escribe esto en inglés|Bunu İngilizce yaz
Tap the matching pairs|اضغط على الأزواج المتطابقة|Touche les paires|Toca las parejas|Eşleşen çiftlere dokun
Choose the best answer|اختر أفضل إجابة|Choisis la meilleure réponse|Elige la mejor respuesta|En iyi yanıtı seç
Which sentence is correct?|أي جملة صحيحة؟|Quelle phrase est correcte ?|¿Qué frase es correcta?|Hangi cümle doğru?
Missing word:|الكلمة الناقصة:|Mot manquant :|Palabra que falta:|Eksik kelime:
Previous mistake|خطأ سابق|Erreur précédente|Error anterior|Önceki hata
Starts with “{x}”|تبدأ بـ “{x}”|Commence par « {x} »|Empieza por «{x}»|“{x}” ile başlar
Skip|تخطَّ|Passer|Saltar|Atla
Check|تحقّق|Vérifier|Comprobar|Kontrol et
Can't listen now|لا أستطيع الاستماع الآن|Je ne peux pas écouter|Ahora no puedo escuchar|Şu an dinleyemem
Correct answer:|الإجابة الصحيحة:|Bonne réponse :|Respuesta correcta:|Doğru yanıt:
You will see these pairs again.|سترى هذه الأزواج مرة أخرى.|Tu reverras ces paires.|Volverás a ver estas parejas.|Bu çiftleri yeniden göreceksin.
Nice!|جميل!|Super !|¡Muy bien!|Güzel!
Correct!|صحيح!|Correct !|¡Correcto!|Doğru!
Great work!|عمل رائع!|Excellent travail !|¡Gran trabajo!|Harika iş!
Exactly right!|صحيح تمامًا!|Tout à fait !|¡Exacto!|Aynen öyle!
Well done!|أحسنت!|Bravo !|¡Bien hecho!|Aferin!
Leave this lesson?|تترك هذا الدرس؟|Quitter cette leçon ?|¿Salir de esta lección?|Bu dersten çıkılsın mı?
You will lose your progress in it.|ستفقد تقدّمك فيه.|Tu perdras ta progression dans celle-ci.|Perderás tu progreso en ella.|Bu dersteki ilerlemen silinir.
Keep learning|واصل التعلّم|Continuer la leçon|Seguir aprendiendo|Öğrenmeye devam et
Leave|اترك|Quitter|Salir|Çık
Your level is {x}|مستواك هو {x}|Ton niveau est {x}|Tu nivel es {x}|Seviyen {x}
Perfect lesson!|درس مثالي!|Leçon parfaite !|¡Lección perfecta!|Kusursuz ders!
Lesson complete!|اكتمل الدرس!|Leçon terminée !|¡Lección completada!|Ders tamamlandı!
XP earned|النقاط|XP gagnés|XP ganados|Kazanılan XP
Amazing|مذهل|Incroyable|Increíble|Muhteşem
Great|رائع|Super|Genial|Harika
Good|جيد|Bien|Bien|İyi
Time|الوقت|Temps|Tiempo|Süre
Come back tomorrow to keep it going.|عُد غدًا لتواصل السلسلة.|Reviens demain pour la continuer.|Vuelve mañana para mantenerla.|Sürdürmek için yarın yine gel.
You are building a real habit. Keep it going tomorrow.|أنت تبني عادة حقيقية. واصل غدًا.|Tu construis une vraie habitude. Continue demain.|Estás creando un hábito de verdad. Sigue mañana.|Gerçek bir alışkanlık kuruyorsun. Yarın da devam et.
Nothing to do here|لا شيء هنا الآن|Rien à faire ici|Nada que hacer aquí|Burada yapılacak bir şey yok
Go to your path|اذهب إلى مسارك|Aller à ton parcours|Ir a tu camino|Yoluna git
Each recording plays once. Read the questions first, then press Play.|يُشغَّل كل تسجيل مرة واحدة. اقرأ الأسئلة أولًا ثم اضغط Play.|Chaque enregistrement est lu une seule fois. Lis d'abord les questions, puis touche Play.|Cada grabación suena una sola vez. Lee primero las preguntas y pulsa Play.|Her kayıt bir kez çalar. Önce soruları oku, sonra Play'e bas.
The 32 minutes include 2 minutes at the end to check your answers.|تشمل الدقائق الـ32 دقيقتين في النهاية لمراجعة إجاباتك.|Les 32 minutes comprennent 2 minutes à la fin pour vérifier tes réponses.|Los 32 minutos incluyen 2 al final para revisar tus respuestas.|32 dakikanın son 2 dakikası yanıtlarını kontrol etmen içindir.
Word translation is off until you finish, as in the real exam.|ترجمة الكلمات متوقفة حتى تنتهي، كما في الاختبار الحقيقي.|La traduction des mots est désactivée jusqu'à la fin, comme au vrai examen.|La traducción está desactivada hasta que termines, como en el examen real.|Gerçek sınavdaki gibi, bitirene kadar kelime çevirisi kapalıdır.
Leave no gaps: a wrong answer costs nothing.|لا تترك فراغًا: الإجابة الخاطئة لا تخصم شيئًا.|Ne laisse aucun blanc : une erreur ne coûte rien.|No dejes huecos: un error no resta.|Boş bırakma: yanlış yanıt puan götürmez.
Aim for 20 minutes on Task 1 and 40 minutes on Task 2.|خصّص 20 دقيقة للمهمة 1 و40 دقيقة للمهمة 2.|Prévois 20 minutes pour la tâche 1 et 40 pour la tâche 2.|Dedica 20 minutos a la tarea 1 y 40 a la tarea 2.|1. göreve 20, 2. göreve 40 dakika ayır.
Spelling help is off, as in the real exam.|التدقيق الإملائي متوقف، كما في الاختبار الحقيقي.|L'aide à l'orthographe est désactivée, comme au vrai examen.|La ayuda ortográfica está desactivada, como en el examen real.|Gerçek sınavdaki gibi yazım yardımı kapalıdır.
Where your browser allows it, “Speak now” turns your speech into text, so that it can be marked. Otherwise, type what you say.|إذا سمح متصفّحك، يحوّل زر “Speak now” كلامك إلى نص ليُصحّح. وإلا فاكتب ما تقوله.|Si ton navigateur le permet, « Speak now » transforme ta voix en texte pour la correction. Sinon, écris ce que tu dis.|Si tu navegador lo permite, «Speak now» convierte tu voz en texto para corregirla. Si no, escribe lo que dices.|Tarayıcın izin veriyorsa “Speak now” konuşmanı değerlendirilmek üzere metne çevirir. Yoksa söylediğini yaz.
Speak in full answers: give a reason and an example.|تحدّث بإجابات كاملة: اذكر سببًا ومثالًا.|Fais des réponses complètes : une raison et un exemple.|Da respuestas completas: una razón y un ejemplo.|Tam yanıtlar ver: bir neden ve bir örnek söyle.
Your overall band appears when all four sections have a band. Still missing: {x}.|تظهر درجتك الكلية عندما تحصل الأقسام الأربعة على درجة. المتبقي: {x}.|Ton score global apparaît quand les quatre sections ont un score. Il manque : {x}.|Tu banda global aparece cuando las cuatro secciones tienen banda. Falta: {x}.|Genel puanın dört bölümün de puanı olunca görünür. Eksik: {x}.
Task {n}: your answer and a model answer|المهمة {n}: إجابتك وإجابة نموذجية|Tâche {n} : ta réponse et un modèle|Tarea {n}: tu respuesta y un modelo|Görev {n}: yanıtın ve örnek yanıt
Your answer, {n} words|إجابتك، عدد الكلمات: {n}|Ta réponse, {n} mots|Tu respuesta, {n} palabras|Yanıtın, {n} kelime
Model answer for Part 2|إجابة نموذجية للجزء 2|Modèle pour la partie 2|Modelo para la parte 2|2. bölüm için örnek yanıt
This reaches {x}, the target level you chose.|هذا يحقّق {x}، المستوى الذي اخترته.|Cela atteint {x}, le niveau que tu vises.|Esto alcanza {x}, el nivel que elegiste.|Bu, seçtiğin hedef seviye {x} için yeterli.
Your target, {x}, starts at about band {x}. You need {x} more.|هدفك {x} يبدأ من نحو {x}. تحتاج إلى {x} إضافية.|Ton objectif, {x}, commence vers {x}. Il te manque {x}.|Tu meta, {x}, empieza hacia la banda {x}. Te falta {x}.|Hedefin {x}, yaklaşık {x} puandan başlar. {x} puan daha gerekiyor.
Keep working|واصل العمل|Continuer à travailler|Seguir trabajando|Çalışmaya devam et
Go back|رجوع|Retour|Volver|Geri dön
Full mock exams|اختبارات تجريبية كاملة|Examens blancs complets|Simulacros completos|Tam deneme sınavları
Real timing, an estimated score, and an explanation for every answer.|توقيت حقيقي ودرجة تقديرية وشرح لكل إجابة.|Temps réel, score estimé et explication pour chaque réponse.|Tiempo real, una nota estimada y una explicación para cada respuesta.|Gerçek süre, tahmini puan ve her yanıt için açıklama.
Full TOEFL iBT mock exam|اختبار TOEFL iBT تجريبي كامل|Examen blanc TOEFL iBT complet|Simulacro completo de TOEFL iBT|Tam TOEFL iBT deneme sınavı
Full Duolingo English Test mock exam|اختبار Duolingo English Test تجريبي كامل|Examen blanc Duolingo English Test complet|Simulacro completo de Duolingo English Test|Tam Duolingo English Test deneme sınavı
About 2 h 45 min|نحو ساعتين و45 دقيقة|Environ 2 h 45|Unas 2 h 45 min|Yaklaşık 2 sa 45 dk
About 1 h 30 min|نحو ساعة و30 دقيقة|Environ 1 h 30|Una hora y media|Yaklaşık 1 sa 30 dk
1 h to 1 h 20 min|من ساعة إلى ساعة و20 دقيقة|De 1 h à 1 h 20|De 1 h a 1 h 20 min|1 sa ile 1 sa 20 dk arası
120 items in the 2026 format, with real timing. Your first modules decide how hard the second ones are.|120 سؤالًا بنظام 2026 وبتوقيت حقيقي. نتيجتك في الجزء الأول تحدد صعوبة الجزء الثاني.|120 questions au format 2026, en temps réel. Tes premiers modules décident de la difficulté des suivants.|120 preguntas con el formato de 2026 y tiempo real. Tus primeros módulos deciden la dificultad de los segundos.|2026 formatında, gerçek süreyle 120 soru. İlk modüllerdeki sonucun ikincilerin zorluğunu belirler.
All 13 question types, each with its own clock. The real test adapts to you. This one mixes easier and harder questions.|كل أنواع الأسئلة الثلاثة عشر، ولكل منها وقته. الاختبار الحقيقي يتكيّف مع مستواك، أما هذا فيمزج أسئلة سهلة وصعبة.|Les 13 types de questions, chacun avec son chrono. Le vrai test s'adapte à toi. Celui-ci mélange questions faciles et difficiles.|Los 13 tipos de preguntas, cada uno con su reloj. El examen real se adapta a ti. Este mezcla preguntas fáciles y difíciles.|Her biri kendi süresiyle 13 soru türünün tamamı. Gerçek sınav sana uyum sağlar. Bu sınav kolay ve zor soruları karıştırır.
1 h to 1 h 20 min. You can rest or leave between parts, and your place is kept.|من ساعة إلى ساعة و20 دقيقة. يمكنك أن تستريح أو تخرج بين الأجزاء، ويُحفظ مكانك.|De 1 h à 1 h 20. Tu peux te reposer ou partir entre les parties : ta place est gardée.|De 1 h a 1 h 20 min. Puedes descansar o salir entre las partes, y se guarda tu lugar.|1 sa ile 1 sa 20 dk arası. Bölümler arasında dinlenebilir veya çıkabilirsin; yerin saklanır.
About 1 h 30 min. You can rest or leave between parts, and your place is kept.|نحو ساعة و30 دقيقة. يمكنك أن تستريح أو تخرج بين الأجزاء، ويُحفظ مكانك.|Environ 1 h 30. Tu peux te reposer ou partir entre les parties : ta place est gardée.|Una hora y media. Puedes descansar o salir entre las partes, y se guarda tu lugar.|Yaklaşık 1 sa 30 dk. Bölümler arasında dinlenebilir veya çıkabilirsin; yerin saklanır.
Speaking works best in Chrome or Edge with a microphone. You can also type.|تعمل المحادثة بأفضل شكل على Chrome أو Edge مع ميكروفون. ويمكنك الكتابة أيضًا.|L'oral marche mieux dans Chrome ou Edge avec un micro. Tu peux aussi écrire.|La parte oral funciona mejor en Chrome o Edge con micrófono. También puedes escribir.|Konuşma, mikrofonla Chrome veya Edge'de en iyi çalışır. Yazabilirsin de.
Afterwards you get estimated scores and an explanation for every answer.|بعد ذلك تحصل على درجات تقديرية وشرح لكل إجابة.|Ensuite, tu reçois des scores estimés et une explication pour chaque réponse.|Después recibes notas estimadas y una explicación para cada respuesta.|Sonunda tahmini puanlar ve her yanıt için bir açıklama alırsın.
This is an original practice test, not an official one. The format follows published guides from 2026 and can change.|هذا اختبار تدريبي أصلي وليس رسميًا. يتبع النظامُ أدلة منشورة عام 2026 وقد يتغير.|C'est un test d'entraînement original, pas un test officiel. Le format suit des guides publiés en 2026 et peut changer.|Es una prueba de práctica original, no oficial. El formato sigue guías publicadas en 2026 y puede cambiar.|Bu özgün bir alıştırma sınavıdır, resmî değildir. Format 2026'da yayımlanan rehberlere dayanır ve değişebilir.
Part {n} of {n}|الجزء {n} من {n}|Partie {n} sur {n}|Parte {n} de {n}|Bölüm {n} / {n}
Start this part|ابدأ هذا الجزء|Commencer cette partie|Empezar esta parte|Bu bölüme başla
Skip the reading section|تخطَّ قسم القراءة|Passer la section lecture|Saltar la sección de lectura|Okuma bölümünü atla
Skip the listening section|تخطَّ قسم الاستماع|Passer la section écoute|Saltar la sección de escucha|Dinleme bölümünü atla
Skip the writing section|تخطَّ قسم الكتابة|Passer la section écrit|Saltar la sección de escritura|Yazma bölümünü atla
Skip the speaking section|تخطَّ قسم المحادثة|Passer la section oral|Saltar la sección oral|Konuşma bölümünü atla
I will type my answers, with three times the time|سأكتب إجاباتي، مع ثلاثة أضعاف الوقت|J'écrirai mes réponses, avec trois fois plus de temps|Escribiré mis respuestas, con el triple de tiempo|Yanıtlarımı yazacağım, üç kat süreyle
If you speak, your browser may ask to use the microphone. Allow it before you start.|إذا كنت ستتحدث فقد يطلب المتصفح استخدام الميكروفون. اسمح به قبل أن تبدأ.|Si tu parles, ton navigateur peut demander le micro. Autorise-le avant de commencer.|Si hablas, el navegador puede pedir usar el micrófono. Permítelo antes de empezar.|Konuşacaksan tarayıcın mikrofon izni isteyebilir. Başlamadan önce izin ver.
Skip this section?|هل تتخطى هذا القسم؟|Passer cette section ?|¿Saltar esta sección?|Bu bölüm atlansın mı?
It will have no score, so there will be no overall score. You cannot come back to it.|لن تكون له درجة، ولذلك لن تظهر درجة كلية. ولا يمكنك الرجوع إليه.|Elle n'aura pas de score, donc pas de score global. Tu ne pourras pas y revenir.|No tendrá nota, así que no habrá nota global. No podrás volver a ella.|Puanı olmaz, bu yüzden genel puan da çıkmaz. Bu bölüme geri dönemezsin.
Skip section|تخطَّ القسم|Passer|Saltar sección|Bölümü atla
Finish this part?|هل تنهي هذا الجزء؟|Terminer cette partie ?|¿Terminar esta parte?|Bu bölüm bitirilsin mi?
Questions without an answer count as wrong. You can rest before the next part.|الأسئلة من دون إجابة تُحسب خطأ. يمكنك أن تستريح قبل الجزء التالي.|Les questions sans réponse comptent comme fausses. Tu peux te reposer avant la partie suivante.|Las preguntas sin respuesta cuentan como errores. Puedes descansar antes de la siguiente parte.|Yanıtsız sorular yanlış sayılır. Sonraki bölümden önce dinlenebilirsin.
Finish this part|أنهِ هذا الجزء|Terminer cette partie|Terminar esta parte|Bu bölümü bitir
Save and close?|هل تحفظ وتغلق؟|Enregistrer et fermer ?|¿Guardar y cerrar?|Kaydedip kapatılsın mı?
Your scores are kept in your history. Your answers and feedback will be deleted.|تبقى درجاتك في سجلك، وتُحذف إجاباتك والملاحظات.|Tes scores restent dans ton historique. Tes réponses et les commentaires seront supprimés.|Tus notas quedan en tu historial. Tus respuestas y los comentarios se borrarán.|Puanların geçmişinde kalır. Yanıtların ve geri bildirim silinir.
Save and close|احفظ وأغلق|Enregistrer et fermer|Guardar y cerrar|Kaydet ve kapat
Cancel this mock exam?|هل تلغي هذا الاختبار؟|Annuler cet examen blanc ?|¿Cancelar este simulacro?|Bu deneme iptal edilsin mi?
Your answers in this mock exam will be lost.|ستفقد إجاباتك في هذا الاختبار.|Tes réponses dans cet examen blanc seront perdues.|Perderás tus respuestas de este simulacro.|Bu denemedeki yanıtların silinir.
Cancel the exam|ألغِ الاختبار|Annuler l'examen|Cancelar el simulacro|Sınavı iptal et
estimated overall score, out of {n}|الدرجة الكلية التقديرية من {n}|score global estimé, sur {n}|nota global estimada, sobre {n}|tahmini genel puan, en fazla {n}
Your target, {x}, starts at about {n}. You need {n} more.|هدفك {x} يبدأ من نحو {n}. تحتاج إلى {n} إضافية.|Ton objectif, {x}, commence vers {n}. Il te manque {n}.|Tu objetivo, {x}, empieza en unos {n}. Te faltan {n}.|Hedefin {x} yaklaşık {n} puandan başlar. {n} puan daha gerekiyor.
Your overall score appears when all four sections have a score. Still missing: {x}.|تظهر درجتك الكلية عندما تحصل الأقسام الأربعة على درجة. المتبقي: {x}.|Ton score global apparaît quand les quatre sections ont un score. Il manque : {x}.|Tu nota global aparece cuando las cuatro secciones tienen nota. Falta: {x}.|Genel puanın, dört bölümün de puanı olunca görünür. Eksik: {x}.
{n} of {n} points|{n} من {n} نقطة|{n} points sur {n}|{n} de {n} puntos|{n} / {n} puan
Estimated score|درجة تقديرية|Score estimé|Nota estimada|Tahmini puan
Combined scores|الدرجات المجمّعة|Scores combinés|Notas combinadas|Birleşik puanlar
Literacy|القراءة والكتابة|Littératie|Lectoescritura|Okuryazarlık
Comprehension|الفهم|Compréhension|Comprensión|Anlama
Conversation|التحاور|Conversation|Conversación|Karşılıklı konuşma
Production|الإنتاج اللغوي|Production|Producción|Üretim
Or set the score yourself|أو حدّد الدرجة بنفسك|Ou choisis toi-même le score|O pon tú la nota|Ya da puanı kendin belirle
Your sentences were marked automatically and also count.|صُحّحت جملك تلقائيًا وتُحسب أيضًا.|Tes phrases ont été corrigées automatiquement et comptent aussi.|Tus frases se corrigieron automáticamente y también cuentan.|Cümlelerin otomatik değerlendirildi ve onlar da sayılır.
Your repeated sentences were marked automatically and also count.|صُحّحت الجمل التي كررتها تلقائيًا وتُحسب أيضًا.|Tes phrases répétées ont été corrigées automatiquement et comptent aussi.|Las frases que repetiste se corrigieron automáticamente y también cuentan.|Tekrarladığın cümleler otomatik değerlendirildi ve onlar da sayılır.
This is an AI estimate, not an official score.|هذا تقدير من الذكاء الاصطناعي وليس درجة رسمية.|C'est une estimation de l'IA, pas un score officiel.|Es una estimación de la IA, no una nota oficial.|Bu bir yapay zekâ tahminidir, resmî puan değildir.
This is an AI estimate, not an official score. Pronunciation cannot be judged from text, so it is not included.|هذا تقدير من الذكاء الاصطناعي وليس درجة رسمية. لا يمكن الحكم على النطق من النص، لذلك لا يدخل في التقدير.|C'est une estimation de l'IA, pas un score officiel. La prononciation ne peut pas être jugée à partir d'un texte, elle n'est donc pas incluse.|Es una estimación de la IA, no una nota oficial. La pronunciación no se puede juzgar por el texto, así que no se incluye.|Bu bir yapay zekâ tahminidir, resmî puan değildir. Telaffuz metinden değerlendirilemez, bu yüzden dahil değildir.
You skipped this section.|لقد تخطيت هذا القسم.|Tu as passé cette section.|Saltaste esta sección.|Bu bölümü atladın.
Scores are approximate, because the official tests use their own statistics. This is an original practice test, not an official one.|الدرجات تقريبية لأن الاختبارات الرسمية تستخدم إحصاءاتها الخاصة. هذا اختبار تدريبي أصلي وليس رسميًا.|Les scores sont approximatifs, car les tests officiels utilisent leurs propres statistiques. C'est un test d'entraînement original, pas un test officiel.|Las notas son aproximadas, porque los exámenes oficiales usan sus propias estadísticas. Es una prueba de práctica original, no oficial.|Puanlar yaklaşıktır, çünkü resmî sınavlar kendi istatistiklerini kullanır. Bu özgün bir alıştırma sınavıdır, resmî değildir.
There is not enough text to mark. If you spoke without dictation, set the score yourself.|لا يوجد نص كافٍ للتصحيح. إن تحدثت من دون إملاء فحدّد الدرجة بنفسك.|Il n'y a pas assez de texte à corriger. Si tu as parlé sans dictée, choisis toi-même le score.|No hay suficiente texto para corregir. Si hablaste sin dictado, pon tú la nota.|Değerlendirmek için yeterli metin yok. Dikte olmadan konuştuysan puanı kendin belirle.
{x} Your answers are saved, and you can also set the score yourself.|{x} إجاباتك محفوظة، ويمكنك أيضًا تحديد الدرجة بنفسك.|{x} Tes réponses sont enregistrées, et tu peux aussi choisir toi-même le score.|{x} Tus respuestas están guardadas, y también puedes poner tú la nota.|{x} Yanıtların kayıtlı; puanı kendin de belirleyebilirsin.
Your answer, {n} word|إجابتك، {n} كلمة|Ta réponse, {n} mot|Tu respuesta, {n} palabra|Yanıtın, {n} kelime
A real word|كلمة حقيقية|Un vrai mot|Una palabra real|Gerçek bir kelime
Not a real word|ليست كلمة حقيقية|Pas un vrai mot|No es una palabra real|Gerçek bir kelime değil
Reading, module 1|القراءة، الجزء 1|Lecture, module 1|Lectura, módulo 1|Okuma, modül 1
Reading, module 2|القراءة، الجزء 2|Lecture, module 2|Lectura, módulo 2|Okuma, modül 2
Listening, module 1|الاستماع، الجزء 1|Écoute, module 1|Escucha, módulo 1|Dinleme, modül 1
Listening, module 2|الاستماع، الجزء 2|Écoute, module 2|Escucha, módulo 2|Dinleme, modül 2
Writing, build a sentence|الكتابة، كوّن جملة|Écrit, construire une phrase|Escritura, construir una frase|Yazma, cümle kurma
Writing, write an email|الكتابة، اكتب رسالة إلكترونية|Écrit, rédiger un e-mail|Escritura, escribir un correo|Yazma, e-posta yazma
Writing, academic discussion|الكتابة، نقاش أكاديمي|Écrit, discussion académique|Escritura, debate académico|Yazma, akademik tartışma
Speaking, listen and repeat|المحادثة، استمع وكرّر|Oral, écouter et répéter|Oral, escuchar y repetir|Konuşma, dinle ve tekrarla
Speaking, take an interview|المحادثة، أجرِ مقابلة|Oral, passer un entretien|Oral, hacer una entrevista|Konuşma, mülakat
Read and select|اقرأ واختر|Lire et sélectionner|Leer y elegir|Oku ve seç
Fill in the blanks|املأ الفراغات|Compléter les blancs|Completar los huecos|Boşlukları doldur
Read and complete|اقرأ وأكمل|Lire et compléter|Leer y completar|Oku ve tamamla
Interactive reading|قراءة تفاعلية|Lecture interactive|Lectura interactiva|Etkileşimli okuma
Listen and type|استمع واكتب|Écouter et écrire|Escuchar y escribir|Dinle ve yaz
Interactive listening|استماع تفاعلي|Écoute interactive|Escucha interactiva|Etkileşimli dinleme
Write about the photo|اكتب عن الصورة|Écrire sur l'image|Escribir sobre la imagen|Görsel hakkında yaz
Interactive writing|كتابة تفاعلية|Écriture interactive|Escritura interactiva|Etkileşimli yazma
Speak about a photo and a text|تحدّث عن صورة ونص|Parler d'une image et d'un texte|Hablar de una imagen y un texto|Görsel ve metin hakkında konuş
Interactive speaking|محادثة تفاعلية|Oral interactif|Conversación interactiva|Etkileşimli konuşma
Writing sample|نموذج كتابي|Échantillon écrit|Muestra escrita|Yazı örneği
Speaking sample|نموذج شفهي|Échantillon oral|Muestra oral|Konuşma örneği
25 questions in 15 minutes. You can move back and forward.|25 سؤالًا في 15 دقيقة. يمكنك الرجوع والتقدم.|25 questions en 15 minutes. Tu peux revenir en arrière et avancer.|25 preguntas en 15 minutos. Puedes ir atrás y adelante.|15 dakikada 25 soru. İleri geri gidebilirsin.
Fill in the missing letters, read short everyday texts, then two academic passages.|أكمل الحروف الناقصة، واقرأ نصوصًا يومية قصيرة، ثم نصين أكاديميين.|Complète les lettres manquantes, lis de courts textes du quotidien, puis deux textes académiques.|Completa las letras que faltan, lee textos cotidianos cortos y luego dos textos académicos.|Eksik harfleri tamamla, kısa günlük metinleri, sonra iki akademik metni oku.
Do well here and module 2 will be harder, but the highest scores become possible.|إن أحسنت هنا فسيكون الجزء 2 أصعب، لكن أعلى الدرجات تصبح ممكنة.|Si tu réussis ici, le module 2 sera plus difficile, mais les meilleurs scores deviennent possibles.|Si te va bien aquí, el módulo 2 será más difícil, pero podrás llegar a las notas más altas.|Burada başarılı olursan modül 2 daha zor olur ama en yüksek puanlar mümkün hâle gelir.
This module was chosen from your result in module 1.|اختير هذا الجزء بناءً على نتيجتك في الجزء 1.|Ce module a été choisi selon ton résultat au module 1.|Este módulo se eligió según tu resultado en el módulo 1.|Bu modül, modül 1 sonucuna göre seçildi.
24 questions in 15 minutes.|24 سؤالًا في 15 دقيقة.|24 questions en 15 minutes.|24 preguntas en 15 minutos.|15 dakikada 24 soru.
23 questions in 14 minutes.|23 سؤالًا في 14 دقيقة.|23 questions en 14 minutes.|23 preguntas en 14 minutos.|14 dakikada 23 soru.
Each recording starts by itself and plays once. The questions appear when it ends.|يبدأ كل تسجيل وحده ويُشغَّل مرة واحدة. تظهر الأسئلة عند انتهائه.|Chaque enregistrement démarre tout seul et passe une fois. Les questions apparaissent à la fin.|Cada grabación empieza sola y suena una vez. Las preguntas aparecen al terminar.|Her kayıt kendiliğinden başlar ve bir kez çalar. Sorular bitince görünür.
Each recording starts by itself and plays once.|يبدأ كل تسجيل وحده ويُشغَّل مرة واحدة.|Chaque enregistrement démarre tout seul et passe une fois.|Cada grabación empieza sola y suena una vez.|Her kayıt kendiliğinden başlar ve bir kez çalar.
You cannot go back to an earlier question.|لا يمكنك الرجوع إلى سؤال سابق.|Tu ne peux pas revenir à une question précédente.|No puedes volver a una pregunta anterior.|Önceki soruya dönemezsin.
Ten sentences in 6 minutes.|عشر جمل في 6 دقائق.|Dix phrases en 6 minutes.|Diez frases en 6 minutos.|6 dakikada on cümle.
Tap the words in the right order to complete the reply. Sometimes one word is not needed.|اضغط الكلمات بالترتيب الصحيح لإكمال الرد. أحيانًا توجد كلمة زائدة.|Touche les mots dans le bon ordre pour compléter la réponse. Parfois, un mot est en trop.|Toca las palabras en el orden correcto para completar la respuesta. A veces sobra una palabra.|Yanıtı tamamlamak için kelimelere doğru sırayla dokun. Bazen bir kelime fazladır.
7 minutes. Answer all three points.|7 دقائق. أجب عن النقاط الثلاث كلها.|7 minutes. Réponds aux trois points.|7 minutos. Responde a los tres puntos.|7 dakika. Üç maddenin hepsini yanıtla.
Start and end the email politely, and match the tone to the reader.|ابدأ الرسالة وأنهها بأدب، واجعل الأسلوب مناسبًا للقارئ.|Commence et termine l'e-mail poliment, et adapte le ton au lecteur.|Empieza y termina el correo con cortesía, y adapta el tono al lector.|E-postaya kibarca başla ve bitir, üslubu okuyana göre ayarla.
10 minutes. Write at least 100 words.|10 دقائق. اكتب 100 كلمة على الأقل.|10 minutes. Écris au moins 100 mots.|10 minutos. Escribe al menos 100 palabras.|10 dakika. En az 100 kelime yaz.
Give your own opinion and add something new to the discussion.|اكتب رأيك وأضف شيئًا جديدًا إلى النقاش.|Donne ton avis et ajoute quelque chose de nouveau à la discussion.|Da tu opinión y añade algo nuevo al debate.|Kendi görüşünü yaz ve tartışmaya yeni bir şey ekle.
Seven sentences. Each plays once, and then you have a few seconds to repeat it.|سبع جمل. تُشغَّل كل جملة مرة واحدة، ثم لديك بضع ثوانٍ لتكرارها.|Sept phrases. Chacune passe une fois, puis tu as quelques secondes pour la répéter.|Siete frases. Cada una suena una vez y luego tienes unos segundos para repetirla.|Yedi cümle. Her biri bir kez çalar, sonra tekrarlamak için birkaç saniyen olur.
You are learning to welcome visitors to a sports centre.|أنت تتعلم استقبال زوار مركز رياضي.|Tu apprends à accueillir les visiteurs d'un centre sportif.|Estás aprendiendo a recibir a los visitantes de un polideportivo.|Bir spor merkezinde ziyaretçileri karşılamayı öğreniyorsun.
Four questions from an interviewer, 45 seconds each. There is no time to prepare.|أربعة أسئلة من محاور، 45 ثانية لكل منها. لا وقت للتحضير.|Quatre questions d'un interlocuteur, 45 secondes chacune. Pas de temps de préparation.|Cuatro preguntas de un entrevistador, 45 segundos cada una. No hay tiempo de preparación.|Görüşmeciden dört soru, her biri 45 saniye. Hazırlık süresi yok.
Give a reason and an example in every answer.|اذكر سببًا ومثالًا في كل إجابة.|Donne une raison et un exemple dans chaque réponse.|Da una razón y un ejemplo en cada respuesta.|Her yanıtta bir neden ve bir örnek ver.
18 words, 5 seconds each.|18 كلمة، 5 ثوانٍ لكل منها.|18 mots, 5 secondes chacun.|18 palabras, 5 segundos cada una.|18 kelime, her biri 5 saniye.
Decide whether each word is a real English word. The next word comes at once.|قرّر هل الكلمة إنجليزية حقيقية. تظهر الكلمة التالية فورًا.|Décide si chaque mot est un vrai mot anglais. Le mot suivant arrive aussitôt.|Decide si cada palabra existe en inglés. La siguiente aparece enseguida.|Her kelimenin gerçek bir İngilizce kelime olup olmadığına karar ver. Sonraki kelime hemen gelir.
9 sentences, 20 seconds each.|9 جمل، 20 ثانية لكل منها.|9 phrases, 20 secondes chacune.|9 frases, 20 segundos cada una.|9 cümle, her biri 20 saniye.
Complete the unfinished word in each sentence.|أكمل الكلمة الناقصة في كل جملة.|Complète le mot inachevé dans chaque phrase.|Completa la palabra sin terminar de cada frase.|Her cümledeki yarım kelimeyi tamamla.
3 texts, 3 minutes each.|3 نصوص، 3 دقائق لكل منها.|3 textes, 3 minutes chacun.|3 textos, 3 minutos cada uno.|3 metin, her biri 3 dakika.
Fill in the missing letters. The first and last sentences are complete, so read them first.|أكمل الحروف الناقصة. الجملتان الأولى والأخيرة كاملتان، فاقرأهما أولًا.|Complète les lettres manquantes. La première et la dernière phrase sont complètes : lis-les d'abord.|Completa las letras que faltan. La primera y la última frase están completas, así que léelas primero.|Eksik harfleri tamamla. İlk ve son cümle tamdır, önce onları oku.
2 texts with 6 questions each: 7 minutes for the first and 8 for the second.|نصان مع 6 أسئلة لكل منهما: 7 دقائق للأول و8 للثاني.|2 textes avec 6 questions chacun : 7 minutes pour le premier et 8 pour le second.|2 textos con 6 preguntas cada uno: 7 minutos para el primero y 8 para el segundo.|Her birinde 6 soru olan 2 metin: ilki için 7, ikincisi için 8 dakika.
Choose words, complete the passage, find a sentence, and choose the main idea and a title.|اختر كلمات، وأكمل النص، وجد جملة، ثم اختر الفكرة الرئيسة وعنوانًا.|Choisis des mots, complète le texte, trouve une phrase, puis choisis l'idée principale et un titre.|Elige palabras, completa el texto, encuentra una frase y elige la idea principal y un título.|Kelimeleri seç, metni tamamla, bir cümle bul, ana fikri ve başlığı seç.
You cannot go back.|لا يمكنك الرجوع.|Tu ne peux pas revenir en arrière.|No puedes volver atrás.|Geri dönemezsin.
7 sentences, 1 minute each.|7 جمل، دقيقة لكل منها.|7 phrases, 1 minute chacune.|7 frases, 1 minuto cada una.|7 cümle, her biri 1 dakika.
You can play each sentence three times. Type exactly what you hear.|يمكنك تشغيل كل جملة ثلاث مرات. اكتب ما تسمعه تمامًا.|Tu peux écouter chaque phrase trois fois. Écris exactement ce que tu entends.|Puedes escuchar cada frase tres veces. Escribe exactamente lo que oyes.|Her cümleyi üç kez dinleyebilirsin. Duyduğunu aynen yaz.
2 conversations. You have 6 and a half minutes for each, and then 75 seconds to write a summary.|محادثتان. لديك 6 دقائق ونصف لكل منهما، ثم 75 ثانية لكتابة ملخص.|2 conversations. Tu as 6 minutes et demie pour chacune, puis 75 secondes pour écrire un résumé.|2 conversaciones. Tienes 6 minutos y medio para cada una y luego 75 segundos para escribir un resumen.|2 konuşma. Her biri için 6 buçuk dakikan, sonra özet yazmak için 75 saniyen var.
Complete sentences about the situation, choose the best reply at each turn, and then summarise the conversation.|أكمل جملًا عن الموقف، واختر أفضل رد في كل مرة، ثم لخّص المحادثة.|Complète des phrases sur la situation, choisis la meilleure réponse à chaque tour, puis résume la conversation.|Completa frases sobre la situación, elige la mejor respuesta en cada turno y luego resume la conversación.|Durumla ilgili cümleleri tamamla, her sırada en iyi yanıtı seç, sonra konuşmayı özetle.
3 pictures, 1 minute each.|3 صور، دقيقة لكل منها.|3 images, 1 minute chacune.|3 imágenes, 1 minuto cada una.|3 görsel, her biri 1 dakika.
Write one or more sentences that describe the picture: who, where, what is happening, and one guess.|اكتب جملة أو أكثر تصف الصورة: مَن، وأين، وماذا يحدث، مع تخمين واحد.|Écris une ou plusieurs phrases qui décrivent l'image : qui, où, ce qui se passe, et une supposition.|Escribe una o más frases que describan la imagen: quién, dónde, qué pasa y una suposición.|Görseli anlatan bir veya daha fazla cümle yaz: kim, nerede, ne oluyor ve bir tahmin.
One topic in two steps: 5 minutes, and then 3 minutes for a follow-up question.|موضوع واحد في خطوتين: 5 دقائق، ثم 3 دقائق لسؤال متابعة.|Un sujet en deux étapes : 5 minutes, puis 3 minutes pour une question de suivi.|Un tema en dos pasos: 5 minutos y luego 3 minutos para una pregunta de seguimiento.|İki adımda tek konu: 5 dakika, sonra devam sorusu için 3 dakika.
Develop your ideas with reasons and examples.|وسّع أفكارك بأسباب وأمثلة.|Développe tes idées avec des raisons et des exemples.|Desarrolla tus ideas con razones y ejemplos.|Fikirlerini nedenler ve örneklerle geliştir.
2 tasks. You have 20 seconds to prepare and up to 90 seconds to speak.|مهمتان. لديك 20 ثانية للتحضير وحتى 90 ثانية للتحدث.|2 tâches. Tu as 20 secondes pour te préparer et jusqu'à 90 secondes pour parler.|2 tareas. Tienes 20 segundos para prepararte y hasta 90 para hablar.|2 görev. Hazırlanmak için 20 saniyen, konuşmak için en fazla 90 saniyen var.
Speak for at least 30 seconds.|تحدّث 30 ثانية على الأقل.|Parle au moins 30 secondes.|Habla al menos 30 segundos.|En az 30 saniye konuş.
A conversation with 6 questions, 35 seconds for each answer.|محادثة من 6 أسئلة، 35 ثانية لكل إجابة.|Une conversation de 6 questions, 35 secondes par réponse.|Una conversación con 6 preguntas, 35 segundos para cada respuesta.|6 soruluk bir konuşma, her yanıt için 35 saniye.
Each question plays once. There is no time to prepare.|يُشغَّل كل سؤال مرة واحدة. لا وقت للتحضير.|Chaque question passe une fois. Pas de temps de préparation.|Cada pregunta suena una vez. No hay tiempo de preparación.|Her soru bir kez çalar. Hazırlık süresi yok.
1 question. You have 30 seconds to prepare and 5 minutes to write.|سؤال واحد. لديك 30 ثانية للتحضير و5 دقائق للكتابة.|1 question. Tu as 30 secondes pour te préparer et 5 minutes pour écrire.|1 pregunta. Tienes 30 segundos para prepararte y 5 minutos para escribir.|1 soru. Hazırlanmak için 30 saniyen, yazmak için 5 dakikan var.
In the real test, universities can read this answer.|في الاختبار الحقيقي تستطيع الجامعات قراءة هذه الإجابة.|Dans le vrai test, les universités peuvent lire cette réponse.|En el examen real, las universidades pueden leer esta respuesta.|Gerçek sınavda üniversiteler bu yanıtı okuyabilir.
1 question. You have 30 seconds to prepare and up to 3 minutes to speak.|سؤال واحد. لديك 30 ثانية للتحضير وحتى 3 دقائق للتحدث.|1 question. Tu as 30 secondes pour te préparer et jusqu'à 3 minutes pour parler.|1 pregunta. Tienes 30 segundos para prepararte y hasta 3 minutos para hablar.|1 soru. Hazırlanmak için 30 saniyen, konuşmak için en fazla 3 dakikan var.
Speak for at least 1 minute. In the real test, universities can watch this answer.|تحدّث دقيقة واحدة على الأقل. في الاختبار الحقيقي تستطيع الجامعات مشاهدة هذه الإجابة.|Parle au moins 1 minute. Dans le vrai test, les universités peuvent voir cette réponse.|Habla al menos 1 minuto. En el examen real, las universidades pueden ver esta respuesta.|En az 1 dakika konuş. Gerçek sınavda üniversiteler bu yanıtı izleyebilir.
Skipped|تم التخطي|Passée|Saltada|Atlandı
Review your answers|راجع إجاباتك|Revois tes réponses|Repasa tus respuestas|Yanıtlarını gözden geçir
Overall|الكلية|Global|Global|Genel
Date|التاريخ|Date|Fecha|Tarih
Your earlier results|نتائجك السابقة|Tes résultats précédents|Tus resultados anteriores|Önceki sonuçların
Today's plan|خطة اليوم|Plan du jour|Plan de hoy|Bugünün planı
{n} day left|بقي {n} يوم|encore {n} jour|queda {n} día|{n} gün kaldı
{n} days left|بقي {n} يومًا|encore {n} jours|quedan {n} días|{n} gün kaldı
About {n} minutes to go.|بقي نحو {n} دقيقة.|Encore {n} minutes environ.|Quedan unos {n} minutos.|Yaklaşık {n} dakika kaldı.
All done for today!|أنهيت خطة اليوم!|Tout est fait pour aujourd'hui !|¡Todo hecho por hoy!|Bugünlük hepsi tamam!
You earned 20 extra XP.|ربحت 20 نقطة XP إضافية.|Tu as gagné 20 XP de plus.|Ganaste 20 XP extra.|20 XP ek puan kazandın.
Choose your next exam date|اختر تاريخ اختبارك القادم|Choisis ta prochaine date d'examen|Elige tu próxima fecha de examen|Bir sonraki sınav tarihini seç
to plan every day until the exam.|لتخطيط كل يوم حتى الاختبار.|pour planifier chaque jour jusqu'à l'examen.|para planificar cada día hasta el examen.|ve sınava kadar her günü planla.
Your exam is today!|اختبارك اليوم!|Ton examen est aujourd'hui !|¡Tu examen es hoy!|Sınavın bugün!
Eat well, arrive early and trust your work.|كُل جيدًا، واحضر مبكرًا، وثق بعملك.|Mange bien, arrive en avance et fais-toi confiance.|Come bien, llega temprano y confía en tu trabajo.|İyi beslen, erken git ve emeğine güven.
Words you are about to forget|كلمات توشك أن تنساها|Des mots que tu vas bientôt oublier|Palabras que estás a punto de olvidar|Unutmak üzere olduğun kelimeler
Fix {n} mistake|صحّح الأخطاء ({n})|Corriger {n} erreur|Corregir {n} error|{n} hatayı düzelt
Fix {n} mistakes|صحّح الأخطاء ({n})|Corriger {n} erreurs|Corregir {n} errores|{n} hatayı düzelt
Fix your mistakes|صحّح أخطاءك|Corrige tes erreurs|Corrige tus errores|Hatalarını düzelt
From your mistakes notebook|من دفتر أخطائك|De ton carnet d'erreurs|De tu cuaderno de errores|Hata defterinden
Mock exam|اختبار تجريبي|Examen blanc|Examen de prueba|Deneme sınavı
One section today|قسم واحد اليوم|Une section aujourd'hui|Una sección hoy|Bugün bir bölüm
Your weakest skill|أضعف مهاراتك|Ta compétence la plus faible|Tu destreza más débil|En zayıf becerin
Now|الآن|Maintenant|Ahora|Şimdi
You are on time. Follow today's plan each day and you will finish the path before the exam.|أنت في الموعد. اتبع خطة كل يوم وستُنهي المسار قبل الاختبار.|Tu es dans les temps. Suis le plan chaque jour et tu finiras le parcours avant l'examen.|Vas a tiempo. Sigue el plan cada día y terminarás el camino antes del examen.|Zamanın yeterli. Her gün planı izlersen yolu sınavdan önce bitirirsin.
To finish the whole path in time you need about {n} minutes a day. Your goal is about {n}. Choose a bigger goal in Settings, or skip topics you know.|لإنهاء المسار كله في الوقت تحتاج إلى نحو {n} دقيقة يوميًا. هدفك نحو {n}. اختر هدفًا أكبر في الإعدادات، أو تجاوز المواضيع التي تعرفها.|Pour finir tout le parcours à temps, il te faut environ {n} minutes par jour. Ton objectif est d'environ {n}. Choisis un objectif plus grand dans les réglages, ou passe les thèmes que tu connais.|Para terminar todo el camino a tiempo necesitas unos {n} minutos al día. Tu meta es de unos {n}. Elige una meta mayor en Ajustes o salta los temas que ya sabes.|Tüm yolu zamanında bitirmek için günde yaklaşık {n} dakika gerekir. Hedefin yaklaşık {n}. Ayarlardan daha büyük bir hedef seç ya da bildiğin konuları atla.
The path: words, grammar and first exam tasks.|المسار: كلمات وقواعد وأول مهام الاختبار.|Le parcours : mots, grammaire et premières tâches d'examen.|El camino: palabras, gramática y primeras tareas de examen.|Yol: kelimeler, dil bilgisi ve ilk sınav görevleri.
More practice sets, with extra work on your weakest skill.|تدريبات أكثر، مع عمل إضافي على أضعف مهاراتك.|Plus d'exercices, surtout sur ta compétence la plus faible.|Más prácticas, sobre todo en tu destreza más débil.|Daha çok alıştırma, özellikle en zayıf becerinde.
A mock exam every week. Study every mistake.|اختبار تجريبي كل أسبوع. ادرس كل خطأ.|Un examen blanc par semaine. Étudie chaque erreur.|Un examen de prueba por semana. Estudia cada error.|Her hafta bir deneme sınavı. Her hatayı incele.
Only review: flashcards, your mistakes and good sleep.|مراجعة فقط: البطاقات وأخطاؤك ونوم جيد.|Révisions seulement : cartes, erreurs et bon sommeil.|Solo repaso: tarjetas, tus errores y dormir bien.|Yalnızca tekrar: kartlar, hataların ve iyi uyku.
Mistakes notebook|دفتر الأخطاء|Carnet d'erreurs|Cuaderno de errores|Hata defteri
Every wrong answer comes back until you get it right three times.|كل إجابة خاطئة تعود حتى تجيب عنها صحيحًا ثلاث مرات.|Chaque erreur revient jusqu'à trois bonnes réponses.|Cada error vuelve hasta que aciertes tres veces.|Her yanlış, üç kez doğru yapana kadar geri gelir.
Wrong answers from lessons, practice and mock exams are kept here, so that you can fix them.|تُحفظ هنا الإجابات الخاطئة من الدروس والتدريبات والاختبارات التجريبية لتصحّحها.|Les erreurs des leçons, des exercices et des examens blancs sont gardées ici pour que tu les corriges.|Aquí se guardan los errores de lecciones, prácticas y exámenes de prueba para que los corrijas.|Derslerdeki, alıştırmalardaki ve denemelerdeki yanlışlar düzeltmen için burada tutulur.
{n} mistake ready to fix|أخطاء جاهزة للتصحيح: {n}|{n} erreur à corriger|{n} error para corregir|Düzeltilecek hata: {n}
{n} mistakes ready to fix|أخطاء جاهزة للتصحيح: {n}|{n} erreurs à corriger|{n} errores para corregir|Düzeltilecek hata: {n}
Every wrong answer comes back until you know it|كل إجابة خاطئة تعود حتى تتقنها|Chaque erreur revient jusqu'à ce que tu saches|Cada error vuelve hasta que lo sepas|Her yanlış, öğrenene kadar geri gelir
Fix what you got wrong|صحّح ما أخطأت فيه|Corrige ce que tu as raté|Corrige lo que fallaste|Yanlış yaptıklarını düzelt
to fix|للتصحيح|à corriger|por corregir|düzeltilecek
ready today|جاهزة اليوم|prêtes aujourd'hui|listos hoy|bugün hazır
fixed for good|صُحّحت نهائيًا|corrigées pour de bon|corregidos del todo|tamamen düzeldi
Where you lose points|أين تخسر النقاط|Où tu perds des points|Dónde pierdes puntos|Puan kaybettiğin yerler
The longest bar is the best thing to study next.|أطول شريط هو أفضل ما تدرسه الآن.|La plus longue barre est la meilleure chose à étudier ensuite.|La barra más larga es lo mejor para estudiar ahora.|En uzun çubuk, sırada çalışman gereken konudur.
Study this|ادرس هذا|Étudier ce point|Estudiar esto|Bunu çalış
Reading questions|أسئلة القراءة|Questions de lecture|Preguntas de lectura|Okuma soruları
True, False, Not Given|صحيح، خطأ، غير مذكور|Vrai, faux, non précisé|Verdadero, falso, no se dice|Doğru, yanlış, verilmemiş
Missing letters|الحروف الناقصة|Lettres manquantes|Letras que faltan|Eksik harfler
Word choice|اختيار الكلمة|Choix du mot|Elección de palabras|Kelime seçimi
Real and invented words|كلمات حقيقية ومخترعة|Mots réels et inventés|Palabras reales e inventadas|Gerçek ve uydurma kelimeler
Sentence building|بناء الجملة|Construction de phrases|Construcción de frases|Cümle kurma
Dictation|الإملاء|Dictée|Dictado|Dikte
IELTS mock exam|اختبار IELTS التجريبي|Examen blanc IELTS|Examen de prueba IELTS|IELTS deneme sınavı
TOEFL mock exam|اختبار TOEFL التجريبي|Examen blanc TOEFL|Examen de prueba TOEFL|TOEFL deneme sınavı
Duolingo mock exam|اختبار Duolingo التجريبي|Examen blanc Duolingo|Examen de prueba Duolingo|Duolingo deneme sınavı
Wrong once|خطأ مرة واحدة|Ratée une fois|Fallada una vez|Bir kez yanlış
Wrong {n} times|خطأ، عدد المرات: {n}|Ratée {n} fois|Fallada {n} veces|{n} kez yanlış
Ready today|جاهز اليوم|Prête aujourd'hui|Lista hoy|Bugün hazır
Back in {n} day|يعود بعد {n} يوم|Revient dans {n} jour|Vuelve en {n} día|{n} gün sonra gelir
Back in {n} days|يعود بعد {n} أيام|Revient dans {n} jours|Vuelve en {n} días|{n} gün sonra gelir
Show the text|أظهر النص|Voir le texte|Ver el texto|Metni göster
Write the complete word|اكتب الكلمة كاملة|Écris le mot complet|Escribe la palabra completa|Kelimenin tamamını yaz
Choose the best word|اختر أفضل كلمة|Choisis le meilleur mot|Elige la mejor palabra|En iyi kelimeyi seç
Is this a real English word?|هل هذه كلمة إنجليزية حقيقية؟|Est-ce un vrai mot anglais ?|¿Es una palabra inglesa real?|Bu gerçek bir İngilizce kelime mi?
Find the sentence|ابحث عن الجملة|Trouve la phrase|Encuentra la frase|Cümleyi bul
Write the words in the right order|اكتب الكلمات بالترتيب الصحيح|Écris les mots dans le bon ordre|Escribe las palabras en el orden correcto|Kelimeleri doğru sırayla yaz
Write the words in the right order. One is not needed.|اكتب الكلمات بالترتيب الصحيح. كلمة واحدة زائدة.|Écris les mots dans le bon ordre. Un mot est en trop.|Escribe las palabras en el orden correcto. Sobra una.|Kelimeleri doğru sırayla yaz. Biri fazladır.
{x}, {n} lessons|{x}، عدد الدروس: {n}|{x}, {n} leçons|{x}, {n} lecciones|{x}, {n} ders
Choose a test|اختر اختبارًا|Choisis un test|Elige un examen|Bir sınav seç
Test {n}|الاختبار {n}|Test {n}|Examen {n}|Sınav {n}
Start Test {n}|ابدأ الاختبار {n}|Commencer le test {n}|Empezar el examen {n}|Sınav {n} başlat
Not taken yet|لم تؤدِّه بعد|Pas encore fait|Aún sin hacer|Henüz yapılmadı
Taken|تم أداؤه|Fait|Hecho|Yapıldı
Last result: band {n}|آخر نتيجة: {n}|Dernier résultat : {n}|Último resultado: {n}|Son sonuç: {n}
10-minute mini mock|اختبار مصغّر من 10 دقائق|Mini-examen de 10 minutes|Minisimulacro de 10 minutos|10 dakikalık mini deneme
IELTS listening and reading|استماع وقراءة IELTS|Écoute et lecture IELTS|Escucha y lectura de IELTS|IELTS dinleme ve okuma
Mini mock {n}|اختبار مصغّر {n}|Mini-examen {n}|Minisimulacro {n}|Mini deneme {n}
Start mini mock {n}|ابدأ الاختبار المصغّر {n}|Commencer le mini-examen {n}|Empezar el minisimulacro {n}|Mini deneme {n} başlat
Choose a mini mock|اختر اختبارًا مصغّرًا|Choisis un mini-examen|Elige un minisimulacro|Bir mini deneme seç
One short recording and one short passage, with exam questions and a real clock.|تسجيل قصير ونصّ قصير، بأسئلة اختبار وتوقيت حقيقي.|Un court enregistrement et un court texte, avec des questions d'examen et un vrai chrono.|Una grabación corta y un texto corto, con preguntas de examen y reloj real.|Kısa bir kayıt ve kısa bir metin; sınav soruları ve gerçek süreyle.
Listening takes 4 minutes and Reading 6. Mistakes go to your notebook. For a band score, take a full mock exam.|الاستماع 4 دقائق والقراءة 6. تُضاف الأخطاء إلى دفترك. للحصول على درجة، أدِّ اختبارًا كاملًا.|L'écoute dure 4 minutes et la lecture 6. Les erreurs vont dans ton carnet. Pour obtenir un score, fais un examen blanc complet.|La escucha dura 4 minutos y la lectura 6. Los errores van a tu cuaderno. Para obtener una banda, haz un simulacro completo.|Dinleme 4, okuma 6 dakika sürer. Hatalar defterine eklenir. Puan almak için tam deneme sınavına gir.
One recording, 6 questions.|تسجيل واحد، 6 أسئلة.|Un enregistrement, 6 questions.|Una grabación, 6 preguntas.|Bir kayıt, 6 soru.
It plays once. Read the questions first, then press Play.|يُشغَّل مرة واحدة. اقرأ الأسئلة أولًا ثم اضغط تشغيل.|Il passe une seule fois. Lis d'abord les questions, puis appuie sur Lecture.|Se oye una sola vez. Lee antes las preguntas y luego pulsa Reproducir.|Bir kez çalar. Önce soruları oku, sonra Oynat'a bas.
One short passage, 6 questions.|نصّ قصير، 6 أسئلة.|Un court texte, 6 questions.|Un texto corto, 6 preguntas.|Kısa bir metin, 6 soru.
{n}/{n} correct|{n}/{n} صحيحة|{n}/{n} bonnes réponses|{n}/{n} correctas|{n}/{n} doğru
IELTS mini mock|اختبار IELTS المصغّر|Mini-examen IELTS|Minisimulacro IELTS|IELTS mini deneme
Last result: score {n}|آخر نتيجة: {n}|Dernier résultat : {n}|Último resultado: {n}|Son sonuç: {n}
10-minute mini mocks|اختبارات مصغّرة من 10 دقائق|Mini-examens de 10 minutes|Minisimulacros de 10 minutos|10 dakikalık mini denemeler
TOEFL reading, listening and sentences|قراءة واستماع وتركيب جمل TOEFL|Lecture, écoute et phrases TOEFL|Lectura, escucha y frases de TOEFL|TOEFL okuma, dinleme ve cümleler
Reading, listening and sentence building, with exam questions and a real clock.|قراءة واستماع وتركيب جمل، بأسئلة اختبار وتوقيت حقيقي.|Lecture, écoute et construction de phrases, avec des questions d'examen et un vrai chrono.|Lectura, escucha y construcción de frases, con preguntas de examen y reloj real.|Okuma, dinleme ve cümle kurma; sınav soruları ve gerçek süreyle.
Missing letters, a short notice and a short passage.|حروف ناقصة وإعلان قصير ونصّ قصير.|Des lettres manquantes, une courte annonce et un court texte.|Letras que faltan, un aviso breve y un texto corto.|Eksik harfler, kısa bir duyuru ve kısa bir metin.
You can move back and forward.|يمكنك التنقّل للأمام والخلف.|Tu peux avancer et revenir en arrière.|Puedes avanzar y retroceder.|İleri ve geri gidebilirsin.
Four short replies and one conversation.|أربعة ردود قصيرة ومحادثة واحدة.|Quatre courtes réponses et une conversation.|Cuatro respuestas breves y una conversación.|Dört kısa yanıt ve bir konuşma.
TOEFL mini mock|اختبار TOEFL المصغّر|Mini-examen TOEFL|Minisimulacro TOEFL|TOEFL mini deneme
Build a sentence|ركّب جملة|Construis une phrase|Construye una frase|Cümle kur
You are learning to guide visitors around a museum.|أنت تتعلم إرشاد الزوار في متحف.|Tu apprends à guider les visiteurs dans un musée.|Estás aprendiendo a guiar a los visitantes de un museo.|Bir müzede ziyaretçilere rehberlik etmeyi öğreniyorsun.
You are learning to help passengers at an airport.|أنت تتعلم مساعدة المسافرين في مطار.|Tu apprends à aider les passagers dans un aéroport.|Estás aprendiendo a ayudar a los pasajeros en un aeropuerto.|Bir havaalanında yolculara yardım etmeyi öğreniyorsun.
Duolingo reading and listening|قراءة واستماع Duolingo|Lecture et écoute Duolingo|Lectura y escucha de Duolingo|Duolingo okuma ve dinleme
Word choice, missing letters, dictation and a short conversation, each with its own clock.|اختيار كلمات وحروف ناقصة وإملاء ومحادثة قصيرة، ولكل منها توقيتها.|Choix de mots, lettres manquantes, dictée et courte conversation, chacun avec son chrono.|Elección de palabras, letras que faltan, dictado y una conversación breve, cada parte con su reloj.|Kelime seçimi, eksik harfler, dikte ve kısa bir konuşma; her birinin kendi süresi var.
Reading takes about 4 minutes and Listening about 6.|القراءة نحو 4 دقائق والاستماع نحو 6.|La lecture dure environ 4 minutes et l'écoute environ 6.|La lectura dura unos 4 minutos y la escucha unos 6.|Okuma yaklaşık 4, dinleme yaklaşık 6 dakika sürer.
Reading takes 5 minutes, Listening 3 and Writing 2.|القراءة 5 دقائق والاستماع 3 والكتابة 2.|La lecture dure 5 minutes, l'écoute 3 et l'écriture 2.|La lectura dura 5 minutos, la escucha 3 y la escritura 2.|Okuma 5, dinleme 3, yazma 2 dakika sürer.
Mistakes go to your notebook. For a full score, take a full mock exam.|تُضاف الأخطاء إلى دفترك. للحصول على درجة كاملة، أدِّ اختبارًا كاملًا.|Les erreurs vont dans ton carnet. Pour obtenir un score complet, fais un examen blanc complet.|Los errores van a tu cuaderno. Para una puntuación completa, haz un simulacro completo.|Hatalar defterine eklenir. Tam puan için tam deneme sınavına gir.
12 words, 5 seconds each.|12 كلمة، 5 ثوانٍ لكل منها.|12 mots, 5 secondes chacun.|12 palabras, 5 segundos cada una.|12 kelime, her biri 5 saniye.
4 sentences, 20 seconds each.|4 جمل، 20 ثانية لكل منها.|4 phrases, 20 secondes chacune.|4 frases, 20 segundos cada una.|4 cümle, her biri 20 saniye.
1 text, 2 minutes.|نصّ واحد، دقيقتان.|1 texte, 2 minutes.|1 texto, 2 minutos.|1 metin, 2 dakika.
3 sentences, 1 minute each.|3 جمل، دقيقة لكل منها.|3 phrases, 1 minute chacune.|3 frases, 1 minuto cada una.|3 cümle, her biri 1 dakika.
1 short conversation, 2 minutes and 40 seconds.|محادثة قصيرة واحدة، دقيقتان و40 ثانية.|1 courte conversation, 2 minutes et 40 secondes.|1 conversación breve, 2 minutos y 40 segundos.|1 kısa konuşma, 2 dakika 40 saniye.
Complete sentences about the situation, and then choose the best reply at each turn.|أكمل جملًا عن الموقف، ثم اختر أفضل رد في كل مرة.|Complète des phrases sur la situation, puis choisis la meilleure réponse à chaque tour.|Completa frases sobre la situación y elige la mejor respuesta en cada turno.|Durumla ilgili cümleleri tamamla, sonra her seferinde en iyi yanıtı seç.
Duolingo mini mock|اختبار Duolingo المصغّر|Mini-examen Duolingo|Minisimulacro Duolingo|Duolingo mini deneme
Shadowing|الترديد خلف المتحدث|Répétition en écho|Repetición en eco|Gölgeleme
Speak after the voice|تحدّث بعد الصوت|Parle après la voix|Habla después de la voz|Sesin ardından konuş
Speak after the voice and see which words were clear|تحدّث بعد الصوت واعرف أي الكلمات كانت واضحة|Parle après la voix et vois quels mots étaient clairs|Habla después de la voz y mira qué palabras se entendieron|Sesin ardından konuş, hangi kelimelerin anlaşıldığını gör
Listen to a sentence, then say it in the same rhythm. You will see which words were clear.|استمع إلى جملة ثم قلها بالإيقاع نفسه. سترى أي الكلمات كانت واضحة.|Écoute une phrase, puis dis-la au même rythme. Tu verras quels mots étaient clairs.|Escucha una frase y dila con el mismo ritmo. Verás qué palabras se entendieron.|Bir cümle dinle, sonra aynı ritimle söyle. Hangi kelimelerin anlaşıldığını göreceksin.
How it works|كيف يعمل|Comment ça marche|Cómo funciona|Nasıl çalışır
Listen first and do not speak.|استمع أولًا دون أن تتكلم.|Écoute d'abord sans parler.|Primero escucha sin hablar.|Önce konuşmadan dinle.
Play the sentence again and speak at the same time.|شغّل الجملة مرة أخرى وتحدّث معها في الوقت نفسه.|Réécoute la phrase et parle en même temps.|Vuelve a oír la frase y habla al mismo tiempo.|Cümleyi tekrar oynat ve aynı anda konuş.
Press “Say it” and speak alone. Green words were understood.|اضغط «قُلها» وتحدّث وحدك. الكلمات الخضراء فُهمت.|Appuie sur « Dis-la » et parle seul. Les mots verts ont été compris.|Pulsa «Dila» y habla tú solo. Las palabras verdes se entendieron.|“Söyle” düğmesine bas ve tek başına konuş. Yeşil kelimeler anlaşıldı.
Your browser turns your speech into text. It shows if you are easy to understand, but it does not judge your accent. Some browsers send your speech to their own service to do this.|يحوّل متصفحك كلامك إلى نص. يبيّن ذلك إن كان كلامك مفهومًا، لكنه لا يحكم على لهجتك. ترسل بعض المتصفحات كلامك إلى خدمتها الخاصة لهذا الغرض.|Ton navigateur transforme ta voix en texte. Cela montre si on te comprend facilement, mais ne juge pas ton accent. Certains navigateurs envoient ta voix à leur propre service pour cela.|Tu navegador convierte tu voz en texto. Muestra si se te entiende bien, pero no juzga tu acento. Algunos navegadores envían tu voz a su propio servicio para hacerlo.|Tarayıcın konuşmanı yazıya çevirir. Kolay anlaşılıp anlaşılmadığını gösterir ama aksanını değerlendirmez. Bazı tarayıcılar bunun için sesini kendi hizmetlerine gönderir.
All talks|كل المقاطع|Tous les textes|Todas las charlas|Tüm konuşmalar
Sentence {n} of {n}|الجملة {n} من {n}|Phrase {n} sur {n}|Frase {n} de {n}|Cümle {n}/{n}
The whole talk|المقطع كاملًا|Le texte entier|La charla completa|Konuşmanın tamamı
Now speak along with the voice, from beginning to end.|الآن تحدّث مع الصوت من البداية إلى النهاية.|Maintenant, parle en même temps que la voix, du début à la fin.|Ahora habla al mismo tiempo que la voz, de principio a fin.|Şimdi baştan sona sesle birlikte konuş.
Say it|قُلها|Dis-la|Dila|Söyle
Say it again|قُلها مرة أخرى|Redis-la|Dila otra vez|Tekrar söyle
Record my voice|سجّل صوتي|Enregistrer ma voix|Grabar mi voz|Sesimi kaydet
Stop recording|أوقف التسجيل|Arrêter l'enregistrement|Parar la grabación|Kaydı durdur
Hear my voice|استمع إلى صوتي|Écouter ma voix|Oír mi voz|Sesimi dinle
Speak now. It stops when you finish.|تحدّث الآن. سيتوقف عندما تنتهي.|Parle maintenant. Ça s'arrête quand tu as fini.|Habla ahora. Se detiene cuando terminas.|Şimdi konuş. Bitirince durur.
Recording. It stays on this device.|جارٍ التسجيل. يبقى على هذا الجهاز.|Enregistrement. Il reste sur cet appareil.|Grabando. Se queda en este dispositivo.|Kaydediliyor. Bu cihazda kalır.
Perfect!|ممتاز!|Parfait !|¡Perfecto!|Mükemmel!
Clear!|واضح!|Clair !|¡Se entiende!|Anlaşılır!
Not clear yet.|ليس واضحًا بعد.|Pas encore clair.|Todavía no se entiende.|Henüz net değil.
{n} of {n} words understood.|فُهمت {n} من {n} كلمة.|{n} mots compris sur {n}.|{n} de {n} palabras entendidas.|{n}/{n} kelime anlaşıldı.
Listen to these words, then try again.|استمع إلى هذه الكلمات ثم حاول من جديد.|Écoute ces mots, puis réessaie.|Escucha estas palabras y vuelve a intentarlo.|Bu kelimeleri dinle, sonra tekrar dene.
I did not hear anything. Try again.|لم أسمع شيئًا. حاول من جديد.|Je n'ai rien entendu. Réessaie.|No he oído nada. Inténtalo otra vez.|Hiçbir şey duymadım. Tekrar dene.
Compare your voice with the speaker.|قارن صوتك بصوت المتحدث.|Compare ta voix avec celle du modèle.|Compara tu voz con la del modelo.|Sesini konuşmacınınkiyle karşılaştır.
Checking words needs the internet. You can still record your voice.|فحص الكلمات يحتاج إلى الإنترنت. لا يزال بإمكانك تسجيل صوتك.|La vérification des mots demande Internet. Tu peux quand même enregistrer ta voix.|Para comprobar las palabras hace falta internet. Aun así puedes grabar tu voz.|Kelime kontrolü için internet gerekir. Yine de sesini kaydedebilirsin.
The word check did not start. You can still record your voice.|لم يبدأ فحص الكلمات. لا يزال بإمكانك تسجيل صوتك.|La vérification n'a pas démarré. Tu peux quand même enregistrer ta voix.|La comprobación no empezó. Aun así puedes grabar tu voz.|Kelime kontrolü başlamadı. Yine de sesini kaydedebilirsin.
The recording did not start. Try again.|لم يبدأ التسجيل. حاول من جديد.|L'enregistrement n'a pas démarré. Réessaie.|La grabación no empezó. Inténtalo otra vez.|Kayıt başlamadı. Tekrar dene.
This browser cannot check your words. Record your voice and compare it with the speaker.|لا يستطيع هذا المتصفح فحص كلماتك. سجّل صوتك وقارنه بصوت المتحدث.|Ce navigateur ne peut pas vérifier tes mots. Enregistre ta voix et compare-la avec le modèle.|Este navegador no puede comprobar tus palabras. Graba tu voz y compárala con el modelo.|Bu tarayıcı kelimelerini kontrol edemiyor. Sesini kaydet ve konuşmacıyla karşılaştır.
This browser cannot use your microphone here. Listen and repeat aloud.|لا يستطيع هذا المتصفح استخدام الميكروفون هنا. استمع وكرّر بصوت عالٍ.|Ce navigateur ne peut pas utiliser le micro ici. Écoute et répète à voix haute.|Este navegador no puede usar el micrófono aquí. Escucha y repite en voz alta.|Bu tarayıcı burada mikrofonu kullanamıyor. Dinle ve yüksek sesle tekrarla.
{n}/{n} sentences clear|{n}/{n} جمل واضحة|{n}/{n} phrases claires|{n}/{n} frases claras|{n}/{n} cümle anlaşılır
Talk finished|انتهى المقطع|Texte terminé|Charla terminada|Konuşma bitti
Excellent. Every sentence was easy to understand.|رائع. كانت كل الجمل سهلة الفهم.|Excellent. Chaque phrase était facile à comprendre.|Excelente. Todas las frases se entendieron bien.|Harika. Her cümle kolayca anlaşıldı.
Repeat this talk tomorrow. It gets easier each time.|كرّر هذا المقطع غدًا. يصبح أسهل في كل مرة.|Répète ce texte demain. C'est plus facile à chaque fois.|Repite esta charla mañana. Cada vez es más fácil.|Bu konuşmayı yarın tekrarla. Her seferinde kolaylaşır.
Repeat the talk|كرّر المقطع|Répéter le texte|Repetir la charla|Konuşmayı tekrarla
Finish|إنهاء|Terminer|Terminar|Bitir
Next|التالي|Suivant|Siguiente|Sonraki
Scholarships|المنح|Bourses|Becas|Burslar
My scholarships|منحي|Mes bourses|Mis becas|Burslarım
Deadlines, scores and documents|المواعيد والدرجات والوثائق|Dates limites, scores et documents|Fechas límite, puntuaciones y documentos|Son tarihler, puanlar ve belgeler
Every deadline, score and document in one place.|كل المواعيد والدرجات والوثائق في مكان واحد.|Toutes les dates limites, les scores et les documents au même endroit.|Todas las fechas, puntuaciones y documentos en un solo lugar.|Tüm son tarihler, puanlar ve belgeler tek yerde.
Add a scholarship, and I'll help you with its deadline, English score and documents.|أضف منحة وسأساعدك في موعدها ودرجة الإنجليزية والوثائق.|Ajoute une bourse et je t'aiderai pour la date limite, le score d'anglais et les documents.|Añade una beca y te ayudaré con la fecha límite, la puntuación de inglés y los documentos.|Bir burs ekle; son tarih, İngilizce puanı ve belgeler için sana yardım edeyim.
Add a scholarship|أضف منحة|Ajouter une bourse|Añadir una beca|Burs ekle
Edit scholarship|تعديل المنحة|Modifier la bourse|Editar la beca|Bursu düzenle
Well-known programmes|برامج معروفة|Programmes connus|Programas conocidos|Bilinen programlar
Dates and rules change every year, so always check the official page.|تتغير المواعيد والشروط كل عام، لذا راجع الصفحة الرسمية دائمًا.|Les dates et les règles changent chaque année : vérifie toujours la page officielle.|Las fechas y las normas cambian cada año; consulta siempre la página oficial.|Tarihler ve kurallar her yıl değişir, bu yüzden her zaman resmî sayfaya bak.
Official page|الصفحة الرسمية|Page officielle|Página oficial|Resmî sayfa
On your list|في قائمتك|Dans ta liste|En tu lista|Listende
Add to my list|أضف إلى قائمتي|Ajouter à ma liste|Añadir a mi lista|Listeme ekle
Add to my list: {x}|أضف إلى قائمتي: {x}|Ajouter à ma liste : {x}|Añadir a mi lista: {x}|Listeme ekle: {x}
Real scholarships do not ask you to pay to win. Be careful with anyone who asks for money or your passwords.|المنح الحقيقية لا تطلب المال مقابل الفوز. احذر ممن يطلب مالًا أو كلمات مرورك.|Une vraie bourse ne se paie pas. Méfie-toi de quiconque te demande de l'argent ou tes mots de passe.|Las becas de verdad no piden dinero para ganarlas. Ten cuidado con quien te pida dinero o contraseñas.|Gerçek burslar kazanmak için para istemez. Para veya şifre isteyenlere dikkat et.
Türkiye|تركيا|Turquie|Turquía|Türkiye
Hungary|المجر|Hongrie|Hungría|Macaristan
Europe|أوروبا|Europe|Europa|Avrupa
Germany|ألمانيا|Allemagne|Alemania|Almanya
United Kingdom|المملكة المتحدة|Royaume-Uni|Reino Unido|Birleşik Krallık
United States|الولايات المتحدة|États-Unis|Estados Unidos|Amerika Birleşik Devletleri
Japan|اليابان|Japon|Japón|Japonya
Bachelor's, master's and PhD. Includes a year of Turkish.|بكالوريوس وماجستير ودكتوراه. تشمل سنة لتعلم التركية.|Licence, master et doctorat. Comprend une année de turc.|Grado, máster y doctorado. Incluye un año de turco.|Lisans, yüksek lisans ve doktora. Bir yıl Türkçe eğitimi içerir.
Bachelor's, master's and PhD, for students from partner countries.|بكالوريوس وماجستير ودكتوراه لطلاب الدول الشريكة.|Licence, master et doctorat, pour les étudiants des pays partenaires.|Grado, máster y doctorado, para estudiantes de países socios.|Ortak ülkelerden öğrenciler için lisans, yüksek lisans ve doktora.
A master's degree in two or more countries.|ماجستير في بلدين أو أكثر.|Un master dans deux pays ou plus.|Un máster en dos o más países.|İki veya daha fazla ülkede yüksek lisans.
Postgraduate courses, after two years of work experience.|دراسات عليا بعد سنتين من الخبرة العملية.|Études de troisième cycle, après deux ans d'expérience professionnelle.|Estudios de posgrado, tras dos años de experiencia laboral.|İki yıllık iş deneyiminden sonra lisansüstü programlar.
A one-year master's, after about two years of work experience.|ماجستير لمدة سنة بعد نحو سنتين من الخبرة العملية.|Un master d'un an, après environ deux ans d'expérience professionnelle.|Un máster de un año, tras unos dos años de experiencia laboral.|Yaklaşık iki yıllık iş deneyiminden sonra bir yıllık yüksek lisans.
A master's, for people from eligible Commonwealth countries.|ماجستير لمواطني دول الكومنولث المؤهلة.|Un master, pour les personnes de pays éligibles du Commonwealth.|Un máster, para personas de países admitidos de la Commonwealth.|Uygun İngiliz Milletler Topluluğu ülkelerinden adaylar için yüksek lisans.
Graduate study and research.|دراسات عليا وأبحاث.|Études supérieures et recherche.|Estudios de posgrado e investigación.|Lisansüstü eğitim ve araştırma.
Undergraduate and research students, through the Japanese embassy.|طلاب البكالوريوس والبحث، عبر السفارة اليابانية.|Étudiants de licence et de recherche, par l'ambassade du Japon.|Estudiantes de grado e investigación, a través de la embajada de Japón.|Japon büyükelçiliği aracılığıyla lisans ve araştırma öğrencileri.
Usually 10 January to 20 February|عادةً من 10 يناير إلى 20 فبراير|En général du 10 janvier au 20 février|Normalmente del 10 de enero al 20 de febrero|Genellikle 10 Ocak - 20 Şubat
Usually closes in the middle of January|تُغلق عادةً في منتصف يناير|Ferme en général à la mi-janvier|Suele cerrar a mediados de enero|Genellikle ocak ortasında kapanır
Mostly October to January, different for each course|غالبًا من أكتوبر إلى يناير، وتختلف حسب البرنامج|Surtout d'octobre à janvier, selon le programme|Sobre todo de octubre a enero, según el programa|Çoğunlukla ekim-ocak arası, programa göre değişir
Different for each course|تختلف حسب البرنامج|Selon le programme|Según el programa|Programa göre değişir
Different for each country|تختلف حسب البلد|Selon le pays|Según el país|Ülkeye göre değişir
Once a year. See the official page|مرة في السنة. راجع الصفحة الرسمية|Une fois par an. Voir la page officielle|Una vez al año. Consulta la página oficial|Yılda bir kez. Resmî sayfaya bak
Often opens around April, different for each country|تُفتح غالبًا نحو أبريل، وتختلف حسب البلد|Ouvre souvent vers avril, selon le pays|Suele abrir hacia abril, según el país|Genellikle nisan civarında açılır, ülkeye göre değişir
Passport, valid for long enough|جواز سفر ساري المفعول لمدة كافية|Passeport valable assez longtemps|Pasaporte con validez suficiente|Yeterince uzun süre geçerli pasaport
Certificates and grades|الشهادات والدرجات|Diplômes et relevés de notes|Títulos y calificaciones|Diplomalar ve notlar
Official translations, if needed|ترجمات رسمية عند الحاجة|Traductions officielles, si besoin|Traducciones oficiales, si hacen falta|Gerekirse resmî çeviriler
English certificate|شهادة اللغة الإنجليزية|Certificat d'anglais|Certificado de inglés|İngilizce sertifikası
CV|السيرة الذاتية|CV|Currículum|Özgeçmiş
Motivation letter|رسالة الدافع|Lettre de motivation|Carta de motivación|Motivasyon mektubu
Recommendation letters|رسائل التوصية|Lettres de recommandation|Cartas de recomendación|Tavsiye mektupları
Application form, checked twice|استمارة التقديم، بعد مراجعتها مرتين|Formulaire de candidature, relu deux fois|Formulario de solicitud, revisado dos veces|İki kez kontrol edilmiş başvuru formu
Preparing|قيد التحضير|En préparation|Preparando|Hazırlanıyor
Sent|أُرسلت|Envoyée|Enviada|Gönderildi
Won|فزت بها|Obtenue|Conseguida|Kazanıldı
Not this time|ليس هذه المرة|Pas cette fois|Esta vez no|Bu sefer olmadı
Where are you now?|أين وصلت؟|Où en es-tu ?|¿En qué punto estás?|Hangi aşamadasın?
No date yet|لا يوجد موعد بعد|Pas encore de date|Sin fecha todavía|Henüz tarih yok
Deadline passed|انتهى الموعد|Date limite dépassée|Plazo vencido|Son tarih geçti
Closes today|تُغلق اليوم|Ferme aujourd'hui|Cierra hoy|Bugün kapanıyor
{n} of {n} documents ready|{n} من {n} وثائق جاهزة|{n} documents prêts sur {n}|{n} de {n} documentos listos|{n}/{n} belge hazır
Deadline|الموعد النهائي|Date limite|Fecha límite|Son tarih
Documents|الوثائق|Documents|Documentos|Belgeler
English score|درجة الإنجليزية|Score d'anglais|Puntuación de inglés|İngilizce puanı
Notes|ملاحظات|Notes|Notas|Notlar
Edit|تعديل|Modifier|Editar|Düzenle
Save|حفظ|Enregistrer|Guardar|Kaydet
Remove|إزالة|Retirer|Quitar|Kaldır
Add to my calendar|أضف إلى تقويمي|Ajouter à mon calendrier|Añadir a mi calendario|Takvimime ekle
Add the date, and it will appear on your home page.|أضف الموعد ليظهر في صفحتك الرئيسية.|Ajoute la date et elle apparaîtra sur ta page d'accueil.|Añade la fecha y aparecerá en tu página de inicio.|Tarihi ekle, ana sayfanda görünsün.
Add the date|أضف الموعد|Ajouter la date|Añadir la fecha|Tarihi ekle
Add the score that the scholarship asks for.|أضف الدرجة التي تطلبها المنحة.|Ajoute le score demandé par la bourse.|Añade la puntuación que pide la beca.|Bursun istediği puanı ekle.
Add the score|أضف الدرجة|Ajouter le score|Añadir la puntuación|Puanı ekle
This score is on the old 0–120 scale. Ask the scholarship office which score they accept on the new 1–6 scale.|هذه الدرجة على المقياس القديم 0–120. اسأل مكتب المنحة عن الدرجة المقبولة على المقياس الجديد 1–6.|Ce score utilise l'ancienne échelle 0–120. Demande au bureau des bourses quel score il accepte sur la nouvelle échelle 1–6.|Esta puntuación es de la antigua escala 0–120. Pregunta a la oficina de becas qué puntuación aceptan en la nueva escala 1–6.|Bu puan eski 0–120 ölçeğinde. Burs ofisine yeni 1–6 ölçeğinde hangi puanı kabul ettiklerini sor.
There is no mock of this exam here. Its own guide shows what to practise.|لا يوجد هنا اختبار تجريبي لهذا الامتحان. يوضح دليله ما ينبغي التدرب عليه.|Il n'y a pas d'examen blanc pour cet examen ici. Son guide montre quoi travailler.|Aquí no hay simulacro de este examen. Su guía muestra qué practicar.|Burada bu sınavın denemesi yok. Rehberi neyi çalışacağını gösterir.
Open the guide|افتح الدليل|Ouvrir le guide|Abrir la guía|Rehberi aç
Take a full mock exam to see how close you are.|أدِّ اختبارًا تجريبيًا كاملًا لترى مدى اقترابك.|Fais un examen blanc complet pour voir où tu en es.|Haz un simulacro completo para ver lo cerca que estás.|Ne kadar yakın olduğunu görmek için tam bir deneme sınavına gir.
Go to the mock exam|اذهب إلى الاختبار التجريبي|Aller à l'examen blanc|Ir al simulacro|Deneme sınavına git
You are ready.|أنت جاهز.|Tu es au niveau.|Ya llegas a la nota.|Hazırsın.
You need {n} more.|تحتاج إلى {n} إضافية.|Il te manque {n}.|Te faltan {n}.|{n} puan daha gerekiyor.
Your last mock score was {n}.|كانت درجتك في آخر اختبار تجريبي {n}.|Ton dernier score d'examen blanc était de {n}.|Tu última puntuación en un simulacro fue {n}.|Son deneme puanın {n} idi.
Your exam is after this deadline. Choose an earlier exam date.|امتحانك بعد هذا الموعد. اختر تاريخًا أبكر.|Ton examen est après cette date limite. Choisis une date plus tôt.|Tu examen es después de esta fecha límite. Elige una fecha anterior.|Sınavın bu son tarihten sonra. Daha erken bir tarih seç.
Your exam is less than two weeks before this deadline. Check that the result will arrive in time.|امتحانك قبل هذا الموعد بأقل من أسبوعين. تأكد من وصول النتيجة في الوقت المناسب.|Ton examen est moins de deux semaines avant cette date limite. Vérifie que le résultat arrivera à temps.|Tu examen es menos de dos semanas antes de esta fecha límite. Comprueba que el resultado llegará a tiempo.|Sınavın bu son tarihten iki haftadan az önce. Sonucun zamanında geleceğini kontrol et.
Take the exam at least two months before the deadline, so that you have time for a retake.|أدِّ الامتحان قبل الموعد بشهرين على الأقل، ليبقى لديك وقت لإعادته.|Passe l'examen au moins deux mois avant la date limite, pour avoir le temps de le repasser.|Haz el examen al menos dos meses antes de la fecha límite, para tener tiempo de repetirlo.|Tekrar girmeye vaktin olsun diye sınava son tarihten en az iki ay önce gir.
Your exam date leaves time for the result.|موعد امتحانك يترك وقتًا لوصول النتيجة.|La date de ton examen laisse le temps de recevoir le résultat.|La fecha de tu examen deja tiempo para el resultado.|Sınav tarihin sonucun gelmesi için yeterli zaman bırakıyor.
Only the ticks are saved, not your files. Your list stays on this device.|تُحفظ العلامات فقط وليس ملفاتك. تبقى قائمتك على هذا الجهاز.|Seules les coches sont enregistrées, pas tes fichiers. Ta liste reste sur cet appareil.|Solo se guardan las marcas, no tus archivos. Tu lista se queda en este dispositivo.|Yalnızca işaretler kaydedilir, dosyaların değil. Listen bu cihazda kalır.
Get ready|استعد|Prépare-toi|Prepárate|Hazırlan
Write a draft and compare it with a model|اكتب مسودة وقارنها بنموذج|Écris un brouillon et compare-le à un modèle|Escribe un borrador y compáralo con un modelo|Bir taslak yaz ve bir örnekle karşılaştır
Why this scholarship?|لماذا هذه المنحة؟|Pourquoi cette bourse ?|¿Por qué esta beca?|Neden bu burs?
Say it aloud, sentence by sentence|قُلها بصوت عالٍ جملةً جملة|Dis-le à voix haute, phrase par phrase|Dilo en voz alta, frase a frase|Cümle cümle yüksek sesle söyle
Scholarship interview|مقابلة المنحة|Entretien de bourse|Entrevista de beca|Burs mülakatı
Answer the most common question|أجب عن السؤال الأكثر شيوعًا|Réponds à la question la plus fréquente|Responde a la pregunta más común|En sık sorulan soruyu yanıtla
Remove this scholarship|إزالة هذه المنحة|Retirer cette bourse|Quitar esta beca|Bu bursu kaldır
Remove this scholarship?|إزالة هذه المنحة؟|Retirer cette bourse ?|¿Quitar esta beca?|Bu burs kaldırılsın mı?
Its deadline, documents and notes will be deleted.|سيُحذف موعدها ووثائقها وملاحظاتها.|Sa date limite, ses documents et ses notes seront supprimés.|Se borrarán su fecha límite, documentos y notas.|Son tarihi, belgeleri ve notları silinecek.
Name of the scholarship|اسم المنحة|Nom de la bourse|Nombre de la beca|Bursun adı
Country or university|البلد أو الجامعة|Pays ou université|País o universidad|Ülke veya üniversite
Score you need|الدرجة المطلوبة|Score requis|Puntuación que necesitas|Gereken puan
Write the name of the scholarship.|اكتب اسم المنحة.|Écris le nom de la bourse.|Escribe el nombre de la beca.|Bursun adını yaz.
Choose a complete date.|اختر تاريخًا كاملًا.|Choisis une date complète.|Elige una fecha completa.|Tam bir tarih seç.
The highest score in this exam is {n}.|أعلى درجة في هذا الامتحان هي {n}.|Le score maximal de cet examen est {n}.|La puntuación máxima de este examen es {n}.|Bu sınavdaki en yüksek puan {n}.
This link does not look right. Copy it from your browser.|يبدو هذا الرابط غير صحيح. انسخه من متصفحك.|Ce lien semble incorrect. Copie-le depuis ton navigateur.|Este enlace no parece correcto. Cópialo de tu navegador.|Bu bağlantı doğru görünmüyor. Tarayıcından kopyala.
Congratulations! You did it!|مبارك! لقد نجحت!|Félicitations ! Tu as réussi !|¡Enhorabuena! ¡Lo has logrado!|Tebrikler! Başardın!
Answer real exam-style questions, then check your answer and compare it with others.|أجب عن أسئلة بأسلوب الاختبار، ثم افحص إجابتك وقارنها بغيرها.|Réponds à des questions de type examen, puis vérifie ta réponse et compare-la à d'autres.|Responde a preguntas de tipo examen, comprueba tu respuesta y compárala con otras.|Gerçek sınav tarzı soruları yanıtla, sonra yanıtını kontrol et ve başkalarıyla karşılaştır.
Check my answer|افحص إجابتي|Vérifier ma réponse|Comprobar mi respuesta|Yanıtımı kontrol et
Mark with Claude|صحّح باستخدام Claude|Corriger avec Claude|Corregir con Claude|Claude ile değerlendir
Finish your answer, then press “Check my answer”. You will see common slips, compare three sample answers and get an estimated score.|أكمل إجابتك ثم اضغط «افحص إجابتي». سترى الأخطاء الشائعة وتقارن ثلاث إجابات وتحصل على درجة تقديرية.|Termine ta réponse, puis appuie sur « Vérifier ma réponse ». Tu verras les erreurs courantes, compareras trois réponses et obtiendras un score estimé.|Termina tu respuesta y pulsa «Comprobar mi respuesta». Verás errores comunes, compararás tres respuestas y tendrás una puntuación estimada.|Yanıtını bitir, sonra “Yanıtımı kontrol et”e bas. Yaygın hataları görecek, üç yanıtı karşılaştıracak ve tahmini puan alacaksın.
Finish your answer, then press “Check my answer”. Three questions give you an estimated score.|أكمل إجابتك ثم اضغط «افحص إجابتي». ثلاثة أسئلة تعطيك درجة تقديرية.|Termine ta réponse, puis appuie sur « Vérifier ma réponse ». Trois questions te donnent un score estimé.|Termina tu respuesta y pulsa «Comprobar mi respuesta». Tres preguntas te dan una puntuación estimada.|Yanıtını bitir, sonra “Yanıtımı kontrol et”e bas. Üç soru sana tahmini bir puan verir.
Three answers to this question|ثلاث إجابات لهذا السؤال|Trois réponses à cette question|Tres respuestas a esta pregunta|Bu soruya üç yanıt
Write yours first. Then find the one that is most like it.|اكتب إجابتك أولًا، ثم ابحث عن الأقرب إليها.|Écris d'abord la tienne. Trouve ensuite celle qui lui ressemble le plus.|Escribe primero la tuya. Luego busca la que más se parece.|Önce kendininkini yaz. Sonra ona en çok benzeyeni bul.
A B1 answer|إجابة بمستوى B1|Une réponse de niveau B1|Una respuesta de nivel B1|B1 düzeyinde yanıt
A B2 answer|إجابة بمستوى B2|Une réponse de niveau B2|Una respuesta de nivel B2|B2 düzeyinde yanıt
A C1 answer|إجابة بمستوى C1|Une réponse de niveau C1|Una respuesta de nivel C1|C1 düzeyinde yanıt
1. First look|1. نظرة أولى|1. Premier regard|1. Primer vistazo|1. İlk bakış
2. Compare|2. قارن|2. Compare|2. Compara|2. Karşılaştır
3. Your estimate|3. تقديرك|3. Ton estimation|3. Tu estimación|3. Tahminin
Your estimate|تقديرك|Ton estimation|Tu estimación|Tahminin
Read the three answers below. Which one is most like yours?|اقرأ الإجابات الثلاث أدناه. أيها أقرب إلى إجابتك؟|Lis les trois réponses ci-dessous. Laquelle ressemble le plus à la tienne ?|Lee las tres respuestas de abajo. ¿Cuál se parece más a la tuya?|Aşağıdaki üç yanıtı oku. Hangisi seninkine en çok benziyor?
Go to the three answers|اذهب إلى الإجابات الثلاث|Aller aux trois réponses|Ir a las tres respuestas|Üç yanıta git
Choose the sentence that is true for your answer.|اختر الجملة التي تنطبق على إجابتك.|Choisis la phrase qui correspond à ta réponse.|Elige la frase que describe tu respuesta.|Yanıtın için doğru olan cümleyi seç.
{n} words. That is long enough.|{n} كلمة. هذا طول كافٍ.|{n} mots. C'est assez long.|{n} palabras. Es suficiente.|{n} kelime. Bu yeterince uzun.
{n} words. Aim for at least {n}.|{n} كلمة. حاول الوصول إلى {n} على الأقل.|{n} mots. Vise au moins {n}.|{n} palabras. Intenta llegar al menos a {n}.|{n} kelime. En az {n} hedefle.
{n} paragraphs.|{n} فقرات.|{n} paragraphes.|{n} párrafos.|{n} paragraf.
Divide it into at least three paragraphs.|قسّمها إلى ثلاث فقرات على الأقل.|Divise-la en trois paragraphes au moins.|Divídela en tres párrafos como mínimo.|En az üç paragrafa böl.
One sentence or more is very long. Try to divide it.|هناك جملة طويلة جدًا أو أكثر. حاول تقسيمها.|Une phrase ou plus est très longue. Essaie de la couper.|Hay una o más frases muy largas. Intenta dividirlas.|Bir veya daha fazla cümle çok uzun. Bölmeyi dene.
Most sentences are short. Join some of them.|معظم الجمل قصيرة. اربط بعضها ببعض.|La plupart des phrases sont courtes. Relies-en certaines.|La mayoría de las frases son cortas. Une algunas.|Cümlelerin çoğu kısa. Bazılarını birleştir.
You repeat these words often:|تكرر هذه الكلمات كثيرًا:|Tu répètes souvent ces mots :|Repites mucho estas palabras:|Bu kelimeleri sık tekrarlıyorsun:
In a formal text, write the full form:|في النص الرسمي، اكتب الصيغة الكاملة:|Dans un texte formel, écris la forme complète :|En un texto formal, escribe la forma completa:|Resmî metinde uzun biçimi yaz:
No common slips found. Read it once more yourself, because this check finds only some mistakes.|لم نجد أخطاء شائعة. اقرأها مرة أخرى بنفسك، فهذا الفحص يكتشف بعض الأخطاء فقط.|Aucune erreur courante trouvée. Relis-toi encore une fois, car cette vérification ne trouve que certaines erreurs.|No hay errores comunes. Léela otra vez, porque esta comprobación solo encuentra algunos errores.|Yaygın hata bulunamadı. Bir kez daha oku, çünkü bu kontrol yalnızca bazı hataları bulur.
Answer all {n} questions to see your estimate.|أجب عن الأسئلة الـ{n} كلها لترى تقديرك.|Réponds aux {n} questions pour voir ton estimation.|Responde a las {n} preguntas para ver tu estimación.|Tahminini görmek için {n} sorunun hepsini yanıtla.
about IELTS {n}|نحو {n} في IELTS|environ {n} à l'IELTS|alrededor de {n} en el IELTS|yaklaşık IELTS {n}
about TOEFL {n}|نحو {n} في TOEFL|environ {n} au TOEFL|alrededor de {n} en el TOEFL|yaklaşık TOEFL {n}
about Duolingo {n}|نحو {n} في Duolingo|environ {n} au Duolingo|alrededor de {n} en Duolingo|yaklaşık Duolingo {n}
It is too short, so the first part counts one level lower.|إنها قصيرة جدًا، لذا يُحسب الجزء الأول أقل بمستوى واحد.|Elle est trop courte, donc la première partie compte un niveau de moins.|Es demasiado corta, así que la primera parte cuenta un nivel menos.|Çok kısa, bu yüzden ilk bölüm bir düzey düşük sayılır.
Use this score|استخدم هذه الدرجة|Utiliser ce score|Usar esta puntuación|Bu puanı kullan
Work on this next:|اعمل على هذا تاليًا:|À travailler ensuite :|Trabaja esto ahora:|Sırada bunun üzerinde çalış:
Writing method|طريقة الكتابة|Méthode d'écriture|Método de escritura|Yazma yöntemi
This is your own estimate, not an official score.|هذا تقديرك الشخصي وليس درجة رسمية.|C'est ta propre estimation, pas un score officiel.|Es tu propia estimación, no una puntuación oficial.|Bu senin kendi tahminin, resmî bir puan değil.
Not sure? Answer a few questions|غير متأكد؟ أجب عن بضعة أسئلة|Pas sûr ? Réponds à quelques questions|¿No lo sabes? Responde a unas preguntas|Emin değil misin? Birkaç soru yanıtla
Read your answers and the model answers first.|اقرأ إجاباتك والإجابات النموذجية أولًا.|Lis d'abord tes réponses et les réponses modèles.|Lee primero tus respuestas y las respuestas modelo.|Önce kendi yanıtlarını ve örnek yanıtları oku.
Read your answers first.|اقرأ إجاباتك أولًا.|Lis d'abord tes réponses.|Lee primero tus respuestas.|Önce kendi yanıtlarını oku.
See sample answers at three levels in the Coach|شاهد إجابات بثلاثة مستويات في المدرّب|Voir des réponses à trois niveaux dans le Coach|Ver respuestas de tres niveles en el Entrenador|Koç bölümünde üç düzeyde örnek yanıtları gör
Set the band yourself|حدّد الدرجة بنفسك|Fixe le score toi-même|Pon la banda tú|Puanı kendin gir
Set the score yourself|حدّد الدرجة بنفسك|Choisis toi-même le score|Pon tú la nota|Puanı kendin belirle
Answering the question|الإجابة عن السؤال|Réponse à la question|Respuesta a la pregunta|Soruyu yanıtlama
Fluency|الطلاقة|Aisance|Fluidez|Akıcılık
I answered only a part of it, or it is too short.|أجبت عن جزء منه فقط، أو الإجابة قصيرة جدًا.|Je n'ai répondu qu'à une partie, ou c'est trop court.|Solo respondí a una parte, o es demasiado corta.|Yalnızca bir kısmını yanıtladım ya da çok kısa.
I answered it, but some ideas are not explained.|أجبت عنه، لكن بعض الأفكار غير مشروحة.|J'ai répondu, mais certaines idées ne sont pas expliquées.|Respondí, pero algunas ideas no están explicadas.|Yanıtladım ama bazı fikirler açıklanmadı.
I answered every part, with reasons, details or examples.|أجبت عن كل الأجزاء مع أسباب أو تفاصيل أو أمثلة.|J'ai répondu à chaque partie, avec des raisons, des détails ou des exemples.|Respondí a todas las partes, con razones, detalles o ejemplos.|Her bölümü nedenler, ayrıntılar veya örneklerle yanıtladım.
Every part is fully developed, with exact details and nothing extra.|كل جزء مفصّل تمامًا بتفاصيل دقيقة ودون زيادة.|Chaque partie est bien développée, avec des détails précis et rien de superflu.|Cada parte está bien desarrollada, con detalles exactos y nada de más.|Her bölüm kesin ayrıntılarla tam işlenmiş, fazlalık yok.
The ideas follow each other without a clear plan.|تتوالى الأفكار دون خطة واضحة.|Les idées se suivent sans plan clair.|Las ideas van seguidas sin un plan claro.|Fikirler net bir plan olmadan sıralanıyor.
There is a plan, but my links are simple, such as 'and', 'but' and 'also'.|هناك خطة، لكن روابطي بسيطة مثل and وbut وalso.|Il y a un plan, mais mes liens sont simples, comme « and », « but » et « also ».|Hay un plan, pero mis enlaces son simples, como «and», «but» y «also».|Bir plan var ama bağlaçlarım basit: “and”, “but” ve “also” gibi.
Each part has one main idea, and the links are clear.|لكل جزء فكرة رئيسية واحدة، والروابط واضحة.|Chaque partie a une idée principale et les liens sont clairs.|Cada parte tiene una idea principal y los enlaces son claros.|Her bölümün tek bir ana fikri var ve bağlantılar net.
It is easy to follow from start to end, and no link feels forced or repeated.|يسهل تتبعها من البداية إلى النهاية، ولا يوجد رابط متكلف أو مكرر.|C'est facile à suivre du début à la fin, sans lien forcé ni répété.|Es fácil de seguir de principio a fin, sin enlaces forzados ni repetidos.|Baştan sona kolay izleniyor, hiçbir bağlantı zorlama ya da tekrar değil.
I used simple words and repeated many of them.|استخدمت كلمات بسيطة وكررت كثيرًا منها.|J'ai utilisé des mots simples et j'en ai répété beaucoup.|Usé palabras simples y repetí muchas.|Basit kelimeler kullandım ve çoğunu tekrarladım.
I had enough words, but few of them are exact.|كانت لدي كلمات كافية، لكن القليل منها دقيق.|J'avais assez de mots, mais peu sont précis.|Tenía palabras suficientes, pero pocas son exactas.|Yeterli kelimem vardı ama azı tam yerindeydi.
I used words of the topic and natural phrases, with few mistakes.|استخدمت كلمات الموضوع وعبارات طبيعية بأخطاء قليلة.|J'ai utilisé des mots du sujet et des expressions naturelles, avec peu d'erreurs.|Usé palabras del tema y expresiones naturales, con pocos errores.|Konuya özgü kelimeler ve doğal ifadeler kullandım, az hata var.
My words are exact and natural, with almost no mistakes.|كلماتي دقيقة وطبيعية، بلا أخطاء تقريبًا.|Mes mots sont précis et naturels, presque sans erreur.|Mis palabras son exactas y naturales, casi sin errores.|Kelimelerim kesin ve doğal, neredeyse hiç hata yok.
My sentences are short, and many have mistakes.|جملي قصيرة، وكثير منها فيه أخطاء.|Mes phrases sont courtes et beaucoup ont des erreurs.|Mis frases son cortas y muchas tienen errores.|Cümlelerim kısa ve çoğunda hata var.
I tried longer sentences, and about half have mistakes.|جربت جملًا أطول، ونحو نصفها فيه أخطاء.|J'ai essayé des phrases plus longues, et environ la moitié ont des erreurs.|Probé frases más largas, y cerca de la mitad tienen errores.|Daha uzun cümleler denedim, yaklaşık yarısında hata var.
I used different kinds of sentences, and most have no mistakes.|استخدمت أنواعًا مختلفة من الجمل، ومعظمها بلا أخطاء.|J'ai utilisé différents types de phrases, et la plupart sont sans erreur.|Usé distintos tipos de frases, y la mayoría no tienen errores.|Farklı türde cümleler kullandım, çoğunda hata yok.
I used many kinds of sentences, and mistakes are rare.|استخدمت أنواعًا كثيرة من الجمل، والأخطاء نادرة.|J'ai utilisé beaucoup de types de phrases, et les erreurs sont rares.|Usé muchos tipos de frases, y los errores son raros.|Birçok türde cümle kullandım, hatalar nadir.
I gave short answers with long pauses.|أعطيت إجابات قصيرة مع توقفات طويلة.|J'ai donné des réponses courtes avec de longues pauses.|Di respuestas cortas con pausas largas.|Uzun duraklamalarla kısa yanıtlar verdim.
I kept going, but with pauses and repeated words.|واصلت الكلام، لكن مع توقفات وكلمات مكررة.|J'ai continué à parler, mais avec des pauses et des mots répétés.|Seguí hablando, pero con pausas y palabras repetidas.|Konuşmayı sürdürdüm ama duraklamalar ve tekrarlarla.
I spoke for long enough, with clear reasons and examples.|تكلمت مدة كافية مع أسباب وأمثلة واضحة.|J'ai parlé assez longtemps, avec des raisons et des exemples clairs.|Hablé el tiempo suficiente, con razones y ejemplos claros.|Net nedenler ve örneklerle yeterince uzun konuştum.
I spoke easily, and my ideas were well connected.|تكلمت بسهولة، وكانت أفكاري مترابطة جيدًا.|J'ai parlé avec aisance, et mes idées étaient bien reliées.|Hablé con facilidad y mis ideas estaban bien conectadas.|Rahat konuştum ve fikirlerim birbirine iyi bağlıydı.
Write 'I' with a capital letter.|اكتب «I» بحرف كبير.|Écris « I » avec une majuscule.|Escribe «I» con mayúscula.|“I” büyük harfle yazılır.
This word has no plural in English.|لا جمع لهذه الكلمة في الإنجليزية.|Ce mot n'a pas de pluriel en anglais.|Esta palabra no tiene plural en inglés.|Bu kelimenin İngilizcede çoğulu yoktur.
'People' is already plural.|كلمة «people» جمع أصلًا.|« People » est déjà un pluriel.|«People» ya es plural.|“People” zaten çoğuldur.
Use 'more' or '-er', not both.|استخدم «more» أو «-er» وليس كليهما.|Utilise « more » ou « -er », pas les deux.|Usa «more» o «-er», no los dos.|“More” ya da “-er” kullan, ikisini birden değil.
After he, she or it, use 'doesn't'.|بعد he أو she أو it استخدم «doesn't».|Après he, she ou it, utilise « doesn't ».|Después de he, she o it, usa «doesn't».|He, she veya it'ten sonra “doesn't” kullan.
'Discuss' has no 'about' after it.|لا تأتي «about» بعد «discuss».|« Discuss » n'est pas suivi de « about ».|«Discuss» no lleva «about».|“Discuss”tan sonra “about” gelmez.
Say 'depend on'.|قل «depend on».|On dit « depend on ».|Se dice «depend on».|“Depend on” denir.
After this verb there is no 'to'.|لا تأتي «to» بعد هذا الفعل.|Pas de « to » après ce verbe.|Después de este verbo no va «to».|Bu fiilden sonra “to” gelmez.
Use 'many' with things that you can count.|استخدم «many» مع ما يمكن عدّه.|Utilise « many » avec ce que l'on peut compter.|Usa «many» con cosas que se pueden contar.|Sayılabilen şeylerle “many” kullan.
The phrase is 'on the other hand'.|العبارة الصحيحة هي «on the other hand».|L'expression est « on the other hand ».|La expresión es «on the other hand».|Doğru ifade “on the other hand”dir.
Say 'despite' or 'in spite of'.|قل «despite» أو «in spite of».|On dit « despite » ou « in spite of ».|Se dice «despite» o «in spite of».|“Despite” ya da “in spite of” denir.
Use 'according to' only for other people.|استخدم «according to» للآخرين فقط.|Utilise « according to » seulement pour les autres.|Usa «according to» solo para otras personas.|“According to”yu yalnızca başkaları için kullan.
'Agree' is a verb, so it does not need 'am' or 'are'.|«agree» فعل، فلا يحتاج إلى am أو are.|« Agree » est un verbe : pas besoin de « am » ni de « are ».|«Agree» es un verbo, así que no necesita «am» ni «are».|“Agree” bir fiildir, “am” veya “are” gerekmez.
Say 'married to'.|قل «married to».|On dit « married to ».|Se dice «married to».|“Married to” denir.
Say 'interested in'.|قل «interested in».|On dit « interested in ».|Se dice «interested in».|“Interested in” denir.
Say 'explain something to somebody'.|قل «explain something to somebody».|On dit « explain something to somebody ».|Se dice «explain something to somebody».|“Explain something to somebody” denir.
Say 'listen to'.|قل «listen to».|On dit « listen to ».|Se dice «listen to».|“Listen to” denir.
Say 'make a mistake'.|قل «make a mistake».|On dit « make a mistake ».|Se dice «make a mistake».|“Make a mistake” denir.
Use 'for' with a length of time.|استخدم «for» مع المدة الزمنية.|Utilise « for » avec une durée.|Usa «for» con una duración.|Bir süreyle “for” kullan.
Use 'an' before a vowel sound.|استخدم «an» قبل صوت متحرك.|Utilise « an » devant un son de voyelle.|Usa «an» antes de un sonido vocálico.|Ünlü sesten önce “an” kullan.
The same word is there twice.|الكلمة نفسها مكررة مرتين.|Le même mot apparaît deux fois.|La misma palabra aparece dos veces.|Aynı kelime iki kez yazılmış.
Check the spelling.|تحقق من التهجئة.|Vérifie l'orthographe.|Revisa la ortografía.|Yazımı kontrol et.
Start each sentence with a capital letter.|ابدأ كل جملة بحرف كبير.|Commence chaque phrase par une majuscule.|Empieza cada frase con mayúscula.|Her cümleye büyük harfle başla.
`;
const UI_SKIP = "[data-choice],[data-pair],.sent,.passage,.newword .w,.ipa,.wlist,.tw,.tpl,.raw,.q:not(.ask) legend,.q:not(.ask) .opt,.nsteps,.pair:not(.slip),.why,.say p,.chart,script,style,svg,body[data-exam] main";
const UI_BACK = new WeakMap();
let uiLang = "en", uiMap = new Map(), uiPatterns = [], uiWatch = null;
function uiLoad(lang) {
  const col = ["ar", "fr", "es", "tr"].indexOf(lang) + 1, map = new Map(), pats = [];
  for (const line of UI_TEXT.trim().split("\n")) {
    const c = line.split("|"); if (!/\{[nx]\}/.test(c[0])) { map.set(c[0], c[col]); continue; }
    pats.push([new RegExp("^" + c[0].replace(/[.*+?^$()[\]\\]/g, "\\$&").replace(/\{n\}/g, "(\\d+(?:\\.\\d+)?)").replace(/\{x\}/g, "(.+)") + "$"), c[col], c[0].match(/\{[nx]\}/g)]);
  }
  return [map, pats];
}
function uiText(s, map = uiMap, pats = uiPatterns) {
  if (map.has(s)) return map.get(s);
  for (const [re, out, kinds] of pats) {
    const m = re.exec(s); if (!m) continue; const n = [], x = []; kinds.forEach((k, i) => (k === "{n}" ? n : x).push(m[i + 1]));
    return out.replace(/\{n\}/g, () => n.shift()).replace(/\{x\}/g, () => { const t = x.shift(); return uiText(t, map, pats) ?? t; });
  }
}
function uiNode(n) {
  const raw = n.data, s = raw.replace(/\s+/g, " ").trim(); if (!/[A-Za-z]/.test(s) || !n.parentElement || n.parentElement.closest(UI_SKIP) || n.parentElement.closest("[lang]") !== document.documentElement) return;
  // a text can start with a full stop when a bold word comes before it
  const dot = s.startsWith(". ") ? ". " : "", t = uiText(dot ? s.slice(2) : s); if (t) n.data = raw.match(/^\s*/)[0] + dot + t + raw.match(/\s*$/)[0];
}
function uiAttrs(e) {
  if (e.closest("body[data-exam] main")) return;
  for (const a of ["placeholder", "aria-label"]) { const v = e.getAttribute(a), t = v && uiText(v); if (t && t !== v) e.setAttribute(a, t); }
}
function uiTree(root) {
  if (root.nodeType === 3) return uiNode(root); if (root.nodeType !== 1) return;
  uiAttrs(root); for (const e of root.querySelectorAll("[placeholder],[aria-label]")) uiAttrs(e);
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), all = []; while (w.nextNode()) all.push(w.currentNode); all.forEach(uiNode);
  // English paragraphs, lists and tables read from left to right inside the Arabic page
  if (uiLang === "ar") for (const e of root.querySelectorAll("p,ul,ol,table,fieldset,blockquote,.passage,.sent"))
    if (!e.dir && e.textContent.trim().split(/\s+/).length > 3 && !/[\u0600-\u06ff]/.test(e.textContent) && getComputedStyle(e).textAlign !== "center") e.dir = "ltr";
}
// the fixed parts of the page remember their English text, so that the language can change at any time
function setUI(lang) {
  if (lang === uiLang && uiWatch) return;
  uiWatch?.disconnect(); uiLang = lang; const root = document.documentElement; root.lang = lang; root.dir = lang === "ar" ? "rtl" : "ltr";
  for (const p of document.querySelectorAll("footer p")) { if (!UI_BACK.has(p)) UI_BACK.set(p, p.textContent); p.textContent = UI_BACK.get(p); }
  for (const [e, a] of [["#side", "Main"], ["#tabs", "Main"], [".brand.small", "Exam Hall, home"], ["#meBtn", "Profile"], ["#pop", "Word translation"]]) document.querySelector(e)?.setAttribute("aria-label", a);
  uiWatch = new MutationObserver(list => { for (const m of list) if (m.type === "childList") m.addedNodes.forEach(uiTree); else if (m.type === "attributes") uiAttrs(m.target); else uiNode(m.target); uiWatch.takeRecords(); }); // takeRecords: do not react to our own changes
  if (lang === "en") return; [uiMap, uiPatterns] = uiLoad(lang); uiTree(document.body);
  uiWatch.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["aria-label", "placeholder"] });
}
