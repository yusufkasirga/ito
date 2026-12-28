// The sentences that say which language our people speak, for the languages the team
// does not speak yet (see TEAM_LANGUAGES). They replace the matching sentences of ./<code>.ts.
import type { HomeText } from './en';

type EnglishReplies = {
  /** about.lede */
  about: string;
  /** call.cards[0].title */
  call: string;
  /** text of the last step, the trip itself */
  trip: string;
  /** abroad.assurances[0] */
  replies: { title: string; text: string };
};

const ENGLISH_REPLIES: Record<string, EnglishReplies> = {
  de: {
    about: 'Itinerary of Türkiye ist ein kleines Beratungsteam in Istanbul. Wir prüfen Kliniken, Hotels und Restaurants anhand veröffentlichter Fragen, planen den Aufenthalt um Ihre Termine und sind für Sie da, solange Sie hier sind.',
    call: 'Sie sprechen mit einem Berater, auf Englisch',
    trip: 'Ein Tagesplan, ein Ansprechpartner, den Sie auf Englisch erreichen und eine Nachfrage, wenn Sie wieder zu Hause sind.',
    replies: { title: 'Gespräch und Antworten auf Englisch', text: 'Schreiben Sie uns gern auf Deutsch. Unsere Antworten und das Gespräch sind auf Englisch, und was wir Ihnen schicken, hat ein Mensch geschrieben.' },
  },
  ru: {
    about: 'Itinerary of Türkiye: небольшая команда консультантов в Стамбуле. Мы проверяем клиники, отели и рестораны по опубликованным вопросам, планируем поездку под ваши даты и остаёмся рядом, пока вы здесь.',
    call: 'Вы говорите с консультантом, по-английски',
    trip: 'План по дням, контактное лицо, с которым можно говорить по-английски, и связь после возвращения домой.',
    replies: { title: 'Звонок и ответы на английском', text: 'Писать нам можно по-русски. Отвечаем и разговариваем мы по-английски, и всё, что мы присылаем, написано человеком.' },
  },
  ar: {
    about: 'Itinerary of Türkiye فريق استشاري صغير في إسطنبول. ندقق العيادات والفنادق والمطاعم وفق أسئلة منشورة، ونخطط الزيارة حول تواريخك، ونبقى إلى جانبك ما دمت هنا.',
    call: 'تتحدث إلى مستشار، بالإنجليزية',
    trip: 'خطة يومًا بيوم، وجهة اتصال تتحدث الإنجليزية، ومتابعة بعد عودتك إلى بلدك.',
    replies: { title: 'المكالمة والردود بالإنجليزية', text: 'يمكنك أن تكتب إلينا بالعربية. نرد ونتحدث بالإنجليزية، وما نرسله يكتبه إنسان.' },
  },
  fa: {
    about: 'Itinerary of Türkiye یک تیم کوچک مشاوره در استانبول است. کلینیک‌ها، هتل‌ها و رستوران‌ها را با پرسش‌های منتشرشده می‌سنجیم، سفر را دور تاریخ‌های شما می‌چینیم و تا وقتی اینجا هستید کنارتان می‌مانیم.',
    call: 'با مشاور صحبت می‌کنید، به انگلیسی',
    trip: 'برنامهٔ روزبه‌روز، رابطی که به انگلیسی حرف می‌زند و پیگیری پس از بازگشت به خانه.',
    replies: { title: 'گفت‌وگو و پاسخ‌ها به انگلیسی', text: 'می‌توانید به فارسی برایمان بنویسید. پاسخ‌ها و گفت‌وگو به انگلیسی است و آنچه می‌فرستیم نوشتهٔ یک انسان است.' },
  },
  pl: {
    about: 'Itinerary of Türkiye to mały zespół doradców w Stambule. Sprawdzamy kliniki, hotele i restauracje według opublikowanych pytań, planujemy pobyt wokół Twoich terminów i jesteśmy przy Tobie, kiedy tu jesteś.',
    call: 'Rozmawiasz z doradcą, po angielsku',
    trip: 'Plan dzień po dniu, osoba kontaktowa mówiąca po angielsku i kontakt po powrocie do domu.',
    replies: { title: 'Rozmowa i odpowiedzi po angielsku', text: 'Możesz pisać do nas po polsku. Odpowiadamy i rozmawiamy po angielsku, a to, co wysyłamy, pisze człowiek.' },
  },
  nl: {
    about: 'Itinerary of Türkiye is een klein adviesteam in Istanbul. We onderzoeken klinieken, hotels en restaurants aan de hand van gepubliceerde vragen, plannen het bezoek rond je data en blijven bij je zolang je hier bent.',
    call: 'Je spreekt met een adviseur, in het Engels',
    trip: 'Een dagplanning, een contactpersoon die Engels spreekt en een nagesprek als je weer thuis bent.',
    replies: { title: 'Gesprek en antwoorden in het Engels', text: 'Je mag ons in het Nederlands schrijven. We antwoorden en bellen in het Engels, en wat we je sturen is door een mens geschreven.' },
  },
  fr: {
    about: 'Itinerary of Türkiye est une petite équipe de conseil à Istanbul. Nous examinons cliniques, hôtels et tables à partir de questions publiées, organisons le séjour autour de vos dates et restons à vos côtés pendant que vous êtes ici.',
    call: 'Vous parlez à un conseiller, en anglais',
    trip: 'Un programme jour par jour, un interlocuteur qui parle anglais et un suivi après votre retour.',
    replies: { title: 'L’appel et nos réponses sont en anglais', text: 'Vous pouvez nous écrire en français. Nous répondons et nous vous appelons en anglais, et ce que nous vous envoyons est écrit par une personne.' },
  },
  es: {
    about: 'Itinerary of Türkiye es un pequeño equipo de asesores en Estambul. Revisamos clínicas, hoteles y mesas con comprobaciones publicadas, planificamos la visita alrededor de tus fechas y te acompañamos mientras estás aquí.',
    call: 'Hablas con un asesor, en inglés',
    trip: 'Un plan día a día, un contacto que habla inglés y un seguimiento cuando ya estás en casa.',
    replies: { title: 'La llamada y las respuestas, en inglés', text: 'Puedes escribirnos en español. Respondemos y hablamos en inglés, y lo que te enviamos lo escribe una persona.' },
  },
  'zh-cn': {
    about: 'Itinerary of Türkiye 是伊斯坦布尔的一个小型顾问团队。我们按公开的问题核查诊所、酒店和餐厅，围绕您的日期安排行程，您在这里期间一直陪着您。',
    call: '您和顾问直接交谈，使用英文',
    trip: '逐日计划，一位说英文的联系人，回国之后还有回访。',
    replies: { title: '通话和回复使用英文', text: '您可以用中文写信给我们。我们用英文回复和通话，发给您的内容都由真人撰写。' },
  },
  ko: {
    about: 'Itinerary of Türkiye는 이스탄불의 작은 자문팀입니다. 공개한 질문으로 병원과 호텔, 식당을 확인하고, 고객님의 날짜에 맞춰 방문을 계획하며, 머무시는 동안 곁에 있습니다.',
    call: '어드바이저와 영어로 통화합니다',
    trip: '하루 단위 일정, 영어로 말하는 담당자, 그리고 귀국 후 안부 확인.',
    replies: { title: '통화와 답변은 영어로', text: '한국어로 보내 주셔도 됩니다. 답변과 통화는 영어로 드리며, 보내 드리는 글은 사람이 씁니다.' },
  },
  it: {
    about: 'Itinerary of Türkiye è un piccolo team di consulenti a Istanbul. Esaminiamo cliniche, hotel e ristoranti con verifiche pubblicate, organizziamo la visita intorno alle tue date e ti seguiamo mentre sei qui.',
    call: 'Parli con un consulente, in inglese',
    trip: 'Un programma giorno per giorno, un referente che parla inglese e un contatto dopo il rientro.',
    replies: { title: 'Chiamata e risposte in inglese', text: 'Puoi scriverci in italiano. Rispondiamo e parliamo in inglese, e ciò che ti mandiamo è scritto da una persona.' },
  },
  ro: {
    about: 'Itinerary of Türkiye este o echipă mică de consultanți din Istanbul. Verificăm clinici, hoteluri și restaurante după întrebări publicate, planificăm vizita în jurul datelor tale și îți stăm alături cât ești aici.',
    call: 'Vorbești cu un consultant, în engleză',
    trip: 'Un plan zi cu zi, o persoană de contact care vorbește engleză și un mesaj de urmărire după ce ajungi acasă.',
    replies: { title: 'Apelul și răspunsurile sunt în engleză', text: 'Ne poți scrie în română. Răspundem și vorbim în engleză, iar ce trimitem este scris de un om.' },
  },
  uk: {
    about: 'Itinerary of Türkiye: невелика команда консультантів у Стамбулі. Ми перевіряємо клініки, готелі та ресторани за опублікованими запитаннями, плануємо поїздку під ваші дати й лишаємося поруч, поки ви тут.',
    call: 'Ви говорите з консультантом, англійською',
    trip: 'План по днях, контактна особа, яка говорить англійською, і зв’язок після повернення додому.',
    replies: { title: 'Дзвінок і відповіді англійською', text: 'Писати нам можна українською. Відповідаємо й розмовляємо ми англійською, і все, що ми надсилаємо, написала людина.' },
  },
  bg: {
    about: 'Itinerary of Türkiye е малък екип от съветници в Истанбул. Проучваме клиники, хотели и ресторанти по публикувани въпроси, планираме посещението около вашите дати и оставаме до вас, докато сте тук.',
    call: 'Говорите със съветник, на английски',
    trip: 'План ден по ден, лице за контакт, което говори английски, и връзка, след като се приберете.',
    replies: { title: 'Разговорът и отговорите са на английски', text: 'Можете да ни пишете на български. Отговаряме и разговаряме на английски, а това, което ви изпращаме, е написано от човек.' },
  },
  el: {
    about: 'Το Itinerary of Türkiye είναι μια μικρή ομάδα συμβούλων στην Κωνσταντινούπολη. Ελέγχουμε κλινικές, ξενοδοχεία και εστιατόρια με δημοσιευμένες ερωτήσεις, σχεδιάζουμε την επίσκεψη γύρω από τις ημερομηνίες σας και είμαστε δίπλα σας όσο βρίσκεστε εδώ.',
    call: 'Μιλάτε με σύμβουλο, στα αγγλικά',
    trip: 'Πρόγραμμα μέρα τη μέρα, ένας άνθρωπος επαφής που μιλά αγγλικά και επικοινωνία όταν γυρίσετε σπίτι.',
    replies: { title: 'Κλήση και απαντήσεις στα αγγλικά', text: 'Μπορείτε να μας γράψετε στα ελληνικά. Απαντάμε και μιλάμε στα αγγλικά, και ό,τι στέλνουμε το γράφει άνθρωπος.' },
  },
  sv: {
    about: 'Itinerary of Türkiye är ett litet rådgivarteam i Istanbul. Vi granskar kliniker, hotell och restauranger mot publicerade frågor, planerar besöket runt dina datum och finns med dig medan du är här.',
    call: 'Du pratar med en rådgivare, på engelska',
    trip: 'En plan dag för dag, en kontakt som talar engelska och en uppföljning när du är hemma.',
    replies: { title: 'Samtal och svar på engelska', text: 'Du kan skriva till oss på svenska. Vi svarar och pratar på engelska, och det vi skickar är skrivet av en människa.' },
  },
  cs: {
    about: 'Itinerary of Türkiye je malý poradenský tým v Istanbulu. Prověřujeme kliniky, hotely a restaurace podle zveřejněných otázek, plánujeme návštěvu kolem vašich termínů a po dobu pobytu jsme s vámi.',
    call: 'Mluvíte s poradcem, anglicky',
    trip: 'Plán den po dni, kontaktní osoba, která mluví anglicky, a ozvání po návratu domů.',
    replies: { title: 'Hovor i odpovědi v angličtině', text: 'Napsat nám můžete česky. Odpovídáme a mluvíme anglicky a to, co posíláme, píše člověk.' },
  },
  ka: {
    about: 'Itinerary of Türkiye მრჩეველთა პატარა გუნდია სტამბოლში. კლინიკებს, სასტუმროებსა და რესტორნებს გამოქვეყნებული კითხვებით ვამოწმებთ, ვიზიტს თქვენი თარიღების მიხედვით ვგეგმავთ და აქ ყოფნისას გვერდით გიდგავართ.',
    call: 'მრჩეველს ესაუბრებით ინგლისურად',
    trip: 'გეგმა დღეების მიხედვით, საკონტაქტო პირი, რომელიც ინგლისურად საუბრობს, და გამოხმაურება შინ დაბრუნების შემდეგ.',
    replies: { title: 'ზარი და პასუხები ინგლისურად', text: 'შეგიძლიათ ქართულად მოგვწეროთ. გპასუხობთ და გესაუბრებით ინგლისურად, და რასაც გიგზავნით, ადამიანი წერს.' },
  },
  az: {
    about: 'Itinerary of Türkiye İstanbulda kiçik bir məsləhət komandasıdır. Klinikaları, otelləri və restoranları dərc olunmuş suallarla yoxlayır, səfəri sizin tarixlərinizə görə planlaşdırır və burada olduğunuz müddətdə yanınızda oluruq.',
    call: 'Məsləhətçi ilə ingilis dilində danışırsınız',
    trip: 'Günbəgün plan, ingilis dilində danışan əlaqə şəxsi və evə qayıdandan sonra hal-əhval.',
    replies: { title: 'Zəng və cavablar ingilis dilində', text: 'Bizə Azərbaycan dilində yaza bilərsiniz. İngilis dilində cavab verir və danışırıq, göndərdiyimizi isə insan yazır.' },
  },
};

/** The page text with the language promises replaced by ones the team can keep. */
export function withEnglishReplies(code: string, text: HomeText): HomeText {
  const english = ENGLISH_REPLIES[code];
  if (!english) return text;
  const last = text.steps.items.length - 1;
  return {
    ...text,
    about: { ...text.about, lede: english.about },
    call: { ...text.call, cards: text.call.cards.map((card, i) => (i === 0 ? { ...card, title: english.call } : card)) },
    steps: { ...text.steps, items: text.steps.items.map((item, i) => (i === last ? { ...item, text: english.trip } : item)) },
    abroad: { ...text.abroad, assurances: text.abroad.assurances.map((item, i) => (i === 0 ? english.replies : item)) },
  };
}
