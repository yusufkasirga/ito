// Azerbaijani text of the shared parts of the site: menu, enquiry form, enquiry block, home page.
// Shape and field notes: lib/i18n/messages/types.ts
//
// Written for readers in Azerbaijan, in Latin script and the polite siz form.
// Not translated line by line. Guides are still English, so their links carry
// `english: true`.

import { QUESTION_LIMIT } from '@/lib/lead-form.mjs';
import type { EnquiryMessages, FooterMessages, HeaderMessages, HomeMessages, LeadFormMessages, ListMessages, ServicesMessages } from './types';

export const header: HeaderMessages = {
  contact: 'Səfəri planlayın', language: 'Dil', navigation: 'Əsas menyu', open: 'Menyunu açın', close: 'Menyunu bağlayın', menu: 'Türkiyəyə yolunuz', search: 'Bələdçilərdə axtarın', guideTopics: 'Bloq və bələdçi mövzuları', help: 'Təcili yardım',
  contactHref: '/az#contact',
  searchHref: '/blog#guide-search',
  groups: [
    {
      id: 'private', label: 'Fərdi səfərlər', href: '/az/services',
      description: 'Maraqlarınıza, tarixlərinizə və sizə uyğun tempə görə qurulan səfər.',
      overview: 'Fərdi səfərləri necə planlayırıq',
      links: [
        { label: 'İstiqamətləri kəşf edin', href: '/all-turkiye-destinations' },
        { label: 'Mədəniyyət, mətbəx və təəssüratlar', href: '/blog?topic=experiences' },
        { label: 'Səfərdən əvvəl', href: '/blog?topic=planning' },
        { label: 'Nə vaxt getməli', href: '/blog?topic=seasons' },
      ],
    },
    {
      id: 'health', label: 'Müalicə səfəri', href: '/services/medical-tourism',
      description: 'Seçimlərlə tanış olun, suallarınızı hazırlayın və səfəri müalicəyə uyğun qurun.',
      overview: 'Bələdçiləri oxuyun',
      links: [
        { label: 'Klinikanı və həkimi necə yoxlamalı', href: '/blog?topic=health&focus=verification' },
        { label: 'Qiymətlər və yazılı təkliflər', href: '/blog?topic=health&focus=costs' },
        { label: 'Bərpa dövrü və səfərin təşkili', href: '/blog?topic=health&focus=recovery' },
        { label: 'Pasiyent hüquqları və məxfilik', href: '/blog?topic=health&focus=rights' },
      ],
    },
    {
      id: 'destinations', label: 'İstiqamətlər', href: '/all-turkiye-destinations',
      description: 'Öz Türkiyənizi tapın: şəhərdə bir neçə gündən sakit sahilə qədər.',
      overview: 'Bütün istiqamətlər',
      links: [
        { label: 'İstanbul', href: '/destinations/istanbul' },
        { label: 'Kapadokiya', href: '/destinations/cappadocia' },
        { label: 'Efes', href: '/destinations/ephesus' },
        { label: 'Antalya', href: '/destinations/antalya' },
        { label: 'Bodrum', href: '/destinations/bodrum' },
        { label: 'İstiqamətləri müqayisə edin', href: '/destinations/compare' },
      ],
    },
    {
      id: 'guides', label: 'Bələdçilər', href: '/blog',
      description: 'Yola çıxmazdan əvvəl yaranan suallara praktik cavablar.',
      overview: 'Bütün yazılar',
      links: [
        { label: 'Bələdçilərdə axtarın', href: '/blog#guide-search' },
        { label: 'Müalicə səfəri', href: '/blog?topic=health' },
        { label: 'İstiqamətlər və marşrutlar', href: '/blog?topic=destinations' },
        { label: 'Qalmaq və təəssüratlar', href: '/blog?topic=experiences' },
        { label: 'Səfərdən əvvəl', href: '/blog?topic=planning' },
        { label: 'Mövsümlər və tədbirlər', href: '/blog?topic=seasons' },
        { label: 'Türkiyədə iş və həyat', href: '/blog?topic=business' },
        { label: 'Təcili yardım', href: '/urgent-help' },
      ],
    },
    {
      id: 'about', label: 'ITO haqqında', href: '/about',
      description: 'ITO ilə, iş üsulumuzla və redaksiya prinsiplərimizlə tanış olun.',
      overview: 'Bizimlə tanış olun',
      links: [
        { label: 'Necə işləyirik və xidmət haqqı', href: '/how-we-work' },
        { label: 'Xidmət göstərənləri necə yoxlayırıq', href: '/standard' },
        { label: 'Redaksiya prinsipləri', href: '/editorial-policy' },
        { label: 'Şirkət məlumatları', href: '/legal-notice' },
        { label: 'ITO ilə əlaqə', href: '/contact' },
      ],
    },
  ],
};

