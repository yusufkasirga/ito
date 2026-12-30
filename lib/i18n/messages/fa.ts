// Persian text of the shared parts of the site: menu, enquiry form, enquiry block, home page.
// Shape and field notes: lib/i18n/messages/types.ts
//
// Written for readers in Iran and the Persian-speaking diaspora, in a polite,
// plain register (shoma), not translated line by line. Guides are still English,
// so their links carry `english: true`. Phone numbers sit between U+2066 and
// U+2069 so the digits keep their order inside right-to-left text; \u200c is the
// zero-width non-joiner Persian spelling needs.

import { QUESTION_LIMIT } from '@/lib/lead-form.mjs';
import type { EnquiryMessages, FooterMessages, HeaderMessages, HomeMessages, LeadFormMessages, ListMessages, ServicesMessages } from './types';

export const header: HeaderMessages = {
  contact: 'برنامه\u200cریزی سفر', language: 'زبان', navigation: 'منوی اصلی', open: 'باز کردن منو', close: 'بستن منو', menu: 'مسیر شما به ترکیه', search: 'جست\u200cوجو در راهنماها', guideTopics: 'موضوع\u200cهای وبلاگ و راهنماها', help: 'کمک فوری',
  contactHref: '/fa#contact',
  searchHref: '/blog#guide-search',
  groups: [
    {
      id: 'private', label: 'سفرهای خصوصی', href: '/fa/services',
      description: 'سفری که بر اساس علاقه\u200cها، زمان و آهنگ دلخواه شما چیده می\u200cشود.',
      overview: 'با برنامه\u200cریزی سفر خصوصی آشنا شوید',
      links: [
        { label: 'مقصدها را ببینید', href: '/all-turkiye-destinations' },
        { label: 'فرهنگ، غذا و تجربه\u200cها', href: '/blog?topic=experiences' },
        { label: 'پیش از سفر', href: '/blog?topic=planning' },
        { label: 'بهترین زمان سفر', href: '/blog?topic=seasons' },
      ],
    },
    {
      id: 'health', label: 'گردشگری سلامت', href: '/services/medical-tourism',
      description: 'گزینه\u200cها را بشناسید، پرسش\u200cهایتان را آماده کنید و سفر را دور زمان درمان بچینید.',
      overview: 'راهنماها را بخوانید',
      links: [
        { label: 'بررسی کلینیک و پزشک', href: '/blog?topic=health&focus=verification' },
        { label: 'هزینه\u200cها و پیشنهاد قیمت کتبی', href: '/blog?topic=health&focus=costs' },
        { label: 'دوران نقاهت و برنامه سفر', href: '/blog?topic=health&focus=recovery' },
        { label: 'حقوق بیمار و حریم خصوصی', href: '/blog?topic=health&focus=rights' },
      ],
    },
    {
      id: 'destinations', label: 'مقصدها', href: '/all-turkiye-destinations',
      description: 'ترکیهٔ خودتان را پیدا کنید: از روزهای شهری تا ساحلی آرام.',
      overview: 'همه مقصدها',
      links: [
        { label: 'استانبول', href: '/destinations/istanbul' },
        { label: 'کاپادوکیه', href: '/destinations/cappadocia' },
        { label: 'افسوس', href: '/destinations/ephesus' },
        { label: 'آنتالیا', href: '/destinations/antalya' },
        { label: 'بدروم', href: '/destinations/bodrum' },
        { label: 'مقایسه مقصدها', href: '/destinations/compare' },
      ],
    },
    {
      id: 'guides', label: 'وبلاگ و راهنماها', href: '/blog',
      description: 'پاسخ\u200cهای کاربردی به پرسش\u200cهای پیش از سفر.',
      overview: 'همه مقاله\u200cها',
      links: [
        { label: 'جست\u200cوجو در راهنماها', href: '/blog#guide-search' },
        { label: 'گردشگری سلامت', href: '/blog?topic=health' },
        { label: 'مقصدها و مسیرها', href: '/blog?topic=destinations' },
        { label: 'اقامت و تجربه\u200cها', href: '/blog?topic=experiences' },
        { label: 'پیش از سفر', href: '/blog?topic=planning' },
        { label: 'فصل\u200cها و رویدادها', href: '/blog?topic=seasons' },
        { label: 'کسب\u200cوکار و زندگی در ترکیه', href: '/blog?topic=business' },
        { label: 'کمک فوری', href: '/urgent-help' },
      ],
    },
    {
      id: 'about', label: 'درباره ITO', href: '/about',
      description: 'با ITO، روش کار و اصول تحریریه ما آشنا شوید.',
      overview: 'با ما آشنا شوید',
      links: [
        { label: 'روش کار و هزینه خدمات', href: '/how-we-work' },
        { label: 'معیارهای بررسی ارائه\u200cدهندگان', href: '/standard' },
        { label: 'سیاست تحریریه', href: '/editorial-policy' },
        { label: 'مشخصات شرکت', href: '/legal-notice' },
        { label: 'تماس با ITO', href: '/contact' },
      ],
    },
  ],
};

