// Arabic text of the shared parts of the site: menu, enquiry form, enquiry block, home page.
// Shape and field notes: lib/i18n/messages/types.ts
//
// Written for readers in the Gulf, Iraq and the Levant in plain Modern Standard
// Arabic, not translated line by line. Guides are still English, so their links
// carry `english: true`. Phone numbers sit between U+2066 and U+2069 so the
// digits keep their order inside right-to-left text.

import { QUESTION_LIMIT } from '@/lib/lead-form.mjs';
import type { EnquiryMessages, FooterMessages, HeaderMessages, HomeMessages, LeadFormMessages, ListMessages, ServicesMessages } from './types';

export const header: HeaderMessages = {
  contact: 'خطّط لزيارتك', language: 'اللغة', navigation: 'القائمة الرئيسية', open: 'فتح القائمة', close: 'إغلاق القائمة', menu: 'طريقك إلى تركيا', search: 'ابحث في الأدلة', guideTopics: 'مواضيع المدونة والأدلة', help: 'مساعدة عاجلة',
  contactHref: '/ar#contact',
  searchHref: '/blog#guide-search',
  groups: [
    {
      id: 'private', label: 'رحلات خاصة', href: '/ar/services',
      description: 'رحلة تُبنى على اهتماماتك ووقتك والإيقاع الذي يريحك.',
      overview: 'تعرّف على تخطيط الرحلات الخاصة',
      links: [
        { label: 'اكتشف الوجهات', href: '/all-turkiye-destinations' },
        { label: 'الثقافة والمطبخ والتجارب', href: '/blog?topic=experiences' },
        { label: 'قبل السفر', href: '/blog?topic=planning' },
        { label: 'أفضل وقت للزيارة', href: '/blog?topic=seasons' },
      ],
    },
    {
      id: 'health', label: 'السياحة العلاجية', href: '/services/medical-tourism',
      description: 'افهم خياراتك، وجهّز أسئلتك، ورتّب سفرك حول موعد العلاج.',
      overview: 'اقرأ الأدلة',
      links: [
        { label: 'التحقّق من العيادة والطبيب', href: '/blog?topic=health&focus=verification' },
        { label: 'التكاليف وعروض الأسعار المكتوبة', href: '/blog?topic=health&focus=costs' },
        { label: 'التعافي وترتيبات السفر', href: '/blog?topic=health&focus=recovery' },
        { label: 'حقوق المريض والخصوصية', href: '/blog?topic=health&focus=rights' },
      ],
    },
    {
      id: 'destinations', label: 'الوجهات', href: '/all-turkiye-destinations',
      description: 'اختر تركيا التي تناسبك: من أيام المدينة إلى ساحل هادئ.',
      overview: 'كل الوجهات',
      links: [
        { label: 'إسطنبول', href: '/destinations/istanbul' },
        { label: 'كابادوكيا', href: '/destinations/cappadocia' },
        { label: 'أفسس', href: '/destinations/ephesus' },
        { label: 'أنطاليا', href: '/destinations/antalya' },
        { label: 'بودروم', href: '/destinations/bodrum' },
        { label: 'قارن بين الوجهات', href: '/destinations/compare' },
      ],
    },
    {
      id: 'guides', label: 'المدونة والأدلة', href: '/blog',
      description: 'إجابات عملية عن الأسئلة التي تسبق الرحلة.',
      overview: 'كل المقالات',
      links: [
        { label: 'ابحث في الأدلة', href: '/blog#guide-search' },
        { label: 'السياحة العلاجية', href: '/blog?topic=health' },
        { label: 'الوجهات والمسارات', href: '/blog?topic=destinations' },
        { label: 'الإقامة والتجارب', href: '/blog?topic=experiences' },
        { label: 'قبل السفر', href: '/blog?topic=planning' },
        { label: 'المواسم والفعاليات', href: '/blog?topic=seasons' },
        { label: 'الأعمال والعيش في تركيا', href: '/blog?topic=business' },
        { label: 'مساعدة عاجلة', href: '/urgent-help' },
      ],
    },
    {
      id: 'about', label: 'عن ITO', href: '/about',
      description: 'تعرّف على ITO وطريقة عملنا ومبادئنا التحريرية.',
      overview: 'تعرّف علينا',
      links: [
        { label: 'طريقة العمل ورسوم الخدمة', href: '/how-we-work' },
        { label: 'معايير مراجعة مقدّمي الخدمات', href: '/standard' },
        { label: 'السياسة التحريرية', href: '/editorial-policy' },
        { label: 'بيانات الشركة', href: '/legal-notice' },
        { label: 'تواصل مع ITO', href: '/contact' },
      ],
    },
  ],
};