export const leadForm: LeadFormMessages = {
  titles: ['Sizi Türkiyəyə nə gətirir?', 'Necə bir səfər düşünürsünüz?', 'Sizinlə necə əlaqə saxlayaq?'],
  interest: 'Müraciətin səbəbi', interestPlaceholder: 'Səbəb seçin',
  interests: ['Fərdi səfərin planlanması', 'Ümumi sual'],
  unavailable: 'Hazırda bu xidmət üçün onlayn müraciət qəbul etmirik.',
  timeline: 'Nə vaxt getmək istəyirsiniz?', timelinePlaceholder: 'Təxmini vaxt seçin',
  timelines: ['2 həftə ərzində', '2–4 həftəyə', '1–2 aya', '2–3 aya', '3–6 aya', '6 aydan sonra', 'Hələ qərar verməmişəm'],
  optional: 'İstəyə görə',
  tripLabels: { groupSize: 'Səyahət edənlərin sayı', destination: 'Düşündüyünüz yerlər', support: 'Sizə nədə kömək lazımdır?' },
  destinations: ['İstanbul', 'Kapadokiya', 'Egey sahili', 'Aralıq dənizi sahili', 'Bir neçə region', 'Başqa region', 'Hələ qərar verməmişəm'],
  support: ['Marşrut', 'Qalacaq yerin seçimi', 'Nəqliyyatın seçimi', 'Bütün səfərin planlanması'],
  styles: ['Mədəniyyət və şəhər həyatı', 'Mətbəx və yerli təəssüratlar', 'Sahil və tələsmədən səyahət', 'Ailə səfəri'],
  stylesLabel: 'Nəyi kəşf etmək istəyirsiniz?',
  tripNote: 'Bu səfərdə sizin üçün ən vacib nədir?',
  samples: {
    'istanbul-3-days': 'İstanbulda üç günlük marşrut əsasında',
    'istanbul-food-days': 'İstanbulda mətbəx günləri',
    'kas-3-days': 'Kaşda üç sakit gün',
    'turkiye-5-days': 'İstanbul və Kapadokiyada beş gün',
    'istanbul-car-free-family': 'Uşaqlarla İstanbul, maşınsız',
  },
  removeSample: 'Nümunəni silin',
  questionTitle: 'Nə soruşmaq istəyirsiniz?',
  question: 'Sualınız',
  questionHelp: `Ən çoxu ${QUESTION_LIMIT} işarə. Sağlamlıq məlumatı, sənəd nömrəsi və ödəniş məlumatı yazmayın.`,
  name: 'Adınız', namePlaceholder: 'Ad və soyad', country: 'Ölkə', countryPlaceholder: 'Azərbaycan, Gürcüstan…',
  contact: 'Sizinlə necə əlaqə saxlayaq?', contactPlaceholder: 'Üsul seçin',
  contacts: ['E-poçt', 'WhatsApp', 'Telefon zəngi', 'Videozəng'],
  email: 'E-poçt ünvanı', phone: 'Telefon nömrəsi', phoneHelp: 'Nömrəni ölkə kodu ilə yazın, məsələn +994 50 123 45 67.',
  back: 'Geri', next: 'Davam →', send: 'Müraciəti göndərin', sending: 'Göndərilir…', retry: 'Yenidən cəhd edin',
  errors: { select: 'Seçimlərdən birini seçin.', required: 'Bu xananı doldurmaq vacibdir.', email: 'Düzgün e-poçt ünvanı yazın.', phone: 'Düzgün telefon nömrəsi yazın: + işarəsi və ölkə kodu ilə.', question: 'Sadə mətnlə qısa bir mesaj yazın.' },
  failure: 'Müraciətin çatdığını təsdiqləyə bilmədik. Məlumatlarınız formada qalır. Yenidən cəhd edin və ya birbaşa ITO-ya yazın.',
  successTitle: 'Təşəkkür edirik. Müraciətinizi aldıq.',
  successTrip: 'ITO komandası müraciətinizi oxuyacaq, marşrutu və planlamada sizə lazım olan köməyi müzakirə etmək üçün sizinlə əlaqə saxlayacaq.',
  successQuestion: 'ITO komandası sualınızı oxuyacaq.',
  successChannels: ['Sizə e-poçtla cavab verəcəyik.', 'Sizə WhatsApp-da yazacağıq.', 'Göstərdiyiniz nömrəyə zəng edəcəyik.', 'Videozəng vaxtını razılaşdırmaq üçün sizə e-poçt yazacağıq.'],
  whatsapp: 'WhatsApp-da bizə yazın', directEmail: 'ITO-ya e-poçt yazın',
  safety: 'İlk mesajda tibbi sənəd, şəkil, şəxsiyyət sənədi və ya ödəniş məlumatı göndərməyin.',
  privacy: 'Bu məlumatlardan müraciətinizə cavab vermək üçün istifadə edirik.', privacyLink: 'Məxfilik siyasəti',
  step: 'Addım {step} / {total}',
  privacyHref: '/privacy',
};

