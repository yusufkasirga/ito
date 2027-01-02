import type { BlogLocale } from './blogCatalog';
import { cityPhotoSlugs, destinationPhotoPaths } from '@/lib/destinationPhotos';
import { getGuideTopic } from '@/lib/guide-topics';
import { destFocus } from '@/lib/imageFocus';

export type ArticlePhotoCredit = { label: string; href: string };

export type ArticleBlock =
  | { type: 'h2'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'p'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'table'; head: string[]; rows: string[][] }
  | { type: 'figure'; src: string; alt: string; credit?: ArticlePhotoCredit };

export type ArticleSource = { title: string; url: string; publisher?: string; accessedISO?: string };

export const articleUI: Record<BlogLocale, {
  home: string; guides: string; quickAnswer: string; inBrief: string; onThisPage: string;
  readingGuide: string; references: string; sourceIntro: string; accessed: string;
  illustration: string; related: string; readGuide: string; editorial: string;
  correction: string; correctionText: string; report: string; exploreTopic: string;
  healthScope: string; contact: string;
}> = {
  en: {
    home: 'Home', guides: 'Guides', quickAnswer: 'Quick answer', inBrief: 'In brief', onThisPage: 'On this page',
    readingGuide: 'Your reading guide', references: 'Sources & useful links', sourceIntro: 'Links cited in this guide. Check the relevant source for the details that matter for your visit.', accessed: 'Accessed',
    illustration: 'Photo illustration', related: 'A useful next read.', readGuide: 'Read guide', editorial: 'How this guide is produced',
    correction: 'Something changed?', correctionText: 'Tell us which detail needs attention and include the relevant source, if available.', report: 'Suggest a correction', exploreTopic: 'Explore this topic',
    healthScope: 'This guide supports travel planning. Your licensed medical team advises on suitability, treatment and recovery.', contact: 'Contact ITO',
  },
  de: {
    home: 'Startseite', guides: 'Ratgeber', quickAnswer: 'Kurzantwort', inBrief: 'Kurz erklärt', onThisPage: 'Auf dieser Seite',
    readingGuide: 'Ihr Leseüberblick', references: 'Quellen & hilfreiche Links', sourceIntro: 'In diesem Ratgeber zitierte Links. Prüfen Sie die für Ihren Aufenthalt wichtigen Angaben bei der jeweiligen Quelle.', accessed: 'Abgerufen',
    illustration: 'Illustrationsfoto', related: 'Passend zum Weiterlesen.', readGuide: 'Ratgeber lesen', editorial: 'So entsteht dieser Ratgeber',
    correction: 'Hat sich etwas geändert?', correctionText: 'Nennen Sie uns die betreffende Angabe und, falls vorhanden, die passende Quelle.', report: 'Korrektur vorschlagen', exploreTopic: 'Dieses Thema entdecken',
    healthScope: 'Dieser Ratgeber unterstützt die Reiseplanung. Ihr zugelassenes medizinisches Team berät Sie zu Eignung, Behandlung und Genesung.', contact: 'ITO kontaktieren',
  },
  'zh-CN': {
    home: '首页', guides: '旅行指南', quickAnswer: '简明解答', inBrief: '内容概要', onThisPage: '本页内容',
    readingGuide: '阅读导航', references: '资料来源与实用链接', sourceIntro: '以下是本指南引用的链接。请向相关来源核实与您的行程有关的信息。', accessed: '访问日期',
    illustration: '配图', related: '接下来值得一读。', readGuide: '阅读指南', editorial: '本指南的编写方式',
    correction: '信息有变化？', correctionText: '请告诉我们需要修正的具体内容，并尽可能附上相关资料来源。', report: '建议更正', exploreTopic: '探索此主题',
    healthScope: '本指南用于协助旅行规划。治疗适合性、治疗方案与康复建议应由您的持牌医疗团队提供。', contact: '联系 ITO',
  },
  ko: {
    home: '홈', guides: '여행 가이드', quickAnswer: '핵심 답변', inBrief: '내용 요약', onThisPage: '이 페이지의 내용',
    readingGuide: '읽기 안내', references: '출처와 유용한 링크', sourceIntro: '이 가이드에서 인용한 링크입니다. 방문에 중요한 세부 사항은 해당 출처에서 확인하세요.', accessed: '확인 날짜',
    illustration: '이해를 돕는 사진', related: '이어서 읽으면 좋은 가이드.', readGuide: '가이드 읽기', editorial: '가이드 작성 방식',
    correction: '정보가 달라졌나요?', correctionText: '수정이 필요한 내용을 알려 주세요. 관련 출처가 있다면 함께 보내 주세요.', report: '수정 제안하기', exploreTopic: '관련 주제 살펴보기',
    healthScope: '이 가이드는 여행 계획을 돕습니다. 치료 적합성, 치료와 회복에 관한 조언은 면허를 갖춘 담당 의료진에게 받으세요.', contact: 'ITO에 문의하기',
  },
  es: {
    home: 'Inicio', guides: 'Guías', quickAnswer: 'Respuesta breve', inBrief: 'En pocas palabras', onThisPage: 'En esta página',
    readingGuide: 'Tu guía de lectura', references: 'Fuentes y enlaces útiles', sourceIntro: 'Enlaces citados en esta guía. Comprueba en la fuente correspondiente los detalles importantes para tu visita.', accessed: 'Consultado',
    illustration: 'Fotografía ilustrativa', related: 'Una próxima lectura útil.', readGuide: 'Leer guía', editorial: 'Cómo se elabora esta guía',
    correction: '¿Ha cambiado algo?', correctionText: 'Indica qué dato necesita atención e incluye una fuente pertinente, si la tienes.', report: 'Sugerir una corrección', exploreTopic: 'Explorar este tema',
    healthScope: 'Esta guía ayuda a planificar el viaje. Tu equipo médico autorizado debe asesorarte sobre idoneidad, tratamiento y recuperación.', contact: 'Contactar con ITO',
  },
  ru: {
    home: 'Главная', guides: 'Путеводители', quickAnswer: 'Краткий ответ', inBrief: 'Коротко', onThisPage: 'На этой странице',
    readingGuide: 'Содержание путеводителя', references: 'Источники и полезные ссылки', sourceIntro: 'По этим ссылкам можно проверить сведения, важные для вашей поездки.', accessed: 'Проверено',
    illustration: 'Иллюстративное фото', related: 'Читайте также', readGuide: 'Читать путеводитель', editorial: 'Как подготовлен этот путеводитель',
    correction: 'Что-то изменилось?', correctionText: 'Сообщите, какие сведения нужно уточнить, и по возможности приложите ссылку на источник.', report: 'Предложить исправление', exploreTopic: 'Другие материалы по теме',
    healthScope: 'Этот путеводитель помогает спланировать поездку. Подходит ли вам лечение, как оно будет проходить и как восстанавливаться, подскажет лицензированная медицинская команда.', contact: 'Связаться с ITO',
  },
};

