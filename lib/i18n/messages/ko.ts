// Korean text of the shared parts of the site: menu, enquiry form, enquiry block, home page.
// Shape and field notes: lib/i18n/messages/types.ts
//
// Written for readers in Korea in the polite formal register, not translated
// line by line. Korean has its own guides under /ko/blog; links to pages that
// exist only in English carry `english: true`.

import { QUESTION_LIMIT } from '@/lib/lead-form.mjs';
import type { EnquiryMessages, FooterMessages, HeaderMessages, HomeMessages, LeadFormMessages, ListMessages, ServicesMessages } from './types';

export const header: HeaderMessages = {
  contact: '여행 계획하기', language: '언어', navigation: '주 메뉴', open: '메뉴 열기', close: '메뉴 닫기', menu: '튀르키예로 가는 길', search: '가이드 검색', guideTopics: '블로그와 가이드 주제', help: '긴급 도움',
  contactHref: '/ko#contact',
  searchHref: '/ko/blog#guide-search',
  groups: [
    {
      id: 'private', label: '프라이빗 여행', href: '/ko/services',
      description: '관심사와 일정, 원하는 속도에 맞춘 여행입니다.',
      overview: '프라이빗 여행을 계획하는 방식',
      links: [
        { label: '여행지 둘러보기', href: '/all-turkiye-destinations' },
        { label: '문화, 음식, 체험', href: '/blog?topic=experiences' },
        { label: '떠나기 전에', href: '/blog?topic=planning' },
        { label: '언제 가면 좋을까', href: '/blog?topic=seasons' },
      ],
    },
    {
      id: 'health', label: '의료 관광', href: '/services/medical-tourism',
      description: '선택지를 알아보고, 물어볼 내용을 준비하고, 치료 일정에 맞춰 여행을 짜 보세요.',
      overview: '가이드 읽기',
      links: [
        { label: '병원과 의사 확인하는 법', href: '/blog?topic=health&focus=verification' },
        { label: '비용과 서면 견적', href: '/blog?topic=health&focus=costs' },
        { label: '회복과 여행 일정', href: '/blog?topic=health&focus=recovery' },
        { label: '환자의 권리와 개인정보', href: '/blog?topic=health&focus=rights' },
      ],
    },
    {
      id: 'destinations', label: '여행지', href: '/all-turkiye-destinations',
      description: '며칠간의 도시 여행부터 조용한 해안까지, 나에게 맞는 튀르키예를 찾아보세요.',
      overview: '모든 여행지',
      links: [
        { label: '이스탄불', href: '/destinations/istanbul' },
        { label: '카파도키아', href: '/destinations/cappadocia' },
        { label: '에페소스', href: '/destinations/ephesus' },
        { label: '안탈리아', href: '/destinations/antalya' },
        { label: '보드룸', href: '/destinations/bodrum' },
        { label: '여행지 비교', href: '/destinations/compare' },
      ],
    },
    {
      id: 'guides', label: '블로그와 가이드', href: '/ko/blog',
      description: '출발 전에 생기는 궁금증에 대한 실용적인 답변입니다.',
      overview: '모든 글',
      links: [
        { label: '가이드 검색', href: '/ko/blog#guide-search' },
        { label: '의료 관광', href: '/blog?topic=health' },
        { label: '여행지와 일정', href: '/blog?topic=destinations' },
        { label: '숙소와 체험', href: '/blog?topic=experiences' },
        { label: '떠나기 전에', href: '/blog?topic=planning' },
        { label: '계절과 행사', href: '/blog?topic=seasons' },
        { label: '튀르키예에서의 비즈니스와 생활', href: '/blog?topic=business' },
        { label: '긴급 도움', href: '/urgent-help' },
      ],
    },
    {
      id: 'about', label: 'ITO 소개', href: '/about',
      description: 'ITO와 저희가 일하는 방식, 편집 원칙을 소개합니다.',
      overview: 'ITO 알아보기',
      links: [
        { label: '진행 방식과 서비스 요금', href: '/how-we-work' },
        { label: '업체 검토 기준', href: '/standard' },
        { label: '편집 정책', href: '/editorial-policy' },
        { label: '회사 정보', href: '/legal-notice' },
        { label: 'ITO에 문의하기', href: '/contact' },
      ],
    },
  ],
};

