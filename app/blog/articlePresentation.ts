import type { ContentLocale } from '@/lib/blog-content.mjs';
import { cityPhotoSlugs } from '@/lib/destinationPhotos';

export type ArticleBlock =
  | { type: 'h2'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'p'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'table'; head: string[]; rows: string[][] }
  | { type: 'figure'; src: string; alt: string };

export type ArticleSource = { title: string; url: string; publisher?: string; accessedISO?: string };

export const articleUI: Record<ContentLocale, {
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
  const text = blocks.flatMap((block) => block.type === 'ul' ? block.items : block.type === 'table' ? [...block.head, ...block.rows.flat()] : 'text' in block ? [block.text] : []);
  for (const value of [...text, ...faq.map((item) => item.a)]) {
    for (const match of value.matchAll(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g)) add({ title: match[1], url: match[2] });
  }
  return sources;
}

/** Missing article-specific slots use an explicitly labelled existing illustration. */
export function articleIllustration(view: { slug: string; title: string; heroPrimary: string; heroFallback: string }) {
  if (view.heroFallback) return { src: view.heroFallback, alt: view.title };
  const city = cityPhotoSlugs.find((name) => view.slug.split('-').includes(name));
  if (city) return { src: `/images/dest/${city}.jpg`, alt: city.charAt(0).toUpperCase() + city.slice(1) };
  if (view.heroPrimary && !/^\/images\/(blog|dest)\//.test(view.heroPrimary)) return { src: view.heroPrimary, alt: view.title };
  return { src: '/images/home/grand-bazaar-lamps.jpg', alt: 'Türkiye' };
}
