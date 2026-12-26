// The text of the shared parts of the site, one file per language in this folder.
//
// A language file exports `header`, `leadForm`, `enquiry` and, for every language
// but English, `home`. English is the fallback: client components import en.ts
// directly, every other language reaches them as props from the server, so a
// visitor never downloads a language they are not reading.
//
// To add a language: copy the file of a language you read well, rewrite the text
// for that audience (do not translate word by word), register it in index.ts and
// follow docs/LANGUAGES.md.

export type GroupId = 'list' | 'first' | 'private' | 'health' | 'destinations' | 'guides' | 'about';
export type NavigationLink = { label: string; href: string; description?: string };
export type NavigationGroup = NavigationLink & {
  id: GroupId;
  description: string;
  overview: string;
  links: NavigationLink[];
  feature?: NavigationLink & { image?: string };
};

export type HeaderMessages = {
  contact: string; language: string; navigation: string; open: string; close: string;
  menu: string; search: string; guideTopics: string; help: string;
  /** Where the main button goes. Default: /contact (English). */
  contactHref?: string;
  /** Where "search guides" goes. Default: the guide index of the language. */
  searchHref?: string;
  /** The card in the wide menu. Without a title it repeats the main button; the text falls back to the enquiry lede of the language. */
  cardTitle?: string; cardText?: string; cardAction?: string; cardHref?: string;
  /** Short facts in the strip under the wide menu. Only what we can show to be true. */
  points?: string[];
  /** Links outside the language's own prefix are marked "English" automatically. */
  groups: NavigationGroup[];
};

/** `step` takes {step} and {total}. The order of every list is fixed by lib/lead-form.mjs. */
export type LeadFormMessages = typeof import('./en').leadForm;

export type EnquiryMessages = { eyebrow: string; title: string; lede: string; points: string[]; trip: string; other: string };

/** `english: true` marks a link that leads to an English page. */
export type HomeLink = { label: string; description: string; href: string; english?: boolean };
export type HomeMessages = {
  /** Page title and description for search results. German and Russian keep theirs in their page files. */
  meta?: { title: string; description: string };
  skip: string; eyebrow: string; title: string; intro: string; photoAlt: string; caption: string;
  browse: string; browseHref: string;
  /** Guide search. Leave the four fields out until the language has its own guides. */
  searchLabel?: string; searchHelp?: string; searchButton?: string; searchPlaceholder?: string;
  moreGuides: string;
  essentialsTitle: string; essentials: HomeLink[]; planningTitle: string; planningIntro: string;
  tourismTitle: string; tourismCopy: string; tourismAction: string; healthTitle: string; healthCopy: string; healthAction: string;
  healthGuide: HomeLink; placesTitle: string; places: HomeLink[]; processTitle: string; steps: { title: string; copy: string }[];
  processLink: string; aboutTitle: string; aboutCopy: string; aboutLink: string; aboutHref: string; aboutEnglish?: boolean;
  contactTitle: string; contactCopy: string; contactNote: string;
  privateInterest: string; otherInterest: string; footerLabel: string; footerLinks: Omit<HomeLink, 'description'>[];
};

/** Footer of inner pages. Say in the label when a link leads to an English page. */
export type FooterMessages = {
  home: string; homeLabel: string; navLabel: string; legalLabel: string;
  groups: readonly { title: string; links: readonly { label: string; href: string }[] }[];
  legal: readonly { label: string; href: string; hrefLang?: string }[];
};

export type PagePhoto = { src: string; alt: string; caption: string };
/** Services page, served by app/[locale]/services. A title is [plain part, emphasised part]. */
export type ServicesMessages = {
  meta: { title: string; description: string };
  eyebrow: string; title: [string, string]; lede: string; heroPhoto: PagePhoto;
  services: {
    title: string; text: string; photo: PagePhoto; href: string; action: string; hrefLang?: string;
    linksLabel: string; links: { label: string; href: string; hrefLang?: string }[];
  }[];
  cta: { title: [string, string]; text: string; href: string; action: string };
};

export type Messages = {
  header: HeaderMessages; leadForm: LeadFormMessages; enquiry: EnquiryMessages;
  home?: HomeMessages; footer?: FooterMessages; services?: ServicesMessages; itoList?: ListMessages;
};

/** Text of the localized The ITO List page. Profiles themselves stay English. */
export type ListMessages = {
  meta: { title: string; description: string };
  eyebrow: string;
  lede: string;
  stats: { examined: string; published: string; leftOut: string };
  /** `{date}` is replaced with the date of the last update. */
  note: string;
  /** The two tiers. "list" only when every entry question is confirmed from a source; "reviewed" when at least one is open. */
  tiers: Record<'list' | 'reviewed', { label: string; meaning: string }>;
  categories: Record<'hair' | 'dental' | 'hotel' | 'restaurant' | 'transfer', { label: string; lede: string }>;
  profiles: string;
  leftOut: { title: string; text: string };
  cta: { title: [string, string]; text: string; href: string; action: string };
  byline: string;
};
