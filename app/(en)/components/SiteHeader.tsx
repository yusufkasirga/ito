import { getMessages } from '@/lib/i18n/messages';
import SiteHeaderClient from './SiteHeaderClient';

/**
 * The site header in the language of the page. English is built into the
 * client part; the text of any other language is read here, on the server,
 * and handed down, so no visitor downloads a menu they do not read.
 */
export default function SiteHeader({ locale = 'en', planningLink }: {
  locale?: string;
  planningLink?: { href: string; label: string };
}) {
  const all = locale === 'en' ? undefined : getMessages(locale);
  // The card and the strip of the wide menu borrow the enquiry text the language already has.
  const messages = all?.header && { ...all.header, cardText: all.header.cardText ?? all.enquiry?.lede, points: all.header.points ?? all.enquiry?.points?.slice(0, 2) };
  return <SiteHeaderClient locale={messages ? locale : 'en'} messages={messages} planningLink={planningLink} />;
}