export const leadForm: LeadFormMessages = {
  titles: ['어떤 일로 튀르키예에 오시나요?', '어떤 여행을 생각하고 계신가요?', '어떻게 연락드리면 될까요?'],
  interest: '문의 유형', interestPlaceholder: '유형을 선택해 주세요',
  interests: ['프라이빗 여행 계획', '일반 문의'],
  unavailable: '이 서비스는 현재 온라인 신청을 받지 않습니다.',
  timeline: '언제 여행하실 예정인가요?', timelinePlaceholder: '대략적인 시기를 선택해 주세요',
  timelines: ['2주 이내', '2~4주 후', '1~2개월 후', '2~3개월 후', '3~6개월 후', '6개월 이후', '아직 정하지 않았어요'],
  optional: '선택 사항',
  tripLabels: { groupSize: '여행 인원', destination: '생각 중인 지역', support: '어떤 도움이 필요하신가요?' },
  destinations: ['이스탄불', '카파도키아', '에게해 연안', '지중해 연안', '여러 지역', '다른 지역', '아직 정하지 않았어요'],
  support: ['여행 일정', '숙소 선택', '교통편 선택', '여행 전체 계획'],
  styles: ['문화와 도시 생활', '음식과 현지 체험', '해안과 느린 여행', '가족 여행'],
  stylesLabel: '무엇을 경험하고 싶으신가요?',
  tripNote: '이번 여행에서 가장 중요한 것은 무엇인가요?',
  samples: {
    'istanbul-3-days': '이스탄불 3일 일정을 바탕으로',
    'istanbul-food-days': '이스탄불 미식 여행',
    'kas-3-days': '카쉬에서 보내는 여유로운 3일',
    'turkiye-5-days': '이스탄불과 카파도키아 5일',
    'istanbul-car-free-family': '차 없이 아이와 함께하는 이스탄불',
  },
  removeSample: '예시 지우기',
  questionTitle: '무엇이 궁금하신가요?',
  question: '문의 내용',
  questionHelp: `최대 ${QUESTION_LIMIT}자까지 입력할 수 있습니다. 건강 정보, 신분증 번호, 결제 정보는 적지 마세요.`,
  name: '이름', namePlaceholder: '성함', country: '국가', countryPlaceholder: '대한민국',
  contact: '선호하는 연락 방법', contactPlaceholder: '방법을 선택해 주세요',
  contacts: ['이메일', 'WhatsApp', '전화', '영상 통화'],
  email: '이메일 주소', phone: '전화번호', phoneHelp: '국가 번호를 포함해 적어 주세요. 예: +82 10 1234 5678',
  back: '이전', next: '계속 →', send: '신청 보내기', sending: '보내는 중…', retry: '다시 시도',
  errors: { select: '항목 중 하나를 선택해 주세요.', required: '필수 입력 항목입니다.', email: '올바른 이메일 주소를 입력해 주세요.', phone: '+와 국가 번호를 포함한 올바른 전화번호를 입력해 주세요.', question: '간단한 글로 짧게 적어 주세요.' },
  failure: '신청이 접수되었는지 확인하지 못했습니다. 입력하신 내용은 그대로 남아 있습니다. 다시 시도하시거나 ITO에 직접 연락해 주세요.',
  successTitle: '감사합니다. 신청이 접수되었습니다.',
  successTrip: 'ITO 팀이 신청 내용을 확인한 뒤, 일정과 필요한 계획 지원에 대해 연락드리겠습니다.',
  successQuestion: 'ITO 팀이 문의 내용을 확인하겠습니다.',
  successChannels: ['이메일로 답변드리겠습니다.', 'WhatsApp으로 연락드리겠습니다.', '남겨 주신 번호로 전화드리겠습니다.', '영상 통화 일정을 잡기 위해 이메일을 보내드리겠습니다.'],
  whatsapp: 'WhatsApp으로 문의하기', directEmail: 'ITO에 이메일 보내기',
  safety: '첫 메시지에는 의료 기록, 사진, 신분증, 결제 정보를 보내지 마세요.',
  privacy: '이 정보는 신청에 답변드리는 데 사용합니다.', privacyLink: '개인정보 처리방침',
  step: '{total}단계 중 {step}단계',
  privacyHref: '/privacy',
};