export const leadForm: LeadFormMessages = {
  titles: ['ما الذي يأتي بك إلى تركيا؟', 'ما الرحلة التي تخطّط لها؟', 'كيف نتواصل معك؟'],
  interest: 'مجال الاهتمام', interestPlaceholder: 'اختر ما يهمّك',
  interests: ['تخطيط رحلة خاصة', 'سؤال عام'],
  unavailable: 'الطلبات عبر الإنترنت غير متاحة لهذه الخدمة حاليًا.',
  timeline: 'متى تودّ السفر؟', timelinePlaceholder: 'اختر موعدًا تقريبيًا',
  timelines: ['خلال أسبوعين', 'بعد 2 إلى 4 أسابيع', 'بعد شهر إلى شهرين', 'بعد شهرين إلى 3 أشهر', 'بعد 3 إلى 6 أشهر', 'بعد أكثر من 6 أشهر', 'لم أقرّر بعد'],
  optional: 'اختياري',
  tripLabels: { groupSize: 'عدد المسافرين', destination: 'الأماكن التي تفكّر فيها', support: 'ما الذي تحتاج المساعدة فيه؟' },
  destinations: ['إسطنبول', 'كابادوكيا', 'ساحل بحر إيجة', 'ساحل البحر المتوسط', 'أكثر من منطقة', 'منطقة أخرى', 'لم أقرّر بعد'],
  support: ['برنامج الرحلة', 'خيارات الإقامة', 'خيارات التنقّل', 'تخطيط الرحلة كاملة'],
  styles: ['الثقافة وحياة المدينة', 'المطبخ والتجارب المحلية', 'الساحل والرحلات الهادئة', 'سفر العائلة'],
  stylesLabel: 'ما الذي تودّ اكتشافه؟',
  tripNote: 'ما أهمّ شيء لك في هذه الرحلة؟',
  samples: {
    'istanbul-3-days': 'انطلاقًا من برنامج إسطنبول لثلاثة أيام',
    'istanbul-food-days': 'أيام في إسطنبول حول المطبخ والمذاق',
    'kas-3-days': 'ثلاثة أيام هادئة في كاش',
    'turkiye-5-days': 'خمسة أيام بين إسطنبول وكابادوكيا',
    'istanbul-car-free-family': 'إسطنبول مع الأطفال من دون سيارة',
  },
  removeSample: 'إزالة النموذج',
  questionTitle: 'ما الذي تودّ أن تسأل عنه؟',
  question: 'سؤالك',
  questionHelp: `حتى ${QUESTION_LIMIT} حرف. لا تذكر معلومات صحية أو أرقام هويّة أو بيانات دفع.`,
  name: 'الاسم', namePlaceholder: 'الاسم الكامل', country: 'الدولة', countryPlaceholder: 'السعودية، الإمارات، العراق…',
  contact: 'وسيلة التواصل المفضّلة', contactPlaceholder: 'اختر الوسيلة',
  contacts: ['البريد الإلكتروني', 'واتساب', 'مكالمة هاتفية', 'مكالمة فيديو'],
  email: 'البريد الإلكتروني', phone: 'رقم الهاتف', phoneHelp: 'اكتب الرقم مع رمز الدولة، مثل \u2066+966 50 123 4567\u2069.',
  back: 'رجوع', next: 'متابعة ←', send: 'إرسال الطلب', sending: 'جارٍ الإرسال…', retry: 'حاول مرة أخرى',
  errors: { select: 'اختر أحد الخيارات.', required: 'هذا الحقل مطلوب.', email: 'أدخل بريدًا إلكترونيًا صحيحًا.', phone: 'أدخل رقم هاتف صحيحًا يبدأ بعلامة + ورمز الدولة.', question: 'اكتب رسالة قصيرة بنص عادي.' },
  failure: 'لم نتمكّن من تأكيد استلام طلبك. بياناتك ما زالت في النموذج، ويمكنك المحاولة مرة أخرى أو التواصل مع ITO مباشرة.',
  successTitle: 'شكرًا لك. تم تسجيل طلبك.',
  successTrip: 'سيراجع فريق ITO طلبك ويتحدّث معك عن مسار الرحلة وما تحتاجه في التخطيط.',
  successQuestion: 'سيراجع فريق ITO سؤالك.',
  successChannels: ['سنردّ عليك بالبريد الإلكتروني.', 'سنراسلك عبر واتساب.', 'سنتّصل بك على الرقم الذي كتبته.', 'سنراسلك بالبريد الإلكتروني لترتيب مكالمة فيديو.'],
  whatsapp: 'راسلنا عبر واتساب', directEmail: 'راسل ITO بالبريد الإلكتروني',
  safety: 'نرجو ألّا ترسل في رسالتك الأولى تقارير طبية أو صورًا أو وثائق هويّة أو بيانات دفع.',
  privacy: 'نستخدم هذه البيانات للردّ على طلبك.', privacyLink: 'سياسة الخصوصية',
  step: 'الخطوة {step} من {total}',
  privacyHref: '/privacy',
};