/** Uses existing editorial text only. An identical paragraph is moved, not repeated. */
export function articleOpening(blocks: ArticleBlock[], quickAnswer?: string, excerpt?: string) {
  const leadingParagraphs = blocks.slice(0, 5);
  const firstHeading = leadingParagraphs.findIndex((block) => block.type === 'h2' || block.type === 'h3');
  const introduction = firstHeading < 0 ? leadingParagraphs : leadingParagraphs.slice(0, firstHeading);
  const existingShortAnswer = introduction.find((block) => block.type === 'p' && /^(the )?short answer[\s:—–]|^in short[:,]/i.test(block.text.trim()));
  const suppliedAnswer = quickAnswer?.trim() || (existingShortAnswer?.type === 'p' ? existingShortAnswer.text.trim() : '');
  const answer = suppliedAnswer || excerpt?.trim() || blocks.find((block) => block.type === 'p')?.text.trim() || '';
  const same = (text: string) => text.trim().replace(/\s+/g, ' ');
  const duplicate = answer ? blocks.findIndex((block) => block.type === 'p' && same(block.text) === same(answer)) : -1;
  return { answer, provided: Boolean(suppliedAnswer), blocks: blocks.filter((_, index) => index !== duplicate) };
}

/** Heading IDs are deterministic, unique and retain non-Latin characters. */
export function articleOutline(blocks: ArticleBlock[]) {
  const used = new Map<string, number>();
  const ids = new Set<string>();
  return blocks.flatMap((block, index) => {
    if (block.type !== 'h2' && block.type !== 'h3') return [];
    const text = block.text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
    const stem = text.normalize('NFKD').replace(/\p{Diacritic}/gu, '').toLowerCase()
      .replace(/[^\p{Letter}\p{Number}]+/gu, '-').replace(/^-|-$/g, '') || 'section';
    let count = (used.get(stem) ?? 0) + 1;
    let id = `section-${stem}${count > 1 ? `-${count}` : ''}`;
    while (ids.has(id)) {
      count += 1;
      id = `section-${stem}-${count}`;
    }
    used.set(stem, count);
    ids.add(id);
    return [{ id, text, level: block.type === 'h2' ? 2 : 3, index }];
  });
}