export const leadForm: LeadFormMessages = {
  titles: ['چه چیزی شما را به ترکیه می\u200cآورد؟', 'چه سفری در نظر دارید؟', 'چطور با شما در تماس باشیم؟'],
  interest: 'موضوع درخواست', interestPlaceholder: 'موضوع را انتخاب کنید',
  interests: ['برنامه\u200cریزی سفر خصوصی', 'پرسش عمومی'],
  unavailable: 'برای این خدمت فعلاً امکان ثبت درخواست آنلاین نیست.',
  timeline: 'چه زمانی می\u200cخواهید سفر کنید؟', timelinePlaceholder: 'زمان تقریبی را انتخاب کنید',
  timelines: ['تا ۲ هفته دیگر', '۲ تا ۴ هفته دیگر', '۱ تا ۲ ماه دیگر', '۲ تا ۳ ماه دیگر', '۳ تا ۶ ماه دیگر', 'بیش از ۶ ماه دیگر', 'هنوز تصمیم نگرفته\u200cام'],
  optional: 'اختیاری',
  tripLabels: { groupSize: 'تعداد مسافران', destination: 'جاهایی که در نظر دارید', support: 'در چه چیزی کمک می\u200cخواهید؟' },
  destinations: ['استانبول', 'کاپادوکیه', 'ساحل اژه', 'ساحل مدیترانه', 'چند منطقه', 'منطقه\u200cای دیگر', 'هنوز تصمیم نگرفته\u200cام'],
  support: ['برنامه سفر', 'گزینه\u200cهای اقامت', 'گزینه\u200cهای رفت\u200cوآمد', 'برنامه\u200cریزی کل سفر'],
  styles: ['فرهنگ و زندگی شهری', 'غذا و تجربه\u200cهای محلی', 'ساحل و سفر آرام', 'سفر خانوادگی'],
  stylesLabel: 'دوست دارید چه چیزی را کشف کنید؟',
  tripNote: 'در این سفر چه چیزی برایتان مهم\u200cتر است؟',
  samples: {
    'istanbul-3-days': 'بر پایه برنامه سه\u200cروزه استانبول',
    'istanbul-food-days': 'روزهای غذامحور در استانبول',
    'kas-3-days': 'سه روز آرام در کاش',
    'turkiye-5-days': 'پنج روز در استانبول و کاپادوکیه',
    'istanbul-car-free-family': 'استانبول با بچه\u200cها، بدون ماشین',
  },
  removeSample: 'حذف نمونه',
  questionTitle: 'چه پرسشی دارید؟',
  question: 'پرسش شما',
  questionHelp: `حداکثر ${QUESTION_LIMIT} نویسه. اطلاعات پزشکی، شماره مدارک شناسایی و اطلاعات پرداخت ننویسید.`,
  name: 'نام شما', namePlaceholder: 'نام و نام خانوادگی', country: 'کشور', countryPlaceholder: 'ایران، آلمان، کانادا…',
  contact: 'روش تماس دلخواه', contactPlaceholder: 'روش را انتخاب کنید',
  contacts: ['ایمیل', 'واتس\u200cاپ', 'تماس تلفنی', 'تماس تصویری'],
  email: 'ایمیل', phone: 'شماره تلفن', phoneHelp: 'شماره را با کد کشور بنویسید، مثلاً \u2066+98 912 123 4567\u2069.',
  back: 'بازگشت', next: 'ادامه ←', send: 'ارسال درخواست', sending: 'در حال ارسال…', retry: 'دوباره تلاش کنید',
  errors: { select: 'یکی از گزینه\u200cها را انتخاب کنید.', required: 'پر کردن این قسمت لازم است.', email: 'یک نشانی ایمیل معتبر وارد کنید.', phone: 'شماره تلفن معتبر را با + و کد کشور وارد کنید.', question: 'پیامی کوتاه و ساده بنویسید.' },
  failure: 'نتوانستیم دریافت درخواست را تأیید کنیم. اطلاعات شما در فرم مانده است؛ می\u200cتوانید دوباره تلاش کنید یا مستقیم با ITO تماس بگیرید.',
  successTitle: 'سپاسگزاریم. درخواست شما ثبت شد.',
  successTrip: 'تیم ITO درخواست شما را بررسی می\u200cکند و درباره مسیر سفر و نیازهای برنامه\u200cریزی با شما گفت\u200cوگو می\u200cکند.',
  successQuestion: 'تیم ITO پرسش شما را بررسی می\u200cکند.',
  successChannels: ['با ایمیل پاسخ می\u200cدهیم.', 'در واتس\u200cاپ به شما پیام می\u200cدهیم.', 'با شماره\u200cای که نوشته\u200cاید تماس می\u200cگیریم.', 'برای هماهنگی تماس تصویری به شما ایمیل می\u200cزنیم.'],
  whatsapp: 'پیام در واتس\u200cاپ', directEmail: 'ایمیل به ITO',
  safety: 'لطفاً در نخستین پیام، گزارش پزشکی، عکس، مدارک شناسایی یا اطلاعات پرداخت نفرستید.',
  privacy: 'از این اطلاعات فقط برای پاسخ به درخواست شما استفاده می\u200cکنیم.', privacyLink: 'سیاست حریم خصوصی',
  step: 'گام {step} از {total}',
  privacyHref: '/privacy',
};