export const enquiry: EnquiryMessages = {
  eyebrow: 'ITO에 물어보기',
  title: '여행에 대해 궁금한 점이 있으신가요?',
  lede: '연락처를 남겨 주시면 ITO 팀의 담당자가 직접 답변드립니다. 부담 없이 문의하세요. 자동 영업 전화는 하지 않습니다.',
  points: ['모든 신청은 사람이 직접 읽습니다', '이메일, WhatsApp, 전화, 영상 통화로 답변드립니다', '독립적인 계획: 비용은 업체가 아니라 고객님이 지불합니다'],
  trip: '프라이빗 여행 계획', other: '일반 문의',
};

export const home: HomeMessages = {
  meta: {
    title: '튀르키예 여행 가이드와 프라이빗 여행 계획 | Itinerary of Türkiye',
    description: '튀르키예의 여행지를 살펴보고, 여행과 의료 관광에 관한 실용 가이드를 읽거나, ITO의 독립 팀과 함께 프라이빗 여행을 계획해 보세요.',
  },
  skip: '본문으로 건너뛰기', eyebrow: '독립적인 튀르키예 안내',
  title: '충분히 준비하고 떠나는 튀르키예.',
  intro: '여행지를 비교하고, 실용 가이드를 읽고, ITO와 함께 프라이빗 여행을 계획해 보세요.',
  photoAlt: '해 질 녘 주황빛 하늘 아래 모스크 첨탑이 보이는 이스탄불 스카이라인', caption: '해 질 녘의 이스탄불',
  browse: '여행 계획을 알려 주세요', browseHref: '#contact',
  searchLabel: '한국어 가이드 검색', searchHelp: '도시나 주제를 입력해 주세요. 더 많은 가이드는 영어로 제공됩니다.', searchButton: '검색', searchPlaceholder: '예: 이스탄불', moreGuides: '영어 가이드 더 보기',
  essentialsTitle: '떠나기 전에 알아 두면 좋은 것들',
  essentials: [
    { label: '비자와 입국', description: '여권별로 필요한 것', href: '/blog/turkey-visa-requirements-2026', english: true },
    { label: '공항에서 호텔까지', description: '이스탄불 두 공항에서의 이동 방법', href: '/blog/istanbul-airport-transfer', english: true },
    { label: '여행 예산', description: '지출 예시', href: '/blog/turkey-trip-cost-2026', english: true },
    { label: '어디에 묵을까', description: '알맞은 지역 고르기', href: '/blog?q=where+to+stay', english: true },
    { label: 'SIM과 인터넷', description: '도착하자마자 연결', href: '/ko/blog/turkiye-mobile-data-sim-esim-visitors' },
    { label: '긴급 도움', description: '긴급 전화번호와 공식 기관', href: '/urgent-help', english: true },
  ],
  planningTitle: '어떤 여행을 생각하고 계신가요?', planningIntro: '프라이빗 여행은 시작하기 전에 작업 범위와 서비스 요금을 서면으로 합의합니다. 다른 업체의 비용은 따로 안내합니다.',
  tourismTitle: '프라이빗 여행', tourismCopy: '관심사와 시간, 속도에 맞춘 일정입니다. 숙소, 가이드, 이동에 어떤 도움이 필요한지 함께 확인합니다.', tourismAction: '프라이빗 여행을 계획하는 방식',
  healthTitle: '의료 관광 가이드', healthCopy: '병원 정보를 확인하는 방법, 서면 견적을 비교하는 방법, 귀국 후 관리에 대해 물어볼 내용을 읽어 보세요. 의료 결정은 담당 의사와 함께 내려야 합니다.', healthAction: '안내 페이지 읽기',
  healthGuide: { label: '이 주제의 모든 가이드', description: '준비에 도움이 되는 일반 정보입니다.', href: '/blog?topic=health', english: true },
  placesTitle: '어디서부터 시작할까요?', places: [
    { label: '이스탄불', description: '동네, 박물관, 보스포루스 산책.', href: '/destinations/istanbul', english: true },
    { label: '카파도키아', description: '계곡, 바위를 깎아 만든 도시, 숙소 지역.', href: '/destinations/cappadocia', english: true },
    { label: '안탈리아', description: '구시가지, 해안, 고대 유적.', href: '/destinations/antalya', english: true },
  ],
  processTitle: '먼저 분명하게, 그다음에 결정.', steps: [
    { title: '계획을 알려 주세요', copy: '여행 목적, 가능한 날짜, 원하는 도움을 적어 주세요.' },
    { title: '범위를 정합니다', copy: 'ITO가 맡을 수 있는 일과 고객님 또는 다른 업체가 맡을 일을 분명히 합니다.' },
    { title: '서면 합의', copy: '유료 작업을 시작하기 전에 서비스 요금, 포함 내용, 업체에 따로 내는 비용을 확인하실 수 있습니다.' },
  ], processLink: '진행 방식과 서비스 요금', aboutTitle: 'ITO 소개', aboutCopy: '스스로 준비할 때는 가이드를, 도움이 필요할 때는 맞춤 계획을 제공합니다.', aboutLink: 'ITO 알아보기', aboutHref: '/about', aboutEnglish: true,
  contactTitle: '무엇을 계획하고 싶으신가요?', contactCopy: '프라이빗 여행 계획을 신청하거나 일반 문의를 남겨 주세요.', contactNote: '첫 신청에는 건강 정보, 의료 서류, 신분증, 결제 정보를 보내지 마세요.',
  privateInterest: '프라이빗 여행 계획', otherInterest: '일반 문의', footerLabel: 'ITO 관련 정보',
  footerLinks: [
    { label: '개인정보', href: '/privacy', english: true },
    { label: '이용약관', href: '/terms', english: true },
    { label: '회사 정보', href: '/legal-notice', english: true },
  ],
};

