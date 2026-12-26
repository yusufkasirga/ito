import { getMessages } from '@/lib/i18n/messages';
import SiteHeaderClient from './SiteHeaderClient';

/**
 * The site header in the language of the page. English is built into the
 * client part; the text of any other language is read here, on the server,
 * and handed down, so no visitor downloads a menu they do not read.
 */
export default function SiteHeader({ locale = 'en', overlay, planningLink }: {
  locale?: string;
  overlay?: boolean;
  planningLink?: { href: string; label: string };
}) {
  const messages = locale === 'en' ? undefined : getMessages(locale)?.header;
  return <SiteHeaderClient locale={messages ? locale : 'en'} messages={messages} overlay={overlay} planningLink={planningLink} />;
}