/** Supplements declared sources with real external links already cited in the body. */
export function articleSources(declared: ArticleSource[], blocks: ArticleBlock[], faq: { q: string; a: string }[] = []) {
  const sources: ArticleSource[] = [];
  const seen = new Set<string>();
  const add = (source: ArticleSource) => {
    try {
      const url = new URL(source.url);
      if (!['https:', 'http:'].includes(url.protocol) || /(^|\.)itineraryofturkiye\.com$/i.test(url.hostname)) return;
      if (seen.has(url.href)) return;
      seen.add(url.href);
      sources.push({ ...source, url: url.href });
    } catch { /* Incomplete editorial links are not presented as references. */ }
  };
  declared.forEach(add);
  const text = blocks.flatMap((block) => 'items' in block ? block.items : block.type === 'table' ? [...block.head, ...block.rows.flat()] : 'text' in block ? [block.text] : []);
  for (const value of [...text, ...faq.map((item) => item.a)]) {
    for (const match of value.matchAll(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g)) add({ title: match[1], url: match[2] });
  }
  return sources;
}

type DestinationPhoto = (typeof cityPhotoSlugs)[number];
type PhotoDescription = { alt: string; place?: string; position?: string };

const destinationDescriptions: Record<DestinationPhoto, [place: string, alt: string]> = {
  cappadocia: ['Cappadocia', 'Rock formations in Cappadocia'],
  istanbul: ['Istanbul', 'The Süleymaniye Mosque above the Istanbul skyline at sunset'],
  antalya: ['Antalya', 'Kaleiçi harbour beneath Antalya’s old town'],
  gaziantep: ['Gaziantep', 'Kurtuluş Mosque in Gaziantep'],
  sanliurfa: ['Şanlıurfa', 'A mosque courtyard in Şanlıurfa'],
  canakkale: ['Çanakkale', 'The Çanakkale suspension bridge at dawn'],
  pamukkale: ['Pamukkale', 'The white travertine terraces of Pamukkale'],
  safranbolu: ['Safranbolu', 'Traditional Ottoman houses in Safranbolu'],
  marmaris: ['Marmaris', 'The coast of Marmaris'],
  bozcaada: ['Bozcaada', 'Bozcaada’s castle and harbour from above'],
  kusadasi: ['Kuşadası', 'The Kuşadası waterfront lit at dusk'],
  trabzon: ['Uzungöl, Trabzon', 'Uzungöl lake and the surrounding hills in Trabzon'],
  ephesus: ['Ephesus', 'The façade of the Library of Celsus in Ephesus'],
  fethiye: ['Ölüdeniz, Fethiye', 'The Blue Lagoon at Ölüdeniz from above'],
  alanya: ['Alanya', 'The Red Tower beside Alanya’s harbour'],
  bergama: ['Bergama', 'The ruins of Pergamon in Bergama'],
  ayvalik: ['Ayvalık', 'Rooftops and a bay in Ayvalık'],
  bodrum: ['Bodrum', 'A sailboat in front of Bodrum Castle'],
  ankara: ['Ankara', 'A panorama of the Ankara skyline'],
  mardin: ['Mardin', 'Historic stone buildings in Mardin'],
  edirne: ['Edirne', 'The Selimiye Mosque in Edirne from above'],
  dalyan: ['Dalyan', 'Ancient Lycian rock tombs in Dalyan'],
  sirince: ['Şirince', 'Traditional Ottoman buildings in Şirince'],
  olympos: ['Olympos', 'Olympos beach and the Tahtalı Mountains from above'],
  amasya: ['Amasya', 'Riverside houses below Amasya’s hills'],
  datca: ['Datça', 'A boat on the water off Datça'],
  konya: ['Konya', 'The Mevlana Museum’s turquoise dome in Konya'],
  bursa: ['Bursa', 'Bursa’s cityscape against a mountain backdrop'],
  izmir: ['İzmir', 'İzmir’s waterfront promenade in summer'],
  rize: ['Ayder, Rize', 'A green hillside above a village on the Ayder Plateau'],
  side: ['Side', 'The columns of the Temple of Apollo in Side'],
  kas: ['Kaş', 'The bay and coastal town of Kaş from above'],
  van: ['Akdamar, Van', 'Akdamar Island and its Armenian church in Lake Van'],
  kayseri: ['Erciyes, Kayseri', 'Mount Erciyes and the ski lifts above Kayseri'],
  mersin: ['Kızkalesi, Mersin', 'The sea castle at Kızkalesi off the Mersin coast'],
  sivas: ['Gök Medrese, Sivas', 'Gök Medrese and its twin brick minarets in Sivas at dusk'],
  kastamonu: ['Nasrullah Square, Kastamonu', 'Nasrullah Mosque and its twin-domed fountain house in Kastamonu, seen from the air'],
  bolu: ['Gölcük, Bolu', 'The timber guesthouse on the shore of Gölcük lake near Bolu, seen from the air'],
  isparta: ['Lake Eğirdir, Isparta', 'The red roofs of Eğirdir on a peninsula reaching into Lake Eğirdir'],
  corum: ['Lion Gate, Hattusa', 'Two lions carved from the stone blocks of the Lion Gate at Hattusa in Çorum province'],
  aksaray: ['Ihlara Valley, Aksaray', 'The brown cliffs and tree-filled floor of the Ihlara canyon in Aksaray province'],
  nigde: ['Mount Demirkazık, Niğde', 'The pointed summit of Demirkazık above snow-covered cliffs in Niğde province'],
  samsun: ['Şahinkaya Canyon, Samsun', 'A tour boat between the cliffs of Şahinkaya Canyon in Samsun province'],
};