export const enquiry: EnquiryMessages = {
  eyebrow: 'اسأل ITO',
  title: 'هل لديك سؤال عن رحلتك؟',
  lede: 'اترك بياناتك وسيردّ عليك أحد أعضاء فريق ITO شخصيًا. بلا أي التزام، وبلا مكالمات بيع آلية.',
  points: ['كل طلب يقرؤه إنسان', 'نردّ بالبريد الإلكتروني أو واتساب أو الهاتف أو مكالمة فيديو', 'تخطيط مستقل: أنت من يدفع لنا، لا مقدّمو الخدمات'],
  trip: 'تخطيط رحلة خاصة', other: 'سؤال عام',
};

export const home: HomeMessages = {
  meta: {
    title: 'تركيا: أدلة سفر وتخطيط رحلات خاصة | Itinerary of Türkiye',
    description: 'اكتشف وجهات تركيا، واقرأ أدلة عملية عن السفر والسياحة العلاجية، أو خطّط رحلتك الخاصة مع فريق ITO المستقل.',
  },
  skip: 'انتقل إلى المحتوى', eyebrow: 'دليلك المستقل إلى تركيا',
  title: 'اكتشف تركيا، وأنت مستعدّ لها.',
  intro: 'قارن بين الوجهات، واقرأ أدلة عملية، أو خطّط رحلتك الخاصة مع ITO.',
  photoAlt: 'أفق إسطنبول ومآذن مساجدها تحت سماء برتقالية عند الغروب', caption: 'إسطنبول عند الغروب',
  browse: 'أخبرنا عن رحلتك', browseHref: '#contact',
  moreGuides: 'الأدلة والمقالات',
  essentialsTitle: 'ما تحتاج معرفته قبل السفر',
  essentials: [
    { label: 'التأشيرة والدخول', description: 'ما المطلوب بحسب جواز سفرك', href: '/blog/turkey-visa-requirements-2026', english: true },
    { label: 'من المطار إلى الفندق', description: 'خيارات التنقّل من مطارَي إسطنبول', href: '/blog/istanbul-airport-transfer', english: true },
    { label: 'ميزانية الرحلة', description: 'مثال على تكاليف السفر', href: '/blog/turkey-trip-cost-2026', english: true },
    { label: 'أين تقيم', description: 'اختيار المنطقة المناسبة للإقامة', href: '/blog?q=where+to+stay', english: true },
    { label: 'الشريحة والإنترنت', description: 'اتصال جاهز فور وصولك', href: '/blog/turkiye-mobile-data-sim-esim-visitors', english: true },
    { label: 'مساعدة عاجلة', description: 'رقم الطوارئ والجهات الرسمية', href: '/urgent-help', english: true },
  ],
  planningTitle: 'ما الرحلة التي تخطّط لها؟', planningIntro: 'في تخطيط الرحلات الخاصة نتّفق معك كتابةً على نطاق العمل ورسوم الخدمة قبل أن نبدأ. أما تكاليف مقدّمي الخدمات الآخرين فتُذكر منفصلة.',
  tourismTitle: 'رحلات خاصة', tourismCopy: 'مسار يُبنى على اهتماماتك ووقتك وإيقاعك. نتحدّث معك عمّا تحتاجه في الإقامة والمرشدين والتنقّلات.', tourismAction: 'تعرّف على تخطيط الرحلات الخاصة',
  healthTitle: 'أدلة السياحة العلاجية', healthCopy: 'اقرأ كيف تتحقّق من بيانات العيادة، وتقارن بين عروض الأسعار المكتوبة، وتجهّز أسئلتك عن المتابعة بعد العودة. أما القرارات الطبية فمكانها مع طبيبك المعالج.', healthAction: 'اقرأ صفحة المعلومات',
  healthGuide: { label: 'كل الأدلة في هذا الموضوع', description: 'معلومات عامة تساعدك على التحضير.', href: '/blog?topic=health', english: true },
  placesTitle: 'من أين تبدأ؟', places: [
    { label: 'إسطنبول', description: 'الأحياء والمتاحف والمشي على ضفاف البوسفور.', href: '/destinations/istanbul', english: true },
    { label: 'كابادوكيا', description: 'الوديان والمدن المنحوتة في الصخر واختيار مكان الإقامة.', href: '/destinations/cappadocia', english: true },
    { label: 'أنطاليا', description: 'البلدة القديمة والساحل والآثار العريقة.', href: '/destinations/antalya', english: true },
  ],
  processTitle: 'الوضوح أولًا، ثم القرار.', steps: [
    { title: 'أخبرنا عن خطتك', copy: 'اذكر سبب الرحلة والتواريخ الممكنة ونوع المساعدة التي تبحث عنها.' },
    { title: 'نتّفق على نطاق العمل', copy: 'نوضّح ما يستطيع ITO تولّيه، وما يبقى عليك أو على مقدّم خدمة آخر.' },
    { title: 'اتفاق مكتوب', copy: 'قبل بدء أي عمل مدفوع تراجع رسوم الخدمة وما تشمله والتكاليف المنفصلة لمقدّمي الخدمات.' },
  ], processLink: 'طريقة العمل ورسوم الخدمة', aboutTitle: 'عن ITO', aboutCopy: 'أدلة تساعدك على التحضير بنفسك، وتخطيط شخصي حين تحتاج إلى من يساندك.', aboutLink: 'تعرّف على ITO', aboutHref: '/about', aboutEnglish: true,
  contactTitle: 'ما الذي تودّ التخطيط له؟', contactCopy: 'اطلب تخطيط رحلة خاصة أو اطرح سؤالًا عامًا.', contactNote: 'نرجو ألّا ترسل في طلبك الأول معلومات صحية أو مستندات طبية أو وثائق هويّة أو بيانات دفع.',
  privateInterest: 'تخطيط رحلة خاصة', otherInterest: 'سؤال عام', footerLabel: 'معلومات عن ITO',
  footerLinks: [
    { label: 'الخصوصية', href: '/privacy', english: true },
    { label: 'الشروط', href: '/terms', english: true },
    { label: 'بيانات الشركة', href: '/legal-notice', english: true },
  ],
};