export const enquiry: EnquiryMessages = {
  eyebrow: 'از ITO بپرسید',
  title: 'درباره سفرتان پرسشی دارید؟',
  lede: 'مشخصاتتان را بگذارید تا یکی از اعضای تیم ITO شخصاً پاسخ دهد. بدون هیچ تعهدی و بدون تماس\u200cهای خودکار فروش.',
  points: ['هر درخواست را یک انسان می\u200cخواند', 'پاسخ با ایمیل، واتس\u200cاپ، تلفن یا تماس تصویری', 'برنامه\u200cریزی مستقل: هزینه را شما می\u200cپردازید، نه ارائه\u200cدهندگان'],
  trip: 'برنامه\u200cریزی سفر خصوصی', other: 'پرسش عمومی',
};

export const home: HomeMessages = {
  meta: {
    title: 'ترکیه: راهنمای سفر و برنامه\u200cریزی سفر خصوصی | Itinerary of Türkiye',
    description: 'مقصدهای ترکیه را بشناسید، راهنماهای کاربردی سفر و گردشگری سلامت را بخوانید یا سفر خصوصی خود را با تیم مستقل ITO برنامه\u200cریزی کنید.',
  },
  skip: 'رفتن به محتوا', eyebrow: 'راهنمای مستقل شما برای ترکیه',
  title: 'ترکیه را کشف کنید، با آمادگی کامل.',
  intro: 'مقصدها را مقایسه کنید، راهنماهای کاربردی بخوانید یا سفر خصوصی\u200cتان را با ITO برنامه\u200cریزی کنید.',
  photoAlt: 'خط افق استانبول و مناره\u200cهای مسجد زیر آسمان نارنجی غروب', caption: 'استانبول هنگام غروب',
  browse: 'از سفرتان برایمان بگویید', browseHref: '#contact',
  moreGuides: 'راهنماها و مقاله\u200cها',
  essentialsTitle: 'آنچه پیش از سفر باید بدانید',
  essentials: [
    { label: 'ویزا و ورود', description: 'آنچه گذرنامه شما لازم دارد', href: '/blog/turkey-visa-requirements-2026', english: true },
    { label: 'از فرودگاه تا هتل', description: 'راه\u200cهای رفت\u200cوآمد از فرودگاه\u200cهای استانبول', href: '/blog/istanbul-airport-transfer', english: true },
    { label: 'بودجه سفر', description: 'نمونه\u200cای از هزینه\u200cهای سفر', href: '/blog/turkey-trip-cost-2026', english: true },
    { label: 'کجا بمانیم', description: 'انتخاب محله مناسب برای اقامت', href: '/blog?q=where+to+stay', english: true },
    { label: 'سیم\u200cکارت و اینترنت', description: 'اتصال از همان لحظه رسیدن', href: '/blog/turkiye-mobile-data-sim-esim-visitors', english: true },
    { label: 'کمک فوری', description: 'شماره اضطراری و مراجع رسمی', href: '/urgent-help', english: true },
  ],
  planningTitle: 'چه سفری در نظر دارید؟', planningIntro: 'در برنامه\u200cریزی سفر خصوصی، پیش از شروع کار درباره محدوده کار و هزینه خدمات به\u200cصورت کتبی توافق می\u200cکنیم. هزینه ارائه\u200cدهندگان دیگر جداگانه ذکر می\u200cشود.',
  tourismTitle: 'سفرهای خصوصی', tourismCopy: 'مسیری بر اساس علاقه\u200cها، زمان و آهنگ شما. با هم بررسی می\u200cکنیم که در اقامت، راهنما یا ترانسفر چه کمکی لازم دارید.', tourismAction: 'با برنامه\u200cریزی سفر خصوصی آشنا شوید',
  healthTitle: 'راهنماهای گردشگری سلامت', healthCopy: 'بخوانید که چطور اطلاعات یک کلینیک را بررسی کنید، پیشنهادهای کتبی را مقایسه کنید و پرسش\u200cهای مربوط به پیگیری پس از بازگشت را آماده کنید. تصمیم\u200cهای پزشکی را با پزشک معالج خود بگیرید.', healthAction: 'صفحه اطلاعات را بخوانید',
  healthGuide: { label: 'همه راهنماهای این موضوع', description: 'اطلاعات کلی برای آمادگی پیش از سفر.', href: '/blog?topic=health', english: true },
  placesTitle: 'از کجا شروع کنیم؟', places: [
    { label: 'استانبول', description: 'محله\u200cها، موزه\u200cها و پیاده\u200cروی کنار بسفر.', href: '/destinations/istanbul', english: true },
    { label: 'کاپادوکیه', description: 'دره\u200cها، شهرهای صخره\u200cای و انتخاب محل اقامت.', href: '/destinations/cappadocia', english: true },
    { label: 'آنتالیا', description: 'بافت قدیمی، ساحل و آثار باستانی.', href: '/destinations/antalya', english: true },
  ],
  processTitle: 'اول شفافیت، بعد تصمیم.', steps: [
    { title: 'از برنامه\u200cتان بگویید', copy: 'هدف سفر، تاریخ\u200cهای احتمالی و کمکی را که می\u200cخواهید بنویسید.' },
    { title: 'محدوده کار را روشن می\u200cکنیم', copy: 'مشخص می\u200cکنیم ITO چه کاری را بر عهده می\u200cگیرد و چه چیزی با شما یا ارائه\u200cدهنده دیگری می\u200cماند.' },
    { title: 'توافق کتبی', copy: 'پیش از شروع هر کار پولی، هزینه خدمات، موارد شامل\u200cشده و هزینه\u200cهای جداگانه ارائه\u200cدهندگان را بررسی می\u200cکنید.' },
  ], processLink: 'روش کار و هزینه خدمات', aboutTitle: 'درباره ITO', aboutCopy: 'راهنماهایی برای اینکه خودتان آماده شوید، و برنامه\u200cریزی شخصی برای وقتی که همراه می\u200cخواهید.', aboutLink: 'با ITO آشنا شوید', aboutHref: '/about', aboutEnglish: true,
  contactTitle: 'چه چیزی را می\u200cخواهید برنامه\u200cریزی کنید؟', contactCopy: 'برنامه\u200cریزی سفر خصوصی درخواست کنید یا پرسشی عمومی بپرسید.', contactNote: 'لطفاً در نخستین درخواست، اطلاعات سلامت، مدارک پزشکی، مدارک شناسایی یا اطلاعات پرداخت نفرستید.',
  privateInterest: 'برنامه\u200cریزی سفر خصوصی', otherInterest: 'پرسش عمومی', footerLabel: 'اطلاعات درباره ITO',
  footerLinks: [
    { label: 'حریم خصوصی', href: '/privacy', english: true },
    { label: 'شرایط', href: '/terms', english: true },
    { label: 'مشخصات شرکت', href: '/legal-notice', english: true },
  ],
};