export const footer: FooterMessages = {
  home: '/ko', homeLabel: 'ITO. Itinerary of Türkiye, 홈', navLabel: '하단 링크', legalLabel: '법적 고지',
  groups: [
    { title: '튀르키예 둘러보기', links: [{ label: 'The ITO List', href: '/ko/the-ito-list' }, { label: '한국어 가이드', href: '/ko/blog' }, { label: '모든 여행지 (영어)', href: '/all-turkiye-destinations' }] },
    { title: 'ITO와 함께 계획하기', links: [{ label: '서비스', href: '/ko/services' }, { label: '문의하기', href: '/ko#contact' }] },
    { title: 'ITO 소개', links: [{ label: '회사 소개 (영어)', href: '/about' }] },
  ],
  legal: [
    { label: '개인정보 (영어)', href: '/privacy', hrefLang: 'en' },
    { label: '이용약관 (영어)', href: '/terms', hrefLang: 'en' },
    { label: '회사 정보 (영어)', href: '/legal-notice', hrefLang: 'en' },
  ],
};

export const services: ServicesMessages = {
  meta: {
    title: '서비스: 튀르키예 프라이빗 여행 계획 | Itinerary of Türkiye',
    description: '관심사와 일정에 맞춘 튀르키예 프라이빗 여행 계획, 그리고 여행과 의료 여행 준비를 돕는 실용 가이드를 제공합니다.',
  },
  eyebrow: '저희가 하는 일',
  title: ['', '서비스.'],
  lede: '프라이빗 여행을 위한 맞춤 계획과 튀르키예 방문 준비를 돕는 실용 가이드입니다.',
  heroPhoto: { src: '/images/dest/antalya.jpg', alt: '안탈리아 칼레이치 구시가지 항구의 배들', caption: '안탈리아 칼레이치 항구' },
  services: [
    {
      title: '프라이빗 여행 계획',
      text: '관심사와 일정에 맞춰 프라이빗 일정을 설계합니다. 숙소, 가이드, 이동에 대한 지원 범위와 선택하신 서비스 단계의 고정 수수료는 유료 작업을 시작하기 전에 서면으로 합의합니다.',
      photo: { src: '/images/dest/kas.jpg', alt: '리키아 해안 카쉬 근처 만에 떠 있는 배들', caption: '리키아 해안의 카쉬' },
      href: '/ko#contact',
      action: '여행 계획 신청하기',
      linksLabel: '관련 글 (영어)',
      links: [
        { label: '7일 일정', href: '/blog/7-day-turkey-itinerary', hrefLang: 'en' },
        { label: '카파도키아와 열기구', href: '/blog/cappadocia-hot-air-balloon-2026', hrefLang: 'en' },
        { label: '튀르키예 리비에라', href: '/blog/turkish-riviera-antalya-bodrum-fethiye-guide', hrefLang: 'en' },
        { label: '처음 가는 이스탄불', href: '/blog/best-things-to-do-istanbul-first-time', hrefLang: 'en' },
        { label: '비자와 입국', href: '/blog/turkey-visa-requirements-2026', hrefLang: 'en' },
      ],
    },
    {
      title: '의료 관광 가이드',
      text: '의료 여행 준비를 위한 일반 정보입니다. 병원에 대해 무엇을 확인할 수 있는지, 출발 전에 담당 의사에게 무엇을 물어보면 좋은지 안내합니다. 의료 상담은 제공하지 않습니다.',
      photo: { src: '/images/home/aesthetic-clinic.jpg', alt: '흰색과 파란색 침대가 놓인 빈 치료실', caption: '참고 이미지: 치료실' },
      href: '/services/medical-tourism',
      hrefLang: 'en',
      action: '가이드 읽기 (영어)',
      linksLabel: '관련 글',
      links: [{ label: '이 주제의 모든 글 (영어)', href: '/blog?topic=health', hrefLang: 'en' }],
    },
  ],
  cta: { title: ['여행 계획을', '알려 주세요.'], text: '어떤 프라이빗 여행을 생각하고 계신지, 계획에 어떤 도움이 필요한지 알려 주세요.', href: '/ko#contact', action: '신청 보내기' },
};