export const footer: FooterMessages = {
  home: '/ar', homeLabel: 'ITO. Itinerary of Türkiye، الصفحة الرئيسية', navLabel: 'روابط أسفل الصفحة', legalLabel: 'معلومات قانونية',
  groups: [
    { title: 'اكتشف تركيا', links: [{ label: 'The ITO List', href: '/ar/the-ito-list' }, { label: 'الأدلة والمقالات (بالإنجليزية)', href: '/blog' }, { label: 'كل الوجهات (بالإنجليزية)', href: '/all-turkiye-destinations' }] },
    { title: 'خطّط مع ITO', links: [{ label: 'الخدمات', href: '/ar/services' }, { label: 'تواصل معنا', href: '/ar#contact' }] },
    { title: 'عن ITO', links: [{ label: 'من نحن (بالإنجليزية)', href: '/about' }] },
  ],
  legal: [
    { label: 'الخصوصية (بالإنجليزية)', href: '/privacy', hrefLang: 'en' },
    { label: 'الشروط (بالإنجليزية)', href: '/terms', hrefLang: 'en' },
    { label: 'بيانات الشركة (بالإنجليزية)', href: '/legal-notice', hrefLang: 'en' },
  ],
};

export const services: ServicesMessages = {
  meta: {
    title: 'خدماتنا: تخطيط الرحلات الخاصة في تركيا | Itinerary of Türkiye',
    description: 'تخطيط رحلات خاصة في تركيا وفق اهتماماتك وتواريخك، وأدلة عملية تساعدك على التحضير للسفر وللرحلات العلاجية.',
  },
  eyebrow: 'ما الذي نقدّمه',
  title: ['', 'خدماتنا.'],
  lede: 'تخطيط شخصي للرحلات الخاصة، وأدلة عملية تساعدك على التحضير لزيارتك إلى تركيا.',
  heroPhoto: { src: '/images/dest/antalya.jpg', alt: 'قوارب في ميناء البلدة القديمة كاليتشي في أنطاليا', caption: 'ميناء كاليتشي، أنطاليا' },
  services: [
    {
      title: 'تخطيط الرحلات الخاصة',
      text: 'نخطّط مسارًا خاصًا وفق اهتماماتك وتواريخك. ونتّفق معك كتابةً، قبل أي عمل مدفوع، على حدود المساعدة في الإقامة والمرشدين والتنقّلات وعلى الأتعاب الثابتة لمستوى الخدمة الذي تختاره.',
      photo: { src: '/images/dest/kas.jpg', alt: 'قوارب في خليج قرب مدينة كاش على الساحل الليكي', caption: 'كاش، الساحل الليكي' },
      href: '/ar#contact',
      action: 'اطلب تخطيط رحلتك',
      linksLabel: 'مقالات ذات صلة (بالإنجليزية)',
      links: [
        { label: 'برنامج لسبعة أيام', href: '/blog/7-day-turkey-itinerary', hrefLang: 'en' },
        { label: 'كابادوكيا والمناطيد', href: '/blog/cappadocia-hot-air-balloon-2026', hrefLang: 'en' },
        { label: 'الريفييرا التركية', href: '/blog/turkish-riviera-antalya-bodrum-fethiye-guide', hrefLang: 'en' },
        { label: 'دليل إسطنبول للزيارة الأولى', href: '/blog/best-things-to-do-istanbul-first-time', hrefLang: 'en' },
        { label: 'التأشيرة والدخول', href: '/blog/turkey-visa-requirements-2026', hrefLang: 'en' },
      ],
    },
    {
      title: 'أدلة السياحة العلاجية',
      text: 'معلومات عامة عن التحضير لرحلة علاجية: ما الذي يمكن التحقّق منه في بيانات العيادة، وما الأسئلة التي يحسن طرحها على طبيبك قبل السفر. لا نقدّم استشارات طبية.',
      photo: { src: '/images/home/aesthetic-clinic.jpg', alt: 'غرفة علاج فارغة فيها سرير أبيض وأزرق', caption: 'صورة توضيحية: غرفة علاج' },
      href: '/services/medical-tourism',
      hrefLang: 'en',
      action: 'اقرأ الأدلة (بالإنجليزية)',
      linksLabel: 'مقالات ذات صلة',
      links: [{ label: 'كل المقالات في هذا الموضوع (بالإنجليزية)', href: '/blog?topic=health', hrefLang: 'en' }],
    },
  ],
  cta: { title: ['أخبرنا', 'عن رحلتك.'], text: 'حدّثنا عن رحلتك الخاصة وعن المساعدة التي تحتاجها في التخطيط.', href: '/ar#contact', action: 'اطلب استشارة' },
};