export const enquiry: EnquiryMessages = {
  eyebrow: 'ITO-dan soruşun',
  title: 'Səfərinizlə bağlı sualınız var?',
  lede: 'Əlaqə məlumatınızı yazın, ITO komandasından bir nəfər sizə şəxsən cavab versin. Heç bir öhdəlik və avtomatik satış zəngi yoxdur.',
  points: ['Hər müraciəti insan oxuyur', 'E-poçt, WhatsApp, telefon və ya videozənglə cavab veririk', 'Müstəqil planlama: bizə siz ödəyirsiniz, xidmət göstərənlər yox'],
  trip: 'Fərdi səfərin planlanması', other: 'Ümumi sual',
};

export const home: HomeMessages = {
  meta: {
    title: 'Türkiyə: səyahət bələdçiləri və fərdi səfərlərin planlanması | Itinerary of Türkiye',
    description: 'Türkiyənin istiqamətlərini kəşf edin, səyahət və müalicə səfəri haqqında praktik bələdçiləri oxuyun və ya fərdi səfərinizi ITO-nun müstəqil komandası ilə planlayın.',
  },
  skip: 'Məzmuna keçin', eyebrow: 'Türkiyə üzrə müstəqil bələdçiniz',
  title: 'Türkiyəni kəşf edin, hər şey əvvəlcədən aydın olsun.',
  intro: 'İstiqamətləri müqayisə edin, praktik bələdçiləri oxuyun və ya fərdi səfərinizi ITO ilə planlayın.',
  photoAlt: 'Gün batarkən narıncı səma altında məscid minarələri ilə İstanbul mənzərəsi', caption: 'Gün batarkən İstanbul',
  browse: 'Səfərinizdən danışın', browseHref: '#contact',
  moreGuides: 'Bələdçilər və yazılar',
  essentialsTitle: 'Yola çıxmazdan əvvəl bilməli olduqlarınız',
  essentials: [
    { label: 'Viza və ölkəyə giriş', description: 'Pasportunuza görə nə lazımdır', href: '/blog/turkey-visa-requirements-2026', english: true },
    { label: 'Hava limanından otelə', description: 'İstanbulun iki hava limanından yollar', href: '/blog/istanbul-airport-transfer', english: true },
    { label: 'Səfər büdcəsi', description: 'Xərclərə bir nümunə', href: '/blog/turkey-trip-cost-2026', english: true },
    { label: 'Harada qalmalı', description: 'Düzgün məhəlləni seçmək', href: '/blog?q=where+to+stay', english: true },
    { label: 'SİM kart və internet', description: 'Çatan kimi bağlantı', href: '/blog/turkiye-mobile-data-sim-esim-visitors', english: true },
    { label: 'Təcili yardım', description: 'Təcili nömrə və rəsmi qurumlar', href: '/urgent-help', english: true },
  ],
  planningTitle: 'Necə bir səfər düşünürsünüz?', planningIntro: 'Fərdi səfərlərdə işə başlamazdan əvvəl görüləcək işin həcmini və xidmət haqqını yazılı razılaşdırırıq. Digər xidmət göstərənlərin xərcləri ayrıca göstərilir.',
  tourismTitle: 'Fərdi səfərlər', tourismCopy: 'Maraqlara, vaxta və tempə görə qurulan marşrut. Qalacaq yer, bələdçi və transferdə sizə hansı kömək lazım olduğuna birlikdə baxırıq.', tourismAction: 'Fərdi səfərləri necə planlayırıq',
  healthTitle: 'Müalicə səfəri bələdçiləri', healthCopy: 'Klinikanın məlumatlarını necə yoxlamağı, yazılı təklifləri necə müqayisə etməyi və qayıtdıqdan sonrakı nəzarət üçün hansı sualları hazırlamağı oxuyun. Tibbi qərarları öz həkiminizlə verirsiniz.', healthAction: 'Məlumat səhifəsini oxuyun',
  healthGuide: { label: 'Bu mövzuda bütün bələdçilər', description: 'Hazırlaşmağınıza kömək edən ümumi məlumat.', href: '/blog?topic=health', english: true },
  placesTitle: 'Haradan başlamalı?', places: [
    { label: 'İstanbul', description: 'Məhəllələr, muzeylər və Boğaz boyu gəzintilər.', href: '/destinations/istanbul', english: true },
    { label: 'Kapadokiya', description: 'Vadilər, qayada oyulmuş şəhərlər və harada qalmalı.', href: '/destinations/cappadocia', english: true },
    { label: 'Antalya', description: 'Köhnə şəhər, sahil və qədim yerlər.', href: '/destinations/antalya', english: true },
  ],
  processTitle: 'Əvvəl aydınlıq. Sonra qərar.', steps: [
    { title: 'Planlarınızdan danışın', copy: 'Səfərin səbəbini, mümkün tarixləri və axtardığınız köməyi yazın.' },
    { title: 'Çərçivəni müəyyən edirik', copy: 'ITO-nun nəyi öz üzərinə götürə biləcəyini, nəyin sizdə və ya başqa xidmət göstərəndə qaldığını aydınlaşdırırıq.' },
    { title: 'Yazılı razılaşma', copy: 'Hər hansı ödənişli işdən əvvəl xidmət haqqını, ona nələrin daxil olduğunu və xidmət göstərənlərin ayrıca xərclərini oxuya bilərsiniz.' },
  ], processLink: 'Necə işləyirik və xidmət haqqı', aboutTitle: 'ITO haqqında', aboutCopy: 'Özü hazırlaşanlar üçün bələdçilər, yanınızda kimsə olsun istəyəndə isə fərdi planlama.', aboutLink: 'ITO ilə tanış olun', aboutHref: '/about', aboutEnglish: true,
  contactTitle: 'Nəyi planlamaq istəyirsiniz?', contactCopy: 'Fərdi səfərin planlanmasını istəyin və ya ümumi sual verin.', contactNote: 'İlk müraciətdə sağlamlıq məlumatı, tibbi sənəd, şəxsiyyət sənədi və ya ödəniş məlumatı göndərməyin.',
  privateInterest: 'Fərdi səfərin planlanması', otherInterest: 'Ümumi sual', footerLabel: 'ITO haqqında',
  footerLinks: [
    { label: 'Məxfilik', href: '/privacy', english: true },
    { label: 'Şərtlər', href: '/terms', english: true },
    { label: 'Şirkət məlumatları', href: '/legal-notice', english: true },
  ],
};