export const footer: FooterMessages = {
  home: '/fa', homeLabel: 'ITO. Itinerary of Türkiye، صفحه اصلی', navLabel: 'پیوندهای پایین صفحه', legalLabel: 'اطلاعات حقوقی',
  groups: [
    { title: 'ترکیه را بشناسید', links: [{ label: 'The ITO List', href: '/fa/the-ito-list' }, { label: 'راهنماها و مقاله\u200cها (به انگلیسی)', href: '/blog' }, { label: 'همه مقصدها (به انگلیسی)', href: '/all-turkiye-destinations' }] },
    { title: 'برنامه\u200cریزی با ITO', links: [{ label: 'خدمات', href: '/fa/services' }, { label: 'تماس', href: '/fa#contact' }] },
    { title: 'درباره ITO', links: [{ label: 'درباره ما (به انگلیسی)', href: '/about' }] },
  ],
  legal: [
    { label: 'حریم خصوصی (به انگلیسی)', href: '/privacy', hrefLang: 'en' },
    { label: 'شرایط (به انگلیسی)', href: '/terms', hrefLang: 'en' },
    { label: 'مشخصات شرکت (به انگلیسی)', href: '/legal-notice', hrefLang: 'en' },
  ],
};

export const services: ServicesMessages = {
  meta: {
    title: 'خدمات ما: برنامه\u200cریزی سفر خصوصی در ترکیه | Itinerary of Türkiye',
    description: 'برنامه\u200cریزی سفر خصوصی در ترکیه بر اساس علاقه\u200cها و تاریخ\u200cهای شما، و راهنماهای کاربردی برای آمادگی سفر و سفرهای درمانی.',
  },
  eyebrow: 'چه کاری انجام می\u200cدهیم',
  title: ['', 'خدمات ما.'],
  lede: 'برنامه\u200cریزی شخصی برای سفرهای خصوصی و راهنماهای کاربردی برای آمادگی پیش از سفر به ترکیه.',
  heroPhoto: { src: '/images/dest/antalya.jpg', alt: 'قایق\u200cها در بندر بافت قدیمی کالیچی در آنتالیا', caption: 'بندر کالیچی، آنتالیا' },
  services: [
    {
      title: 'برنامه\u200cریزی سفر خصوصی',
      text: 'مسیر خصوصی شما را بر اساس علاقه\u200cها و تاریخ\u200cهایتان می\u200cچینیم. پیش از شروع هر کار پولی، محدوده کمک در اقامت، راهنما و ترانسفر و حق\u200cالزحمه ثابت سطح خدماتی را که انتخاب می\u200cکنید، کتبی با شما توافق می\u200cکنیم.',
      photo: { src: '/images/dest/kas.jpg', alt: 'قایق\u200cها در خلیجی نزدیک شهر کاش در ساحل لیکیه', caption: 'کاش، ساحل لیکیه' },
      href: '/fa#contact',
      action: 'درخواست برنامه\u200cریزی سفر',
      linksLabel: 'مقاله\u200cهای مرتبط (به انگلیسی)',
      links: [
        { label: 'برنامه هفت\u200cروزه', href: '/blog/7-day-turkey-itinerary', hrefLang: 'en' },
        { label: 'کاپادوکیه و بالن\u200cها', href: '/blog/cappadocia-hot-air-balloon-2026', hrefLang: 'en' },
        { label: 'ریویرای ترکیه', href: '/blog/turkish-riviera-antalya-bodrum-fethiye-guide', hrefLang: 'en' },
        { label: 'راهنمای استانبول برای سفر اول', href: '/blog/best-things-to-do-istanbul-first-time', hrefLang: 'en' },
        { label: 'ویزا و ورود', href: '/blog/turkey-visa-requirements-2026', hrefLang: 'en' },
      ],
    },
    {
      title: 'راهنماهای گردشگری سلامت',
      text: 'اطلاعات کلی درباره آمادگی برای سفر درمانی: چه چیزهایی را می\u200cتوان درباره یک کلینیک بررسی کرد و چه پرسش\u200cهایی را بهتر است پیش از سفر با پزشک خود مطرح کنید. ما مشاوره پزشکی نمی\u200cدهیم.',
      photo: { src: '/images/home/aesthetic-clinic.jpg', alt: 'اتاق درمان خالی با تختی سفید و آبی', caption: 'تصویر نمونه: اتاق درمان' },
      href: '/services/medical-tourism',
      hrefLang: 'en',
      action: 'راهنماها را بخوانید (به انگلیسی)',
      linksLabel: 'مقاله\u200cهای مرتبط',
      links: [{ label: 'همه مقاله\u200cهای این موضوع (به انگلیسی)', href: '/blog?topic=health', hrefLang: 'en' }],
    },
  ],
  cta: { title: ['از سفرتان', 'برایمان بگویید.'], text: 'از سفر خصوصی\u200cتان و کمکی که در برنامه\u200cریزی می\u200cخواهید بنویسید.', href: '/fa#contact', action: 'درخواست مشاوره' },
};