// Existing stock is documented in docs/launch/image-credits.md.
const stockDescriptions: Readonly<Record<string, PhotoDescription>> = {
  '/images/home/aesthetic-clinic.jpg': { alt: 'An empty examination bed in a clinic', position: '50% 58%' },
  '/images/home/dental-veneers.jpg': { alt: 'A set of dental shade samples' },
  '/images/home/grand-bazaar-lamps.jpg': { alt: 'Hanging decorative lamps in a market' },
  '/images/home/turkish-breakfast.jpg': { alt: 'A table with a traditional Turkish breakfast spread' },
  '/images/home/galata-route.webp': { alt: 'Galata Tower above the rooftops of Istanbul', place: 'Galata, Istanbul' },
  '/images/home/galata-tower.jpg': { alt: 'Galata Tower above Istanbul under a cloudy sky', place: 'Galata, Istanbul' },
  '/images/istanbul/bosphorus-ferry.jpg': { alt: 'A passenger ferry crossing the Bosphorus in front of the Istanbul shoreline', place: 'The Bosphorus, Istanbul' },
  '/images/istanbul/balat-houses.jpg': { alt: 'A row of brightly painted wooden houses on a cobbled street', place: 'Balat, Istanbul' },
  '/images/istanbul/ortakoy-mosque.jpg': { alt: 'Ortaköy Mosque on the waterfront with the Bosphorus Bridge behind it', place: 'Ortaköy, Istanbul' },
  '/images/istanbul/maidens-tower.jpg': { alt: 'The Maiden’s Tower on its islet with the Istanbul skyline behind', place: 'Üsküdar, Istanbul' },
  '/images/istanbul/moda-pier.jpg': { alt: 'The historic Moda pier building standing over the sea', place: 'Moda, Istanbul' },
  '/images/istanbul/golden-horn-metro-bridge.jpg': { alt: 'A metro train crossing the Golden Horn Metro Bridge at sunset, with Süleymaniye Mosque on the skyline', place: 'Golden Horn, Istanbul' },
  '/images/istanbul/besiktas-stadium.jpg': { alt: 'The stone facade and flags of Beşiktaş Stadium with the Süzer Plaza tower behind it', place: 'Beşiktaş Stadium, Istanbul' },
  '/images/istanbul/golden-horn-rooftops.jpg': { alt: 'Rooftops running down to the Golden Horn and Galata Bridge', place: 'Istanbul' },
  '/images/home/uchisar-guide.webp': { alt: 'Uçhisar Castle and the surrounding rock formations', place: 'Uçhisar, Cappadocia' },
  '/images/hero-galata-1000x1250.jpg': { alt: 'Galata Tower beyond buildings on the Istanbul waterfront', place: 'Galata, Istanbul' },
  '/images/hero-tram-1000x1250.jpg': { alt: 'A red tram on a pedestrian street in Istanbul', place: 'Istanbul', position: '50% 57%' },
  '/images/about-bluemosque-1200x1040.jpg': { alt: 'The Blue Mosque framed by trees', place: 'Istanbul' },
  '/images/heritage-bluemosque-800x1000.jpg': { alt: 'The domes and minarets of the Blue Mosque', place: 'Istanbul' },
  '/images/hero-poster-1920x1080.jpg': { alt: 'An aerial view over the Sultanahmet district', place: 'Istanbul' },
  '/images/pexels-2325446-1920x1080.jpg': { alt: 'Hot-air balloons above the valleys of Cappadocia', place: 'Cappadocia' },
  '/images/pexels-3889742-1200x800.jpg': { alt: 'Travellers watching hot-air balloons at sunrise', place: 'Cappadocia' },
  '/images/pexels-3889742-1920x1080.jpg': { alt: 'Travellers watching hot-air balloons at sunrise', place: 'Cappadocia' },
  '/images/pexels-3889742-800x1000.jpg': { alt: 'Travellers watching hot-air balloons at sunrise', place: 'Cappadocia' },
  '/images/pexels-2076930-1200x800.jpg': { alt: 'A close-up of a hair and scalp demonstration' },
  '/images/pexels-2076930-700x900.jpg': { alt: 'A close-up of a hair and scalp demonstration' },
  '/images/pexels-3779709-700x900.jpg': { alt: 'Gloved hands beside a person’s face' },
  '/images/pexels-3764013-700x900.jpg': { alt: 'A person touching their cheek' },
  '/images/pexels-1549326-800x1200.jpg': { alt: 'A lit clock tower beside a waterfront bridge', place: 'Istanbul' },
  '/images/pexels-1268855-800x1200.jpg': { alt: 'A walkway over turquoise water at a coastal resort' },
  '/images/pexels-2419278-800x1200.jpg': { alt: 'A view of green hills and mountains' },
  '/images/pexels-2456718-800x500.jpg': { alt: 'Open fields under a cloudy sky' },
  '/images/pexels-2467285-1200x800.jpg': { alt: 'A city waterfront through a hotel window' },
  '/images/pexels-3338497-800x1200.jpg': { alt: 'Seasoning falling into a pan of vegetables' },
  '/images/pexels-1539581-1920x1080.jpg': { alt: 'Colourful painted letters hanging outdoors' },
  '/images/wedding-cover-1200x800.jpg': { alt: 'A couple dancing outdoors in warm evening light' },
  '/images/wedding-celebration-1200x800.jpg': { alt: 'A wedding portrait with hot-air balloons in the background', place: 'Cappadocia' },
  '/images/wedding-dance-1200x800.jpg': { alt: 'A wedding portrait between steep rock walls' },
  '/images/wedding-feast-1200x800.jpg': { alt: 'A couple in their wedding clothes beside a city waterfront' },
};