export const footer: FooterMessages = {
  home: '/az', homeLabel: 'ITO. Itinerary of Türkiye, ana səhifə', navLabel: 'Səhifənin sonundakı keçidlər', legalLabel: 'Hüquqi məlumat',
  groups: [
    { title: 'Türkiyəni kəşf edin', links: [{ label: 'The ITO List', href: '/az/the-ito-list' }, { label: 'Bələdçilər və yazılar (ingiliscə)', href: '/blog' }, { label: 'Bütün istiqamətlər (ingiliscə)', href: '/all-turkiye-destinations' }] },
    { title: 'ITO ilə planlayın', links: [{ label: 'Xidmətlər', href: '/az/services' }, { label: 'Əlaqə', href: '/az#contact' }] },
    { title: 'ITO haqqında', links: [{ label: 'Haqqımızda (ingiliscə)', href: '/about' }] },
  ],
  legal: [
    { label: 'Məxfilik (ingiliscə)', href: '/privacy', hrefLang: 'en' },
    { label: 'Şərtlər (ingiliscə)', href: '/terms', hrefLang: 'en' },
    { label: 'Şirkət məlumatları (ingiliscə)', href: '/legal-notice', hrefLang: 'en' },
  ],
};

export const services: ServicesMessages = {
  meta: {
    title: 'Xidmətlər: Türkiyədə fərdi səfərlərin planlanması | Itinerary of Türkiye',
    description: 'Maraqlarınıza və tarixlərinizə görə Türkiyədə fərdi səfərlərin planlanması, səfərə və müalicə səfərinə hazırlıq üçün praktik bələdçilər.',
  },
  eyebrow: 'Nə edirik',
  title: ['', 'Xidmətlərimiz.'],
  lede: 'Fərdi səfərlərin şəxsi planlanması və Türkiyəyə səfərinizə hazırlayan praktik bələdçilər.',
  heroPhoto: { src: '/images/dest/antalya.jpg', alt: 'Antalyanın köhnə şəhəri Kaleiçi limanında qayıqlar', caption: 'Kaleiçi limanı, Antalya' },
  services: [
    {
      title: 'Fərdi səfərlərin planlanması',
      text: 'Maraqlarınıza və tarixlərinizə görə fərdi marşrut qururuq. Qalacaq yer, bələdçi və transferdə köməyin həcmi və seçdiyiniz xidmət səviyyəsinin sabit haqqı hər hansı ödənişli işdən əvvəl yazılı razılaşdırılır.',
      photo: { src: '/images/dest/kas.jpg', alt: 'Likiya sahilində, Kaş yaxınlığındakı körfəzdə qayıqlar', caption: 'Kaş, Likiya sahili' },
      href: '/az#contact',
      action: 'Planlama istəyin',
      linksLabel: 'Əlaqəli yazılar (ingiliscə)',
      links: [
        { label: 'Yeddi günlük marşrut', href: '/blog/7-day-turkey-itinerary', hrefLang: 'en' },
        { label: 'Kapadokiya və hava şarları', href: '/blog/cappadocia-hot-air-balloon-2026', hrefLang: 'en' },
        { label: 'Türkiyə Rivyerası', href: '/blog/turkish-riviera-antalya-bodrum-fethiye-guide', hrefLang: 'en' },
        { label: 'İlk dəfə İstanbulda', href: '/blog/best-things-to-do-istanbul-first-time', hrefLang: 'en' },
        { label: 'Viza və ölkəyə giriş', href: '/blog/turkey-visa-requirements-2026', hrefLang: 'en' },
      ],
    },
    {
      title: 'Müalicə səfəri bələdçiləri',
      text: 'Müalicə səfərinə hazırlıq üçün ümumi məlumat: klinika haqqında nəyi yoxlamaq olar və əvvəlcə öz həkiminizə hansı sualları vermək faydalıdır. Tibbi məsləhət vermirik.',
      photo: { src: '/images/home/aesthetic-clinic.jpg', alt: 'Ağ-mavi kuşetkası olan boş müalicə otağı', caption: 'Təsviri şəkil: müalicə otağı' },
      href: '/services/medical-tourism',
      hrefLang: 'en',
      action: 'Bələdçiləri oxuyun (ingiliscə)',
      linksLabel: 'Əlaqəli yazılar',
      links: [{ label: 'Bu mövzuda bütün yazılar (ingiliscə)', href: '/blog?topic=health', hrefLang: 'en' }],
    },
  ],
  cta: { title: ['Səfərinizdən', 'danışın.'], text: 'Necə bir fərdi səfər düşündüyünüzü və planlamada sizə hansı kömək lazım olduğunu yazın.', href: '/az#contact', action: 'Müraciəti göndərin' },
};

