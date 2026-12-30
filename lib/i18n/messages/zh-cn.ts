// Simplified Chinese text of the shared parts of the site: menu, enquiry form, enquiry block, home page.
// Shape and field notes: lib/i18n/messages/types.ts
//
// Written for readers of Simplified Chinese with the polite "您", not translated
// line by line. Chinese has its own guides under /zh-cn/blog; links to pages that
// exist only in English carry `english: true`.

import { QUESTION_LIMIT } from '@/lib/lead-form.mjs';
import type { EnquiryMessages, FooterMessages, HeaderMessages, HomeMessages, LeadFormMessages, ListMessages, ServicesMessages } from './types';

export const header: HeaderMessages = {
  contact: '规划行程', language: '语言', navigation: '主导航', open: '打开菜单', close: '关闭菜单', menu: '您的土耳其之路', search: '搜索指南', guideTopics: '博客与指南主题', help: '紧急求助',
  contactHref: '/zh-cn#contact',
  searchHref: '/zh-cn/blog#guide-search',
  groups: [
    {
      id: 'private', label: '私人旅行', href: '/zh-cn/services',
      description: '按您的兴趣、日期和喜欢的节奏安排行程。',
      overview: '我们如何规划私人旅行',
      links: [
        { label: '探索目的地', href: '/all-turkiye-destinations' },
        { label: '文化、美食与体验', href: '/blog?topic=experiences' },
        { label: '出行前须知', href: '/blog?topic=planning' },
        { label: '何时出发', href: '/blog?topic=seasons' },
      ],
    },
    {
      id: 'health', label: '医疗旅游', href: '/services/medical-tourism',
      description: '了解可选方案，准备好要问的问题，并围绕治疗安排行程。',
      overview: '阅读指南',
      links: [
        { label: '如何核实诊所和医生', href: '/blog?topic=health&focus=verification' },
        { label: '费用与书面报价', href: '/blog?topic=health&focus=costs' },
        { label: '术后恢复与行程安排', href: '/blog?topic=health&focus=recovery' },
        { label: '患者权利与隐私', href: '/blog?topic=health&focus=rights' },
      ],
    },
    {
      id: 'destinations', label: '目的地', href: '/all-turkiye-destinations',
      description: '找到适合您的土耳其：从几天的城市游到安静的海岸。',
      overview: '全部目的地',
      links: [
        { label: '伊斯坦布尔', href: '/destinations/istanbul' },
        { label: '卡帕多奇亚', href: '/destinations/cappadocia' },
        { label: '以弗所', href: '/destinations/ephesus' },
        { label: '安塔利亚', href: '/destinations/antalya' },
        { label: '博德鲁姆', href: '/destinations/bodrum' },
        { label: '比较目的地', href: '/destinations/compare' },
      ],
    },
    {
      id: 'guides', label: '博客与指南', href: '/zh-cn/blog',
      description: '出行前常见问题的实用解答。',
      overview: '全部文章',
      links: [
        { label: '搜索指南', href: '/zh-cn/blog#guide-search' },
        { label: '医疗旅游', href: '/blog?topic=health' },
        { label: '目的地与行程', href: '/blog?topic=destinations' },
        { label: '住宿与体验', href: '/blog?topic=experiences' },
        { label: '出行前须知', href: '/blog?topic=planning' },
        { label: '季节与活动', href: '/blog?topic=seasons' },
        { label: '在土耳其经商与生活', href: '/blog?topic=business' },
        { label: '紧急求助', href: '/urgent-help' },
      ],
    },
    {
      id: 'about', label: '关于 ITO', href: '/about',
      description: '了解 ITO、我们的工作方式和编辑原则。',
      overview: '认识我们',
      links: [
        { label: '工作方式与服务费', href: '/how-we-work' },
        { label: '服务商审核标准', href: '/standard' },
        { label: '编辑政策', href: '/editorial-policy' },
        { label: '公司信息', href: '/legal-notice' },
        { label: '联系 ITO', href: '/contact' },
      ],
    },
  ],
};