// Contextual photos for areas whose landmarks do not have a dedicated cover.
// The caption still identifies what is actually pictured.
const areaPhotos: readonly [RegExp, string][] = [
  [/^blue-mosque(?:-|$)/, '/images/about-bluemosque-1200x1040.jpg'],
  [/^(?:galata|galataport|karakoy)(?:-|$)/, '/images/home/galata-tower.jpg'],
  [/^(?:basilica-cistern|hagia-sophia|topkapi|turkish-islamic-arts)(?:-|$)/, '/images/hero-poster-1920x1080.jpg'],
  [/^(?:anadolu-kavagi|beylerbeyi|bosphorus|chora|dolmabahce|eyup|istiklal|pera-museum|rumeli-fortress|sadberk|sakip-sabanci)(?:-|$)/, '/images/dest/istanbul.jpg'],
  [/^(?:cavusin|derinkuyu|goreme|ihlara|kayahisar|soganli|uchisar)(?:-|$)/, '/images/home/uchisar-guide.webp'],
  [/^(?:adrasan|aspendos|belek|demre|kemer|kekova|termessos)(?:-|$)/, '/images/dest/antalya.jpg'],
  [/^(?:lycian-way|oludeniz|patara)(?:-|$)/, '/images/dest/fethiye.jpg'],
  [/^(?:akyaka|bozburun)(?:-|$)/, '/images/dest/marmaris.jpg'],
  [/^(?:alacati|cesme|urla)(?:-|$)/, '/images/dest/izmir.jpg'],
  [/^(?:iznik|uludag)(?:-|$)/, '/images/dest/bursa.jpg'],
  [/^(?:gobeklitepe|halfeti)(?:-|$)/, '/images/dest/sanliurfa.jpg'],
  [/^(?:selcuk|priene|seven-churches)(?:-|$)/, '/images/dest/ephesus.jpg'],
  [/^(?:esrefoglu|sufi-rumi)(?:-|$)/, '/images/dest/konya.jpg'],
  [/^(?:artvin|black-sea(?!-food)|kackar)(?:-|$)/, '/images/dest/rize.jpg'],
  [/^(?:uzungol|sumela)(?:-|$)/, '/images/dest/trabzon.jpg'],
  [/^(?:troy|gallipoli|gokceada)(?:-|$)/, '/images/dest/canakkale.jpg'],
];