export const itoList: ListMessages = {
  meta: { title: 'The ITO List: 공개적으로 확인한 튀르키예의 병원, 호텔, 레스토랑, 이동 서비스', description: '튀르키예의 모발 이식 및 치과 병원, 호텔, 레스토랑, 이동 서비스 업체를 공개된 질문에 따라 하나하나 확인했습니다. 모든 내용에는 출처를 밝힙니다.' },
  eyebrow: '공개된 정보를 바탕으로 만든 안내서',
  lede: '같은 공개 질문으로 확인한 튀르키예의 장소들입니다. 저희는 이 가운데 어느 곳에서도 돈을 받지 않습니다. 각 프로필에는 독립적인 출처가 말하는 내용, 해당 장소가 스스로 밝힌 내용, 그리고 저희가 아직 알지 못하는 내용이 담겨 있습니다.',
  stats: { examined: '검토한 장소', published: '공개된 프로필', leftOut: '제외된 곳' },
  note: '최종 업데이트: {date}. 순서는 알파벳순이며 순위가 아닙니다. 이 페이지의 어떤 내용도 의료 조언이 아닙니다.',
  tiers: {
    list: { label: 'ITO List 등재', meaning: '모든 등재 질문이 저희가 밝힐 수 있는 출처로 확인되었습니다.' },
    reviewed: { label: '검토 완료', meaning: '공개된 기록을 읽었습니다. 등재 질문 가운데 적어도 하나는 아직 확인되지 않았습니다.' },
  },
  categories: {
    hair: { label: '모발 이식', lede: '이스탄불의 의사와 병원을 다섯 가지 질문으로 확인했습니다.' },
    dental: { label: '치과', lede: '치과 병원을 같은 다섯 가지 질문으로 확인했습니다.' },
    hotel: { label: '호텔', lede: '독립적인 선정에서 이미 소개된 숙소입니다.' },
    restaurant: { label: '레스토랑', lede: '독립적인 가이드에 실린 식당으로, 현지인도 찾는 곳인지 확인했습니다.' },
    transfer: { label: 'VIP 이동 서비스', lede: '이동 서비스 업체의 허가 여부와 서면 고정 요금 제공 여부를 확인했습니다.' },
  },
  profiles: '프로필은 영어로 작성되어 있습니다.',
  leftOut: { title: '제외한 곳', text: '제외한 곳의 이름은 밝히지 않습니다. 이유와 숫자는 영어 페이지에 공개합니다.' },
  cta: { title: ['원하시는 장소를', '대신 확인해 드릴까요?'], text: '생각 중인 병원, 호텔, 업체와 알고 싶은 내용을 알려 주세요.', href: '/ko#contact', action: '신청 보내기' },
  byline: 'ITO 편집팀이 조사했습니다. ITO는 이 페이지의 어느 곳에서도 돈을 받지 않습니다.',
};
