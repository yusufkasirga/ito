import type { BlogLocale } from './blogCatalog';

/**
 * Offers that continue the question of one guide, instead of a general "contact us".
 * A guide listed here gets the offer box and one suggested next read inside the
 * text, a WhatsApp bar on small screens, and (in English) a side form that asks
 * for the same thing. All WhatsApp links open with `whatsapp` already written.
 *
 * What an offer may promise: a free first reply from a person, within one working
 * day. No booking, transfer, payment or clinic arrangement until the licence
 * numbers are published, and no request for medical details in a health guide.
 */
export type ArticleOffer = {
  /** The box stands before this h2 (1 is the first h2 of the guide). */
  beforeSection: number;
  label: string;
  title: string;
  text: string;
  /** A limit the reader should know before writing. */
  note?: string;
  button: string;
  /** One short line for the bar on small screens. */
  bar: string;
  /** The message the visitor starts with; "…" marks what they fill in. */
  whatsapp: string;
  /** English guides show a form beside the text; these are its words. */
  form?: { title: string; sub?: string; note: string; submit: string };
  next: { beforeSection: number; slug: string; href?: string; title: string; reason: string };
};

export const offerUI: Record<BlogLocale, {
  /** The site answers in all of its languages; a translated guide names its own. */
  language: string; form: string; next: string; bar: string; close: string;
}> = {
  en: { language: 'Write in your own language. We reply in 20.', form: 'Or send a short form', next: 'Read next', bar: 'Write in your own language', close: 'Hide the WhatsApp bar' },
  de: { language: 'Schreiben Sie auf Deutsch. Wir antworten auf Deutsch.', form: 'Oder kurz per Formular', next: 'Als Nächstes lesen', bar: 'Auf Deutsch schreiben', close: 'WhatsApp-Leiste ausblenden' },
  es: { language: 'Escríbenos en español. Te respondemos en español.', form: 'O envía un formulario breve', next: 'Sigue leyendo', bar: 'Escríbenos en español', close: 'Ocultar la barra de WhatsApp' },
  ko: { language: '한국어로 보내 주세요. 한국어로 답해 드립니다.', form: '간단한 양식으로 보내기', next: '이어서 읽기', bar: '한국어로 문의하세요', close: 'WhatsApp 막대 숨기기' },
  'zh-CN': { language: '请用中文留言，我们用中文回复。', form: '或填写简短表单', next: '接着读', bar: '可以用中文咨询', close: '隐藏 WhatsApp 栏' },
  ru: { language: 'Пишите по-русски. Мы ответим по-русски.', form: 'Или отправьте короткую форму', next: 'Читайте дальше', bar: 'Пишите по-русски', close: 'Скрыть панель WhatsApp' },
};

type Entry = {
  /** Last day (Istanbul) the offer makes sense. Later builds leave it out. */
  until?: string;
  text: Partial<Record<BlogLocale, ArticleOffer>>;
};

const FREE_EVENTS = 'istanbul-free-new-years-eve-2026-confirmed-events';
const FIRST_JANUARY = 'istanbul-1-january-2027-open-closed';