export const itoList: ListMessages = {
  meta: { title: 'The ITO List: کلینیک‌ها، هتل‌ها، رستوران‌ها و ترانسفرها در ترکیه', description: 'کلینیک‌های کاشت مو و دندان‌پزشکی، هتل‌ها، رستوران‌ها و شرکت‌های ترانسفر در ترکیه که هر کدام بر اساس پرسش‌های منتشرشده بررسی شده‌اند. منبع هر گفته مشخص است.' },
  eyebrow: 'راهنمایی که از اطلاعات عمومی تهیه شده است',
  lede: 'مکان‌هایی در ترکیه که آن‌ها را با همان پرسش‌های منتشرشده بررسی کرده‌ایم. از هیچ‌کدام پولی نمی‌گیریم. هر پرونده نشان می‌دهد منبع مستقل چه می‌گوید، خود آن مکان درباره خودش چه می‌گوید و چه چیزی را هنوز نمی‌دانیم.',
  stats: { examined: 'مکان‌های بررسی‌شده', published: 'پرونده‌های منتشرشده', leftOut: 'کنار گذاشته‌شده' },
  note: 'آخرین به‌روزرسانی: {date}. ترتیب بر اساس حروف الفبا است و رتبه‌بندی نیست. هیچ‌چیز در این صفحه توصیه پزشکی به شمار نمی‌آید.',
  tiers: {
    list: { label: 'در فهرست ITO', meaning: 'پاسخ همه پرسش‌های ورود با منبعی که می‌توانیم نام ببریم تأیید شده است.' },
    reviewed: { label: 'بازبینی‌شده', meaning: 'اطلاعات عمومی را خوانده‌ایم. دست‌کم یکی از پرسش‌های ورود هنوز تأیید نشده است.' },
  },
  categories: {
    hair: { label: 'کاشت مو', lede: 'جراحان و کلینیک‌های استانبول که با پنج پرسش بررسی شده‌اند.' },
    dental: { label: 'دندان‌پزشکی', lede: 'کلینیک‌های دندان‌پزشکی که با همان پنج پرسش بررسی شده‌اند.' },
    hotel: { label: 'هتل‌ها', lede: 'اقامتگاه‌هایی که پیش‌تر یک گزینش مستقل آن‌ها را برگزیده است.' },
    restaurant: { label: 'رستوران‌ها', lede: 'رستوران‌هایی که در یک راهنمای مستقل آمده‌اند، با بررسی اینکه مردم محلی هم آنجا غذا می‌خورند یا نه.' },
    transfer: { label: 'ترانسفر VIP', lede: 'شرکت‌های ترانسفر که از نظر مجوز و قیمت ثابت کتبی بررسی شده‌اند.' },
  },
  profiles: 'پرونده‌ها به انگلیسی نوشته شده‌اند.',
  leftOut: { title: 'چه کسانی را نیاوردیم', text: 'نام مکان‌هایی را که کنار می‌گذاریم نمی‌آوریم. دلیل و تعداد را در صفحه انگلیسی منتشر می‌کنیم.' },
  cta: { title: ['می‌خواهید مکانی را', 'برایتان بررسی کنیم؟'], text: 'بنویسید کدام کلینیک، هتل یا شرکت را در نظر دارید و چه چیزی را می‌خواهید بدانید.', href: '/fa#contact', action: 'ارسال درخواست' },
  byline: 'پژوهش از تیم تحریریه ITO. ‏ITO از هیچ‌یک از مکان‌های این صفحه پولی دریافت نمی‌کند.',
};