export const leadForm: LeadFormMessages = {
  titles: ['您为什么想来土耳其？', '您想要怎样的旅行？', '我们怎样联系您？'],
  interest: '咨询类型', interestPlaceholder: '请选择类型',
  interests: ['私人旅行规划', '一般问题'],
  unavailable: '这项服务暂不接受在线申请。',
  timeline: '您打算什么时候出发？', timelinePlaceholder: '请选择大概时间',
  timelines: ['两周以内', '2 至 4 周后', '1 至 2 个月后', '2 至 3 个月后', '3 至 6 个月后', '6 个月以后', '还没决定'],
  optional: '选填',
  tripLabels: { groupSize: '出行人数', destination: '考虑前往的地方', support: '您需要哪方面的帮助？' },
  destinations: ['伊斯坦布尔', '卡帕多奇亚', '爱琴海沿岸', '地中海沿岸', '多个地区', '其他地区', '还没决定'],
  support: ['行程路线', '住宿选择', '交通方式', '规划整个行程'],
  styles: ['文化与城市生活', '美食与当地体验', '海岸与慢旅行', '家庭出游'],
  stylesLabel: '您想体验什么？',
  tripNote: '这次旅行您最看重什么？',
  samples: {
    'istanbul-3-days': '以伊斯坦布尔三日行程为基础',
    'istanbul-food-days': '伊斯坦布尔美食之旅',
    'kas-3-days': '在卡什悠闲度过三天',
    'turkiye-5-days': '伊斯坦布尔与卡帕多奇亚五日',
    'istanbul-car-free-family': '带孩子游伊斯坦布尔，不用租车',
  },
  removeSample: '移除示例',
  questionTitle: '您想问什么？',
  question: '您的问题',
  questionHelp: `最多 ${QUESTION_LIMIT} 个字符。请不要填写健康信息、证件号码或付款信息。`,
  name: '您的姓名', namePlaceholder: '姓名', country: '国家或地区', countryPlaceholder: '例如：中国、新加坡、马来西亚',
  contact: '希望的联系方式', contactPlaceholder: '请选择方式',
  contacts: ['电子邮件', 'WhatsApp', '电话', '视频通话'],
  email: '电子邮箱', phone: '电话号码', phoneHelp: '请填写带国家区号的号码，例如 +86 138 0013 8000。',
  back: '返回', next: '继续 →', send: '提交申请', sending: '正在提交…', retry: '重试',
  errors: { select: '请选择一项。', required: '此项为必填。', email: '请填写有效的电子邮箱。', phone: '请填写有效的电话号码，以 + 和国家区号开头。', question: '请用简单的文字写一段简短留言。' },
  failure: '我们无法确认是否已收到您的申请。您填写的内容仍保留在表单中，可以重试，或直接联系 ITO。',
  successTitle: '谢谢，您的申请已收到。',
  successTrip: 'ITO 团队会查看您的申请，并与您沟通路线以及您需要的规划协助。',
  successQuestion: 'ITO 团队会查看您的问题。',
  successChannels: ['我们会通过电子邮件回复您。', '我们会通过 WhatsApp 联系您。', '我们会拨打您留下的号码。', '我们会通过邮件与您约定视频通话时间。'],
  whatsapp: '通过 WhatsApp 联系我们', directEmail: '给 ITO 发邮件',
  safety: '第一次联系时，请不要发送病历、照片、身份证件或付款信息。',
  privacy: '我们使用这些信息来回复您的申请。', privacyLink: '隐私政策',
  step: '第 {step} 步，共 {total} 步',
  privacyHref: '/privacy',
};

export const enquiry: EnquiryMessages = {
  eyebrow: '向 ITO 提问',
  title: '对行程有疑问？',
  lede: '留下联系方式，ITO 团队的成员会亲自回复您。没有任何义务，也不会有自动推销电话。',
  points: ['每份申请都由真人阅读', '通过邮件、WhatsApp、电话或视频回复', '独立规划：费用由您支付，而不是服务商'],
  trip: '私人旅行规划', other: '一般问题',
};

