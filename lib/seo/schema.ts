import { SITE_URL } from '../config';
import {
  DEFAULT_SHARE_IMAGE, ORGANIZATION_EMAIL, ORGANIZATION_ID, SITE_LANGUAGES, SITE_NAME,
  SITE_SHORT_NAME, SOCIAL_PROFILES, WEBSITE_ID,
} from './identity';

// Builders for schema.org structured data (JSON-LD). Pages call these and
// render the result with <JsonLd>. Keep statements here limited to what the
// visible page also says: search engines treat mismatches as misleading markup.

const CONTEXT = 'https://schema.org';
const E164 = /^\+[1-9]\d{6,14}$/;

export function organizationSchema(telephone = process.env.NEXT_PUBLIC_WHATSAPP_E164_NUMBER ?? '') {
  return {
    '@context': CONTEXT,
    '@type': 'Organization',
    '@id': ORGANIZATION_ID,
    name: SITE_NAME,
    alternateName: SITE_SHORT_NAME,
    description: 'Independent, client-paid private trip planning and travel guides to Türkiye. Our health travel guides provide general information.',
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    image: `${SITE_URL}${DEFAULT_SHARE_IMAGE.url}`,
    ...(E164.test(telephone) ? { telephone } : {}),
    email: ORGANIZATION_EMAIL,
    address: { '@type': 'PostalAddress', addressCountry: 'TR' },
    areaServed: { '@type': 'Country', name: 'Türkiye' },
    sameAs: SOCIAL_PROFILES,
  };
}

export function websiteSchema() {
  return {
    '@context': CONTEXT,
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: SITE_URL,
    name: SITE_NAME,
    description: 'Travel guides and independent private trip planning in Türkiye.',
    inLanguage: SITE_LANGUAGES,
    publisher: { '@id': ORGANIZATION_ID },
  };
}

/** `trail` runs from the home page to the current page; paths are site-relative. */
export function breadcrumbSchema(trail: ReadonlyArray<{ name: string; path: string }>) {
  return {
    '@context': CONTEXT,
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((step, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: step.name,
      item: `${SITE_URL}${step.path === '/' ? '' : step.path}`,
    })),
  };
}

export function serviceSchema(service: { path: string; name: string; serviceType: string; audience: string }) {
  const url = `${SITE_URL}${service.path}`;
  return {
    '@context': CONTEXT,
    '@type': 'Service',
    '@id': `${url}#service`,
    name: service.name,
    serviceType: service.serviceType,
    url,
    provider: { '@id': ORGANIZATION_ID },
    areaServed: { '@type': 'Country', name: 'Türkiye' },
    audience: { '@type': 'Audience', audienceType: service.audience },
  };
}

export function webPageSchema(page: { path: string; name: string; description: string; language?: string }) {
  const url = `${SITE_URL}${page.path}`;
  return {
    '@context': CONTEXT,
    '@type': 'WebPage',
    '@id': url,
    name: page.name,
    description: page.description,
    url,
    inLanguage: page.language ?? 'en',
    isPartOf: { '@id': WEBSITE_ID },
  };
}

export function faqSchema(items: ReadonlyArray<{ q: string; a: string }>) {
  return {
    '@context': CONTEXT,
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({ '@type': 'Question', name: item.q, acceptedAnswer: { '@type': 'Answer', text: item.a } })),
  };
}
