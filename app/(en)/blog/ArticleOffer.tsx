import Link from 'next/link';
import { whatsAppUrl } from '@/lib/config';
import Icon from '../components/Icon';
import { blogPath, type BlogLocale } from './blogCatalog';
import { offerUI, type ArticleOffer as Offer } from './articleOffers';
import OfferBar from './OfferBar';
import styles from './ArticleOffer.module.css';

/** The side form in English; in a translation the enquiry section above the footer. */
const formHref = (locale: BlogLocale) => locale === 'en' ? '#advisor' : '#ask-ito';

/** The offer box inside a guide. */
export function OfferBox({ offer, locale }: { offer: Offer; locale: BlogLocale }) {
  const ui = offerUI[locale];
  return (
    <aside className={styles.offer} aria-labelledby="article-offer-title" data-offer-quiet data-wa-source="article-offer">
      <p className={styles.label}>{offer.label}</p>
      <p className={styles.title} id="article-offer-title">{offer.title}</p>
      <p className={styles.text}>{offer.text}</p>
      <div className={styles.actions}>
        <a className={styles.main} href={whatsAppUrl(offer.whatsapp)} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" size={22} />{offer.button}</a>
        <a className={styles.second} href={formHref(locale)}>{ui.form}</a>
      </div>
      <p className={styles.language}><Icon name="globe" size={18} />{ui.language}</p>
      {offer.note && <p className={styles.note}>{offer.note}</p>}
    </aside>
  );
}

export function NextRead({ offer, locale }: { offer: Offer; locale: BlogLocale }) {
  const { next } = offer;
  return (
    <Link className={styles.next} href={next.href ?? blogPath(locale, next.slug)}>
      <span className={styles.nextLabel}>{offerUI[locale].next}</span>
      <span className={styles.nextReason}>{next.reason}</span>
      <span className={styles.nextTitle}>{next.title}<i aria-hidden="true">→</i></span>
    </Link>
  );
}

export function StickyOffer({ offer, locale }: { offer: Offer; locale: BlogLocale }) {
  const ui = offerUI[locale];
  return <OfferBar href={whatsAppUrl(offer.whatsapp)} formHref={formHref(locale)} title={offer.bar} sub={ui.bar} form={ui.form} close={ui.close} />;
}