export function articlePhotoDescription(src: string): PhotoDescription {
  if (destinationPhotoPaths.has(src)) {
    const city = src.slice('/images/dest/'.length, -'.jpg'.length) as DestinationPhoto;
    const [place, alt] = destinationDescriptions[city];
    return { place, alt, position: destFocus(city) };
  }
  return stockDescriptions[src] ?? { alt: '' };
}

// Istanbul is the subject of far more guides than any other place, so one
// stock cover would repeat on dozens of pages. Match the photo to the subject
// where the slug names one, and otherwise spread guides across the set.
const istanbulSubjects: readonly [RegExp, string][] = [
  [/(?:^|-)(?:tram|trams|metro|metrobus|marmaray|istanbulkart|transport|taxi|taxis|funicular)(?:-|$)/, '/images/hero-tram-1000x1250.jpg'],
  [/(?:^|-)(?:ferry|ferries|vapur|boat|cruise|islands?|adalar)(?:-|$)/, '/images/istanbul/bosphorus-ferry.jpg'],
  [/(?:^|-)(?:kadikoy|moda|asian-side)(?:-|$)/, '/images/istanbul/moda-pier.jpg'],
  [/(?:^|-)(?:balat|fener|neighbou?rhoods?|walks?|walking)(?:-|$)/, '/images/istanbul/balat-houses.jpg'],
  [/(?:^|-)(?:uskudar|maidens?-tower)(?:-|$)/, '/images/istanbul/maidens-tower.jpg'],
  [/(?:^|-)(?:bosphorus|ortakoy|bridge|besiktas)(?:-|$)/, '/images/istanbul/ortakoy-mosque.jpg'],
  [/(?:^|-)(?:night|nightlife|evening|sunset|new-years?|nye)(?:-|$)/, '/images/pexels-1549326-800x1200.jpg'],
  [/(?:^|-)(?:galata|karakoy|beyoglu|pera|taksim|istiklal|cihangir|stay|hotels?)(?:-|$)/, '/images/home/galata-route.webp'],
  [/(?:^|-)(?:museums?|topkapi|hagia|sultanahmet|cistern|palace|palaces|archaeology|history|heritage|old-city)(?:-|$)/, '/images/hero-poster-1920x1080.jpg'],
  [/(?:^|-)(?:mosques?|ramadan|eid|bayram|prayer|etiquette)(?:-|$)/, '/images/about-bluemosque-1200x1040.jpg'],
  [/(?:^|-)(?:bazaars?|shopping|markets?|souvenirs?|crafts?|carpets?)(?:-|$)/, '/images/home/grand-bazaar-lamps.jpg'],
  [/(?:^|-)(?:food|breakfast|cuisine|eat|eating|meze|desserts?|kebabs?|restaurants?|coffee|tea)(?:-|$)/, '/images/home/turkish-breakfast.jpg'],
];
const istanbulSet = [
  '/images/dest/istanbul.jpg',
  '/images/home/galata-tower.jpg',
  '/images/hero-poster-1920x1080.jpg',
  '/images/home/galata-route.webp',
  '/images/hero-galata-1000x1250.jpg',
  '/images/about-bluemosque-1200x1040.jpg',
  '/images/istanbul/golden-horn-rooftops.jpg',
  '/images/istanbul/bosphorus-ferry.jpg',
  '/images/istanbul/maidens-tower.jpg',
  '/images/istanbul/ortakoy-mosque.jpg',
  '/images/istanbul/balat-houses.jpg',
  '/images/istanbul/moda-pier.jpg',
] as const;