export const home: HomeMessages = {
  meta: {
    title: '土耳其旅行指南与私人旅行规划 | Itinerary of Türkiye',
    description: '了解土耳其各地目的地，阅读实用的旅行和医疗旅游指南，或与 ITO 独立团队一起规划您的私人旅行。',
  },
  skip: '跳到正文', eyebrow: '您的土耳其独立指南',
  title: '准备充分，再去土耳其。',
  intro: '比较目的地，阅读实用指南，或与 ITO 一起规划私人旅行。',
  photoAlt: '日落时分橙色天空下的伊斯坦布尔天际线与清真寺宣礼塔', caption: '日落时的伊斯坦布尔',
  browse: '告诉我们您的行程', browseHref: '#contact',
  searchLabel: '搜索中文指南', searchHelp: '输入城市或主题。更多指南目前只有英文版。', searchButton: '搜索', searchPlaceholder: '例如：伊斯坦布尔', moreGuides: '更多英文指南',
  essentialsTitle: '出发前值得了解的事',
  essentials: [
    { label: '签证与入境', description: '您的护照需要什么', href: '/blog/turkey-visa-requirements-2026', english: true },
    { label: '从机场到酒店', description: '伊斯坦布尔两座机场的交通', href: '/blog/istanbul-airport-transfer', english: true },
    { label: '旅行预算', description: '一份花费示例', href: '/blog/turkey-trip-cost-2026', english: true },
    { label: '住在哪里', description: '选对住宿区域', href: '/blog?q=where+to+stay', english: true },
    { label: 'SIM 卡与上网', description: '落地就能联网', href: '/zh-cn/blog/turkiye-mobile-data-sim-esim-visitors' },
    { label: '紧急求助', description: '紧急电话与官方机构', href: '/urgent-help', english: true },
  ],
  planningTitle: '您想要怎样的旅行？', planningIntro: '私人旅行开始前，我们会以书面形式确认工作范围和服务费。其他服务商的费用单独列明。',
  tourismTitle: '私人旅行', tourismCopy: '根据您的兴趣、时间和节奏设计路线。住宿、导游和交通方面需要哪些帮助，我们与您一起确认。', tourismAction: '我们如何规划私人旅行',
  healthTitle: '医疗旅游指南', healthCopy: '了解如何核实诊所信息、比较书面报价，并准备好关于回国后随访的问题。医疗决定应与您的医生共同作出。', healthAction: '阅读说明页面',
  healthGuide: { label: '这一主题的全部指南', description: '帮助您做准备的一般信息。', href: '/blog?topic=health', english: true },
  placesTitle: '从哪里开始？', places: [
    { label: '伊斯坦布尔', description: '街区、博物馆与博斯普鲁斯海峡漫步。', href: '/destinations/istanbul', english: true },
    { label: '卡帕多奇亚', description: '山谷、岩洞古城与住宿区域。', href: '/destinations/cappadocia', english: true },
    { label: '安塔利亚', description: '老城、海岸与古代遗址。', href: '/destinations/antalya', english: true },
  ],
  processTitle: '先弄清楚，再做决定。', steps: [
    { title: '告诉我们您的计划', copy: '说明出行目的、可能的日期和您需要的帮助。' },
    { title: '确认范围', copy: '我们说清楚哪些事由 ITO 负责，哪些由您或其他服务商负责。' },
    { title: '书面约定', copy: '在任何收费工作开始前，您可以先查看服务费、包含的内容以及服务商另行收取的费用。' },
  ], processLink: '工作方式与服务费', aboutTitle: '关于 ITO', aboutCopy: '自己做准备时有指南可读，需要有人陪同规划时有专人协助。', aboutLink: '认识 ITO', aboutHref: '/about', aboutEnglish: true,
  contactTitle: '您想规划什么？', contactCopy: '申请私人旅行规划，或提出一般问题。', contactNote: '第一次申请时，请不要发送健康信息、医疗文件、身份证件或付款信息。',
  privateInterest: '私人旅行规划', otherInterest: '一般问题', footerLabel: '关于 ITO 的信息',
  footerLinks: [
    { label: '隐私', href: '/privacy', english: true },
    { label: '条款', href: '/terms', english: true },
    { label: '公司信息', href: '/legal-notice', english: true },
  ],
};

export const footer: FooterMessages = {
  home: '/zh-cn', homeLabel: 'ITO. Itinerary of Türkiye，首页', navLabel: '页脚链接', legalLabel: '法律信息',
  groups: [
    { title: '探索土耳其', links: [{ label: 'The ITO List', href: '/zh-cn/the-ito-list' }, { label: '中文指南', href: '/zh-cn/blog' }, { label: '全部目的地（英文）', href: '/all-turkiye-destinations' }] },
    { title: '与 ITO 一起规划', links: [{ label: '服务', href: '/zh-cn/services' }, { label: '联系我们', href: '/zh-cn#contact' }] },
    { title: '关于 ITO', links: [{ label: '关于我们（英文）', href: '/about' }] },
  ],
  legal: [
    { label: '隐私（英文）', href: '/privacy', hrefLang: 'en' },
    { label: '条款（英文）', href: '/terms', hrefLang: 'en' },
    { label: '公司信息（英文）', href: '/legal-notice', hrefLang: 'en' },
  ],
};