export const itoList: ListMessages = {
  meta: { title: 'The ITO List: عيادات وفنادق ومطاعم وخدمات نقل في تركيا', description: 'عيادات زراعة الشعر والأسنان والفنادق والمطاعم وشركات النقل في تركيا، جرى التحقّق من كلٍّ منها وفق أسئلة منشورة. وكل معلومة تُذكر مع مصدرها.' },
  eyebrow: 'دليل أُعدّ من معلومات متاحة للعموم',
  lede: 'أماكن في تركيا تحقّقنا منها وفق الأسئلة المنشورة نفسها. لا نتقاضى أي مبلغ من أيٍّ منها. يعرض كل ملف ما يقوله مصدر مستقل، وما يقوله المكان عن نفسه، وما لا نعرفه بعد.',
  stats: { examined: 'أماكن جرى فحصها', published: 'ملفات منشورة', leftOut: 'لم تُدرج' },
  note: 'آخر تحديث: {date}. الترتيب أبجدي وليس تصنيفًا، ولا يُعدّ أي شيء هنا نصيحة طبية.',
  tiers: {
    list: { label: 'ضمن قائمة ITO', meaning: 'جرى تأكيد كل سؤال من أسئلة الإدراج من مصدر يمكننا ذكره.' },
    reviewed: { label: 'تمّت مراجعته', meaning: 'قرأنا المعلومات المتاحة للعموم. وما زال سؤال واحد على الأقل من أسئلة الإدراج دون تأكيد.' },
  },
  categories: {
    hair: { label: 'زراعة الشعر', lede: 'جرّاحون وعيادات في إسطنبول، جرى التحقّق منهم وفق خمسة أسئلة.' },
    dental: { label: 'طب الأسنان', lede: 'عيادات أسنان، جرى التحقّق منها وفق الأسئلة الخمسة نفسها.' },
    hotel: { label: 'الفنادق', lede: 'أماكن إقامة سبق أن اختارها دليل مستقل.' },
    restaurant: { label: 'المطاعم', lede: 'مطاعم واردة في دليل مستقل، مع التحقّق من أن أهل المدينة يرتادونها.' },
    transfer: { label: 'خدمات النقل الخاصة', lede: 'شركات نقل، جرى التحقّق من تراخيصها ومن تقديمها سعرًا ثابتًا مكتوبًا.' },
  },
  profiles: 'الملفات مكتوبة بالإنجليزية.',
  leftOut: { title: 'مَن لم نُدرجه', text: 'لا نذكر أسماء الأماكن التي لم نُدرجها. ننشر السبب والعدد في الصفحة الإنجليزية.' },
  cta: { title: ['هل تريد أن نتحقّق', 'من مكان لأجلك؟'], text: 'أخبرنا بالعيادة أو الفندق أو الشركة التي تفكّر فيها، وبما تودّ معرفته.', href: '/ar#contact', action: 'أرسل طلبك' },
  byline: 'من إعداد فريق التحرير في ITO. لا تتقاضى ITO أي مبلغ من أي مكان في هذه الصفحة.',
};