export function istanbulPhoto(slug: string): string {
  const subject = istanbulSubjects.find(([pattern]) => pattern.test(slug))?.[1];
  if (subject) return subject;
  let hash = 0;
  for (const character of slug) hash = (hash * 31 + character.charCodeAt(0)) >>> 0;
  return istanbulSet[hash % istanbulSet.length];
}

/** Explicit editorial covers take precedence over topic and destination stock. */
export function articleIllustration(view: {
  slug: string; title: string; category?: string; heroPrimary: string; heroFallback: string; coverAlt?: string; coverPosition?: string;
}) {
  const primary = view.heroPrimary;
  const supplied = view.heroFallback || (destinationPhotoPaths.has(primary) || !/^\/images\/(blog|dest)\//.test(primary) ? primary : '');
  if (supplied && supplied !== '/images/dest/istanbul.jpg') return { src: supplied, ...articlePhotoDescription(supplied), ...(view.coverAlt ? { alt: view.coverAlt } : {}), ...(view.coverPosition ? { position: view.coverPosition } : {}) };

  const topic = getGuideTopic({ ...view, category: view.category ?? '' }).id;
  const parts = view.slug.split('-');
  const city = parts.find((part): part is DestinationPhoto => (
    (part !== 'side' && part !== 'van' || part === parts[0]) && Object.hasOwn(destinationDescriptions, part)
  ));
  const areaPhoto = areaPhotos.find(([pattern]) => pattern.test(view.slug))?.[1];
  let src = '/images/home/galata-tower.jpg';
  if (topic === 'health') {
    src = /dental|dentist|veneer|zircon|smile|teeth|all-on-[46]/.test(view.slug)
      ? '/images/home/dental-veneers.jpg'
      : '/images/home/aesthetic-clinic.jpg';
  } else if (city) {
    src = `/images/dest/${city}.jpg`;
  } else if (areaPhoto) {
    src = areaPhoto;
  } else if (/(?:^|-)(?:food|breakfast|cuisine|eat|ramadan|meze|cheese|desserts|kebabs|restaurants)(?:-|$)/.test(view.slug)) {
    src = '/images/home/turkish-breakfast.jpg';
  } else if (/(?:^|-)(?:bazaars?|shopping|markets?|souvenirs?|crafts?)(?:-|$)/.test(view.slug)) {
    src = '/images/home/grand-bazaar-lamps.jpg';
  } else if (topic === 'business') {
    src = '/images/dest/ankara.jpg';
  } else if (topic === 'planning' && /(?:^|-)(?:transport|ferry|trains?|metros?|trams?)(?:-|$)/.test(view.slug)) {
    src = '/images/hero-tram-1000x1250.jpg';
  } else if (/(?:^|-)(?:coast|yachts?|beach(?:es)?|sailing|marinas?|gulet|blue-cruise)(?:-|$)/.test(view.slug)) {
    src = '/images/dest/bodrum.jpg';
  } else if (topic === 'seasons' || topic === 'destinations') {
    src = '/images/home/uchisar-guide.webp';
  }
  if (supplied === '/images/dest/istanbul.jpg' || src === '/images/dest/istanbul.jpg') src = istanbulPhoto(view.slug);
  return { src, ...articlePhotoDescription(src), ...(src === supplied && view.coverAlt ? { alt: view.coverAlt } : {}) };
}