export const offers: Record<string, Entry> = {
  'istanbul-new-years-eve-2027-transport': {
    until: '2026-12-31',
    text: {
      en: {
        beforeSection: 4,
        label: 'Your night, your route',
        title: 'Which line gets you back to your hotel?',
        text: 'Tell us where you are staying and where you want to be at midnight. A person in Istanbul checks it against the latest city notice and writes back with your way home and a second option. Free.',
        note: 'We reply within one working day, so write before the 31st if you can.',
        button: 'Ask about my route',
        bar: 'Ask about your way home',
        whatsapp: 'Hello, I read your New Year\'s Eve transport guide.\nMy hotel is in: …\nAt midnight I would like to be in: …\nWe are … people.',
        form: { title: 'Ask about your way home', sub: 'Free reply from a person in Istanbul, within one working day.', note: 'Your hotel area, and where you want to be at midnight', submit: 'Ask about my route' },
        next: { beforeSection: 5, slug: FREE_EVENTS, title: 'Free New Year\'s Eve in Istanbul: what is confirmed', reason: 'Not sure where to be at midnight yet?' },
      },
      de: {
        beforeSection: 4,
        label: 'Ihr Abend, Ihr Heimweg',
        title: 'Mit welcher Linie kommen Sie zurück ins Hotel?',
        text: 'Schreiben Sie uns, wo Sie wohnen und wo Sie um Mitternacht sein möchten. Jemand aus unserem Team in Istanbul gleicht das mit der aktuellen Mitteilung der Stadt ab und nennt Ihnen Ihren Heimweg und eine Alternative. Kostenlos.',
        note: 'Wir antworten innerhalb eines Werktags. Schreiben Sie uns möglichst vor dem 31.',
        button: 'Heimweg erfragen',
        bar: 'Ihr Heimweg an Silvester',
        whatsapp: 'Hallo, ich habe Ihren Ratgeber zum Nahverkehr an Silvester gelesen.\nMein Hotel liegt in: …\nUm Mitternacht möchte ich hier sein: …\nWir sind … Personen.',
        next: { beforeSection: 5, slug: FREE_EVENTS, title: 'Silvester in Istanbul kostenlos: Was feststeht', reason: 'Sie wissen noch nicht, wo Sie um Mitternacht sein möchten?' },
      },
      es: {
        beforeSection: 4,
        label: 'Tu noche, tu camino de vuelta',
        title: '¿Qué línea te lleva de vuelta al hotel?',
        text: 'Dinos dónde te alojas y dónde quieres estar a medianoche. Una persona en Estambul lo comprueba con el último aviso de la ciudad y te escribe con tu camino de vuelta y una segunda opción. Gratis.',
        note: 'Respondemos en un día laborable. Si puedes, escríbenos antes del 31.',
        button: 'Preguntar por mi ruta',
        bar: 'Pregunta cómo volver al hotel',
        whatsapp: 'Hola, he leído la guía de ITO sobre el transporte en Nochevieja.\nMi hotel está en: …\nA medianoche me gustaría estar en: …\nSomos … personas.',
        next: { beforeSection: 5, slug: FREE_EVENTS, title: 'Nochevieja gratis en Estambul: lo confirmado', reason: '¿Aún no sabes dónde estar a medianoche?' },
      },
      ko: {
        beforeSection: 4,
        label: '나에게 맞는 귀갓길',
        title: '숙소까지 어떤 노선으로 돌아갈 수 있을까요?',
        text: '숙소 위치와 자정에 있고 싶은 곳을 알려 주세요. 이스탄불에 있는 담당자가 시의 최신 공지를 확인한 뒤 돌아가는 길과 대안을 하나 더 적어 보내 드립니다. 무료입니다.',
        note: '영업일 기준 하루 안에 답해 드립니다. 가능하면 31일 전에 보내 주세요.',
        button: '귀갓길 문의하기',
        bar: '숙소로 돌아가는 길 문의',
        whatsapp: '안녕하세요, 새해 전야 교통 가이드를 읽었습니다.\n숙소 위치: …\n자정에 있고 싶은 곳: …\n인원: …명',
        next: { beforeSection: 5, slug: FREE_EVENTS, title: '이스탄불 무료 새해맞이: 확정된 행사', reason: '자정에 어디에 있을지 아직 정하지 못하셨나요?' },
      },
      'zh-CN': {
        beforeSection: 4,
        label: '您的跨年夜，您的回程',
        title: '哪条线路能送您回酒店？',
        text: '告诉我们您住在哪里、零点想在哪里。我们在伊斯坦布尔的工作人员会对照市政府的最新通知，写信告诉您回程路线和一个备选方案。免费。',
        note: '我们在一个工作日内回复，请尽量在 31 日之前留言。',
        button: '咨询我的回程路线',
        bar: '咨询回酒店的路线',
        whatsapp: '您好，我读了你们的跨年夜交通指南。\n我的酒店在：…\n零点想在：…\n我们一共 … 人。',
        next: { beforeSection: 5, slug: FREE_EVENTS, title: '伊斯坦布尔免费跨年：已确认的活动', reason: '还没决定零点去哪里？' },
      },
    },
  },
  'christmas-istanbul-2026-services-concerts-markets': {
    until: '2027-01-06',
    text: {
      en: {
        beforeSection: 5,
        label: 'Still in Istanbul?',
        title: 'What fits the days you have left?',
        text: 'Tell us your dates, your area and what you enjoy. A person in Istanbul writes back with what is worth your time and what will be closed around 1 January. The first reply is free.',
        note: 'We reply within one working day.',
        button: 'Ask about my dates',
        bar: 'Ask what fits your dates',
        whatsapp: 'Hello, I read your Christmas in Istanbul guide.\nI am in Istanbul from … to …\nMy hotel is in: …\nI enjoy: …',
        form: { title: 'Ask what fits your dates', sub: 'Free first reply from a person in Istanbul, within one working day.', note: 'Your dates in Istanbul, your area and what you enjoy', submit: 'Ask about my dates' },
        next: { beforeSection: 6, slug: FIRST_JANUARY, title: 'What is open in Istanbul on 1 January 2027', reason: 'Staying past New Year\'s Eve?' },
      },
      de: {
        beforeSection: 5,
        label: 'Noch in Istanbul?',
        title: 'Was passt in Ihre verbleibenden Tage?',
        text: 'Nennen Sie uns Ihre Reisedaten, Ihr Viertel und was Ihnen Freude macht. Jemand aus unserem Team in Istanbul schreibt Ihnen, was sich lohnt und was um den 1. Januar geschlossen ist. Die erste Antwort ist kostenlos.',
        note: 'Wir antworten innerhalb eines Werktags.',
        button: 'Zu meinen Tagen fragen',
        bar: 'Was passt in Ihre Tage?',
        whatsapp: 'Hallo, ich habe Ihren Ratgeber zu Weihnachten in Istanbul gelesen.\nIch bin in Istanbul vom … bis …\nMein Hotel liegt in: …\nMir gefällt: …',
        next: { beforeSection: 6, slug: FIRST_JANUARY, title: 'Istanbul am 1. Januar 2027: Was geöffnet ist und was nicht', reason: 'Bleiben Sie über Silvester hinaus?' },
      },
      es: {
        beforeSection: 5,
        label: '¿Sigues en Estambul?',
        title: '¿Qué encaja en los días que te quedan?',
        text: 'Dinos tus fechas, tu zona y qué te gusta. Una persona en Estambul te escribe con lo que merece la pena y lo que estará cerrado en torno al 1 de enero. La primera respuesta es gratis.',
        note: 'Respondemos en un día laborable.',
        button: 'Preguntar por mis fechas',
        bar: '¿Qué hacer en tus fechas?',
        whatsapp: 'Hola, he leído la guía de ITO de Navidad en Estambul.\nEstoy en Estambul del … al …\nMi hotel está en: …\nMe gusta: …',
        next: { beforeSection: 6, slug: FIRST_JANUARY, title: 'Estambul el 1 de enero de 2027: qué abre y qué cierra', reason: '¿Te quedas después de Nochevieja?' },
      },
      ko: {
        beforeSection: 5,
        label: '아직 이스탄불에 계신가요?',
        title: '남은 일정에 무엇이 잘 맞을까요?',
        text: '여행 날짜와 숙소 지역, 좋아하시는 것을 알려 주세요. 이스탄불에 있는 담당자가 가 볼 만한 곳과 1월 1일 전후로 문을 닫는 곳을 적어 보내 드립니다. 첫 답변은 무료입니다.',
        note: '영업일 기준 하루 안에 답해 드립니다.',
        button: '내 일정 문의하기',
        bar: '남은 일정, 무엇을 할까요?',
        whatsapp: '안녕하세요, 이스탄불 크리스마스 가이드를 읽었습니다.\n이스탄불 체류 기간: … ~ …\n숙소 위치: …\n좋아하는 것: …',
        next: { beforeSection: 6, slug: FIRST_JANUARY, title: '2027년 1월 1일 이스탄불: 문 여는 곳과 닫는 곳', reason: '새해 첫날에도 이스탄불에 계신가요?' },
      },
      'zh-CN': {
        beforeSection: 5,
        label: '还在伊斯坦布尔？',
        title: '剩下的几天，怎么安排？',
        text: '告诉我们您的日期、住宿区域和喜好。我们在伊斯坦布尔的工作人员会写信告诉您哪些值得去，以及 1 月 1 日前后哪些地方关门。首次回复免费。',
        note: '我们在一个工作日内回复。',
        button: '咨询我的日期',
        bar: '剩下几天怎么安排？',
        whatsapp: '您好，我读了你们的伊斯坦布尔圣诞指南。\n我在伊斯坦布尔的日期：… 至 …\n我的酒店在：…\n我喜欢：…',
        next: { beforeSection: 6, slug: FIRST_JANUARY, title: '2027年1月1日的伊斯坦布尔：哪些开放，哪些关闭', reason: '元旦当天还在伊斯坦布尔？' },
      },
    },
  },
  'verify-turkish-doctor-license': {
    text: {
      en: {
        beforeSection: 3,
        label: 'Already have an offer?',
        title: 'Send it to us. We read it for free.',
        text: 'Paste the price and what the clinic says is included. A person writes back within one working day with what is missing, what is unclear and what to ask the clinic in writing.',
        note: 'Please leave out medical reports, photos and ID numbers. This is a reading of an offer, not medical advice.',
        button: 'Send my offer',
        bar: 'Have a clinic\'s offer? We read it',
        whatsapp: 'Hello, I read your guide on checking a doctor\'s licence in Türkiye.\nI have an offer from a clinic.\nPrice: …\nWhat they say is included: …',
        form: { title: 'Send the offer you received', sub: 'Free. A written reading within one working day.', note: 'Paste the offer: the price and what it says is included', submit: 'Read my offer' },
        next: { beforeSection: 5, slug: 'compare-clinics-turkey-unbiased', href: '/services/compare-clinics-turkey-unbiased', title: 'How to compare clinics in Türkiye without sales pressure', reason: 'Choosing between two or three clinics?' },
      },
    },
  },
  'hair-transplant-uk-vs-turkey': {
    text: {
      en: {
        beforeSection: 3,
        label: 'Two prices, one decision',
        title: 'Not sure the two offers cover the same thing?',
        text: 'Send us the price you were given at home and the one from Türkiye, with what each says is included. A person writes back within one working day with what is missing from each and what to ask. Free.',
        note: 'Please leave out medical reports, photos and ID numbers. We compare offers. We do not give medical advice or choose a clinic for you.',
        button: 'Send my two offers',
        bar: 'Compare your two offers',
        whatsapp: 'Hello, I read your guide on hair transplant costs in the US, the UK and Turkey.\nPrice at home: …\nPrice in Türkiye: …\nWhat the Türkiye offer includes: …\nI would fly from: …',
        form: { title: 'Send the offers you are comparing', sub: 'Free. A written reply within one working day.', note: 'Both prices, what each includes and where you would fly from', submit: 'Compare my offers' },
        next: { beforeSection: 7, slug: 'how-many-days-istanbul-hair-transplant', href: '/blog/how-many-days-istanbul-hair-transplant', title: 'How many days do you need in Istanbul for a hair transplant?', reason: 'Working out flights and leave?' },
      },
    },
  },
  'dental-tourism-turkey-2026': {
    text: {
      en: {
        beforeSection: 3,
        label: 'Have a dental offer?',
        title: 'We read it for free and tell you what is missing.',
        text: 'Paste the price, the number of teeth and what the clinic says is included. A person writes back within one working day with the gaps, the unclear items and the questions to send to the clinic.',
        note: 'Please leave out X-rays, photos and ID numbers. This is a reading of an offer, not dental advice.',
        button: 'Send my dental offer',
        bar: 'Have a dental offer? We read it',
        whatsapp: 'Hello, I read your guide on dental tourism in Turkey.\nI have an offer from a clinic.\nTreatment and number of teeth: …\nPrice: …\nWhat they say is included: …',
        form: { title: 'Send the dental offer you received', sub: 'Free. A written reading within one working day.', note: 'Paste the offer: teeth, price and what it says is included', submit: 'Read my dental offer' },
        next: { beforeSection: 7, slug: 'verify-dentist-turkey', href: '/blog/verify-dentist-turkey', title: 'How to verify a dentist in Türkiye', reason: 'Have a dentist’s name already?' },
      },
    },
  },
  'istanbul-airport-fast-track-vip': {
    text: {
      en: {
        beforeSection: 3,
        label: 'Your flight, your people',
        title: 'Which level is worth paying for on your flight?',
        text: 'Tell us your flight, who is travelling and what worries you: the queue, the walk or privacy. A person in Istanbul writes back within one working day with the level that fits and the official place to buy it. Free.',
        note: 'We advise only. You book and pay with the provider yourself.',
        button: 'Ask about my flight',
        bar: 'Which VIP level fits your flight?',
        whatsapp: 'Hello, I read your Istanbul Airport VIP guide.\nMy flight and date: …\nArriving, departing or connecting: …\nWe are … people.\nWhat matters most to us: …',
        form: { title: 'Ask which level fits your flight', sub: 'Free reply from a person in Istanbul, within one working day.', note: 'Flight and date, who is travelling and what matters most', submit: 'Ask about my flight' },
        next: { beforeSection: 5, slug: 'istanbul-airport-transfer', href: '/blog/istanbul-airport-transfer', title: 'Istanbul Airport transfers: times and options', reason: 'Still need a way into the city?' },
      },
    },
  },
  'how-many-days-istanbul-hair-transplant': {
    text: {
      en: {
        beforeSection: 3,
        label: 'Have dates in mind?',
        title: 'Let us check your day plan before you book the flight.',
        text: 'Send the clinic’s schedule and the flights you are looking at. A person in Istanbul writes back within one working day with where the plan is tight and what to confirm with the clinic. Free.',
        note: 'Please leave out medical reports and photos. When you are fit to fly is your doctor’s decision.',
        button: 'Check my dates',
        bar: 'Let us check your dates',
        whatsapp: 'Hello, I read your guide on how many days to stay in Istanbul for a hair transplant.\nI would arrive on: …\nSurgery date: …\nI would fly home on: …\nI would fly from: …',
        form: { title: 'Have your day plan checked', sub: 'Free. A written reply within one working day.', note: 'Arrival, surgery date, first wash and flight home', submit: 'Check my dates' },
        next: { beforeSection: 5, slug: 'hair-transplant-uk-vs-turkey', href: '/blog/hair-transplant-uk-vs-turkey', title: 'Hair transplant cost: US and UK vs Turkey, with flights', reason: 'Still comparing the total cost?' },
      },
    },
  },
  'turkish-airlines-stopover-2026': {
    text: {
      en: {
        beforeSection: 3,
        label: 'Your hours in Istanbul',
        title: 'What can you really do between your two flights?',
        text: 'Send us your landing and departure times. A person in Istanbul writes back within one working day with how many hours you will have in the city, what fits into them, and whether the free hotel or a central one suits your times better. Free.',
        note: 'Turkish Airlines decides on the free hotel, and you apply to them yourself at least 72 hours before departure. We do not need your ticket or passport number.',
        button: 'Send my flight times',
        bar: 'Ask about your stopover',
        whatsapp: 'Hello, I read your Turkish Airlines stopover guide.\nI land in Istanbul on (date and time): …\nI fly out on (date and time): …\nWe are … people.\nWhat we would most like to do: …',
        form: { title: 'Planning this stopover?', sub: 'Free reply from a person in Istanbul, within one working day.', note: 'When you land, when you fly out and what you would like to do', submit: 'Ask about my stopover' },
        next: { beforeSection: 5, slug: '3-days-in-istanbul-itinerary', href: '/blog/3-days-in-istanbul-itinerary', title: '3 days in Istanbul: a plan for short visits', reason: 'Staying two or three nights?' },
      },
    },
  },
  'istanbul-events-january-june-2027': {
    until: '2027-06-30',
    text: {
      en: {
        beforeSection: 9,
        label: 'Your event, your days',
        title: 'Which part of the city suits your event?',
        text: 'Tell us which match, concert, fair or congress you are coming for and on which days. Our team in Istanbul writes back with the area to stay in, how to get to the venue, and an idea for the days around it. Free.',
        note: 'We answer within one working day. We do not sell event tickets.',
        button: 'Ask about my dates',
        bar: 'Ask where to stay for your event',
        whatsapp: 'Hello, I read your guide to events in Istanbul in 2027.\nI am coming for: …\nMy dates: …\nWe are … people.\nFree days before or after: …',
        form: { title: 'Coming for an event?', sub: 'Free reply from our team in Istanbul, within one working day.', note: 'Which event, your dates and how many free days you have', submit: 'Ask about my dates' },
        next: { beforeSection: 7, slug: 'istanbul-trade-fair-venues-business-trip', title: 'Istanbul’s trade fair venues: how to get there, where to stay', reason: 'Coming for a fair or a congress?' },
      },
      de: {
        beforeSection: 9,
        label: 'Ihr Termin, Ihre Reisetage',
        title: 'Welches Viertel passt zu Ihrer Veranstaltung?',
        text: 'Schreiben Sie uns, zu welchem Spiel, Konzert, Kongress oder welcher Messe Sie kommen und wann. Unser Team in Istanbul nennt Ihnen ein passendes Viertel, den Weg zum Veranstaltungsort und eine Idee für die Tage davor oder danach. Kostenlos.',
        note: 'Wir antworten innerhalb eines Werktags. Eintrittskarten verkaufen wir nicht.',
        button: 'Zu meinen Terminen fragen',
        bar: 'Wo wohnen zu Ihrer Veranstaltung?',
        whatsapp: 'Hallo, ich habe Ihren Überblick zu Veranstaltungen in Istanbul 2027 gelesen.\nIch komme zu: …\nMeine Reisedaten: …\nWir sind … Personen.\nFreie Tage davor oder danach: …',
        next: { beforeSection: 7, slug: 'istanbul-trade-fair-venues-business-trip', title: 'Messegelände in Istanbul: Anreise und passende Unterkunft', reason: 'Sie kommen zu einer Messe oder einem Kongress?' },
      },
      es: {
        beforeSection: 9,
        label: 'Tu evento, tus días',
        title: '¿Qué barrio te conviene para tu evento?',
        text: 'Dinos a qué partido, concierto, feria o congreso vienes y en qué fechas. Nuestro equipo en Estambul te responde con la zona donde alojarte, cómo llegar al recinto y una idea para los días de antes o después. Gratis.',
        note: 'Respondemos en un día laborable. No vendemos entradas.',
        button: 'Preguntar por mis fechas',
        bar: 'Pregunta dónde alojarte',
        whatsapp: 'Hola, he leído la guía de eventos en Estambul 2027.\nVengo a: …\nMis fechas: …\nSomos … personas.\nDías libres antes o después: …',
        next: { beforeSection: 7, slug: 'istanbul-trade-fair-venues-business-trip', title: 'Recintos feriales de Estambul: cómo llegar y dónde alojarse', reason: '¿Vienes a una feria o a un congreso?' },
      },
      ko: {
        beforeSection: 9,
        label: '행사 일정에 맞는 숙소',
        title: '가려는 행사에는 어느 동네가 편할까요?',
        text: '어떤 경기, 공연, 박람회, 회의에 언제 오시는지 알려 주세요. 이스탄불에 있는 저희 팀이 묵기 좋은 지역과 행사장 가는 길, 앞뒤로 남는 날을 보낼 방법을 적어 보내 드립니다. 무료입니다.',
        note: '영업일 기준 하루 안에 답해 드립니다. 입장권은 판매하지 않습니다.',
        button: '내 일정으로 문의하기',
        bar: '행사장 근처 숙소 지역 문의',
        whatsapp: '안녕하세요, 2027년 이스탄불 행사 가이드를 읽었습니다.\n참가할 행사: …\n여행 날짜: …\n인원: …명\n앞뒤로 비는 날: …',
        next: { beforeSection: 7, slug: 'istanbul-trade-fair-venues-business-trip', title: '이스탄불 박람회장 가는 법과 숙소 위치', reason: '박람회나 국제회의 때문에 오시나요?' },
      },
      'zh-CN': {
        beforeSection: 9,
        label: '按您的活动选住处',
        title: '您要参加的活动，住哪个区更方便？',
        text: '告诉我们您来看哪场比赛或演出、参加哪个展会或会议，以及具体日期。我们在伊斯坦布尔的团队会写信告诉您适合住在哪一区、怎么去场馆，以及前后空出的日子可以怎么安排。免费。',
        note: '我们在一个工作日内回复。我们不出售活动门票。',
        button: '按我的日期咨询',
        bar: '咨询活动期间住哪里',
        whatsapp: '您好，我读了你们的2027年伊斯坦布尔活动指南。\n我要参加：…\n我的日期：…\n我们一共 … 人。\n前后空出的天数：…',
        next: { beforeSection: 7, slug: 'istanbul-trade-fair-venues-business-trip', title: '伊斯坦布尔展会场馆：怎么去、住哪里', reason: '您是来参加展会或会议吗？' },
      },
    },
  },
};

export function articleOffer(slug: string, locale: BlogLocale, now = new Date()): ArticleOffer | undefined {
  const entry = offers[slug];
  if (!entry) return undefined;
  const today = now.toLocaleDateString('en-CA', { timeZone: 'Europe/Istanbul' });
  return entry.until && today > entry.until ? undefined : entry.text[locale];
}