export const services: ServicesMessages = {
  meta: {
    title: '服务：土耳其私人旅行规划 | Itinerary of Türkiye',
    description: '根据您的兴趣和日期规划土耳其私人旅行，并提供帮助您准备旅行和医疗之旅的实用指南。',
  },
  eyebrow: '我们提供什么',
  title: ['', '我们的服务。'],
  lede: '为私人旅行提供个性化规划，并以实用指南帮助您为土耳其之行做准备。',
  heroPhoto: { src: '/images/dest/antalya.jpg', alt: '安塔利亚卡莱伊奇老城港口中的船只', caption: '安塔利亚卡莱伊奇港' },
  services: [
    {
      title: '私人旅行规划',
      text: '我们根据您的兴趣和日期设计私人路线。住宿、导游和交通方面的协助范围，以及您所选服务档次的固定费用，都会在任何收费工作开始前以书面形式确认。',
      photo: { src: '/images/dest/kas.jpg', alt: '利西亚海岸卡什附近海湾中的船只', caption: '利西亚海岸的卡什' },
      href: '/zh-cn#contact',
      action: '申请行程规划',
      linksLabel: '相关文章（英文）',
      links: [
        { label: '七日行程', href: '/blog/7-day-turkey-itinerary', hrefLang: 'en' },
        { label: '卡帕多奇亚与热气球', href: '/blog/cappadocia-hot-air-balloon-2026', hrefLang: 'en' },
        { label: '土耳其里维埃拉', href: '/blog/turkish-riviera-antalya-bodrum-fethiye-guide', hrefLang: 'en' },
        { label: '初访伊斯坦布尔', href: '/blog/best-things-to-do-istanbul-first-time', hrefLang: 'en' },
        { label: '签证与入境', href: '/blog/turkey-visa-requirements-2026', hrefLang: 'en' },
      ],
    },
    {
      title: '医疗旅游指南',
      text: '帮助您准备医疗之旅的一般信息：诊所的哪些信息可以核实，出发前适合向医生提出哪些问题。我们不提供医疗建议。',
      photo: { src: '/images/home/aesthetic-clinic.jpg', alt: '空置的治疗室，内有一张蓝白色治疗床', caption: '示意图：治疗室' },
      href: '/services/medical-tourism',
      hrefLang: 'en',
      action: '阅读指南（英文）',
      linksLabel: '相关文章',
      links: [{ label: '这一主题的全部文章（英文）', href: '/blog?topic=health', hrefLang: 'en' }],
    },
  ],
  cta: { title: ['', '告诉我们您的行程。'], text: '告诉我们您想要怎样的私人旅行，以及在规划上需要哪些帮助。', href: '/zh-cn#contact', action: '提交申请' },
};

export const itoList: ListMessages = {
  meta: { title: 'The ITO List：公开核查的土耳其诊所、酒店、餐厅与接送服务', description: '土耳其的植发与牙科诊所、酒店、餐厅和接送公司，均按已公布的问题逐一核查。每条信息都注明出处。' },
  eyebrow: '根据公开信息编写的指南',
  lede: '这些土耳其的机构和场所，我们都用同一套已公布的问题核查过。我们不向其中任何一家收取费用。每份资料都会列出独立来源的说法、对方自己的说法，以及我们目前还不清楚的事项。',
  stats: { examined: '已核查的地点', published: '已发布的资料', leftOut: '未收录' },
  note: '最近更新：{date}。排列顺序按字母排列，并非排名；本页内容不构成医疗建议。',
  tiers: {
    list: { label: '已列入 ITO List', meaning: '每一个准入问题都已由我们可以引用的来源证实。' },
    reviewed: { label: '已审阅', meaning: '我们已阅读公开资料，但至少还有一个准入问题尚未得到证实。' },
  },
  categories: {
    hair: { label: '植发', lede: '伊斯坦布尔的医生与诊所，按五个问题核查。' },
    dental: { label: '牙科', lede: '牙科诊所，按同样的五个问题核查。' },
    hotel: { label: '酒店', lede: '已被独立评选收录的住宿。' },
    restaurant: { label: '餐厅', lede: '独立指南收录的餐厅，并核实当地人是否也在那里用餐。' },
    transfer: { label: 'VIP 接送', lede: '接送公司，核查其许可以及是否提供书面固定价格。' },
  },
  profiles: '各份资料以英文撰写。',
  leftOut: { title: '哪些没有收录', text: '未收录的地点，我们不公开名称。原因和数量公布在英文页面上。' },
  cta: { title: ['', '想让我们为您核查某个地点？'], text: '告诉我们您在考虑哪家诊所、酒店或公司，以及您想了解什么。', href: '/zh-cn#contact', action: '提交申请' },
  byline: '由 ITO 编辑团队调查整理。ITO 不向本页任何一家收取费用。',
};
