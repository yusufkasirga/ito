import { SITE_URL } from '../config';
import { liveLocales } from '../i18n/locales.mjs';

// Who the site is, stated once. Structured data, llms.txt checks and page
// metadata read these values instead of repeating strings.
export const SITE_NAME = 'Itinerary of Türkiye';
export const SITE_SHORT_NAME = 'ITO';
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

/**
 * The one mailbox of the site: enquiries from the form arrive here, and it is
 * the address shown to readers and published in the Organization schema.
 * The domain has no mail records, so an @itineraryofturkiye.com address would bounce.
 */
export const PUBLIC_EMAIL = 'itineraryofturkiye@gmail.com';
export const ORGANIZATION_EMAIL = PUBLIC_EMAIL;
/** Author line of guides that carry no named author. */
export const EDITORIAL_TEAM = 'ITO Editorial Team';

export const SOCIAL_PROFILES = ['https://www.instagram.com/itineraryofturkiye'];

/** Languages the site publishes in, as BCP 47 tags. */
export const SITE_LANGUAGES = liveLocales().map((language) => language.tag);

/** Share image used when a page has no picture of its own. */
export const DEFAULT_SHARE_IMAGE = {
  url: '/images/hero-poster-1920x1080.jpg',
  width: 1920,
  height: 1080,
  alt: 'The historic peninsula and coastline of Istanbul',
};