export const itoList: ListMessages = {
  meta: { title: 'The ITO List: Türkiyədə klinikalar, otellər, restoranlar və transfer', description: 'Türkiyədə saç əkimi və diş klinikaları, otellər, restoranlar və transfer şirkətləri, dərc olunmuş suallarla yoxlanılıb. Hər məlumatın yanında onu kimin dediyi göstərilir.' },
  eyebrow: 'Açıq məlumatlar əsasında hazırlanmış bələdçi',
  lede: 'Türkiyədə eyni dərc olunmuş suallarla yoxladığımız yerlər. Onların heç birindən ödəniş almırıq. Hər profildə müstəqil mənbənin nə dediyi, yerin özü haqqında nə dediyi və hələ nəyi bilmədiyimiz göstərilir.',
  stats: { examined: 'Yoxlanılan yerlər', published: 'Dərc olunmuş profillər', leftOut: 'Daxil edilməyənlər' },
  note: 'Son yenilənmə: {date}. Sıra əlifba ilədir. Bu, reytinq deyil və bu səhifədəki heç nə tibbi məsləhət deyil.',
  tiers: {
    list: { label: 'The ITO List-də', meaning: 'Hər giriş sualı istinad edə bildiyimiz mənbə ilə təsdiqlənib.' },
    reviewed: { label: 'Yoxlanılıb', meaning: 'Açıq məlumatları oxumuşuq. Ən azı bir giriş sualı hələ açıqdır.' },
  },
  categories: {
    hair: { label: 'Saç əkimi', lede: 'İstanbuldakı cərrahlar və klinikalar, beş sualla yoxlanılıb.' },
    dental: { label: 'Diş müalicəsi', lede: 'Diş klinikaları, eyni beş sualla yoxlanılıb.' },
    hotel: { label: 'Otellər', lede: 'Müstəqil seçimin artıq qeyd etdiyi otellər.' },
    restaurant: { label: 'Restoranlar', lede: 'Müstəqil bələdçidə yer alan restoranlar; şəhər sakinlərinin orada yeyib-yemədiyini də yoxlamışıq.' },
    transfer: { label: 'VIP transfer', lede: 'Transfer şirkətləri, icazələri və yazılı sabit qiymətə görə yoxlanılıb.' },
  },
  profiles: 'Profillər ingilis dilində yazılıb.',
  leftOut: { title: 'Kimləri daxil etmədik', text: 'Kənarda saxladığımız yerlərin adını çəkmirik. Səbəbi və sayı ingiliscə səhifədə dərc edirik.' },
  cta: { title: ['Sizin üçün bir yeri', 'yoxlayaq?'], text: 'Hansı klinika, otel və ya şirkət barədə düşündüyünüzü və nəyi bilmək istədiyinizi yazın.', href: '/az#contact', action: 'Müraciəti göndərin' },
  byline: 'Araşdırma ITO redaksiyasına məxsusdur. ITO bu səhifədəki yerlərdən ödəniş almır.',
};
