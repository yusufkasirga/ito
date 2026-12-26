import EditorialPhoto from '@/app/(en)/components/EditorialPhoto';
import photoStyles from '@/app/(en)/components/EditorialPhoto.module.css';
import type { Metadata } from 'next';
import Link from 'next/link';
import styles from '../TravelTools.module.css';

export const metadata: Metadata = {
  title: 'Urgent Help in Türkiye | Itinerary of Türkiye',
  description: 'Find Türkiye’s emergency number and official consular contacts.',
  alternates: { canonical: '/urgent-help' },
};

export default function UrgentHelp() {
  return (
    <div className={styles.page}>
      <header className={styles.utilityHeader}>
        <Link href="/" aria-label="Itinerary of Türkiye home">ito.</Link>
        <Link href="/blog?topic=planning">Travel planning guides</Link>
      </header>
      <main className={`${styles.content} ${styles.help}`}>
        <h1>Urgent help in Türkiye</h1>
        <section className={styles.emergency} aria-labelledby="emergency-title">
          <div>
            <h2 id="emergency-title">Police, ambulance or fire</h2>
            <p>Call Türkiye’s emergency line and tell the operator what happened and where you are.</p>
          </div>
          <a className={styles.call} href="tel:112">Call 112</a>
        </section>
        <section className={styles.helpSection} aria-labelledby="passport-title">
          <h2 id="passport-title">Lost passport or consular help</h2>
          <p>Contact the embassy or consulate of the country that issued your passport. Ask which documents it needs before you travel.</p>
          <h3>If your passport was stolen</h3>
          <p>Ask local police how to report the theft and obtain a reference. Tell the consulate your departure date and any transit country. Check which documents your carrier accepts before changing your booking.</p>
          <h3>If your passport expires during the visit</h3>
          <p>Ask your country&apos;s consulate what document it can issue for your departure. Check with Türkiye&apos;s <a href="https://en.goc.gov.tr/frequently-asked-questions-about-foreigners">migration authority</a> about any local record you need to update. Confirm the replacement document with the operating airline and any transit authority before moving a flight.</p>
          <a className={styles.back} href="https://www.mfa.gov.tr/diplomatic-missions-in-turkey.en.mfa">Find your embassy or consulate</a>
        </section>
        <section className={styles.helpSection} aria-labelledby="wallet-title">
          <h2 id="wallet-title">If your wallet is missing</h2>
          <p>List the cards, documents and keys you were carrying. Use your card issuer&apos;s app or official phone number to secure your cards and check recent activity. If a room key was inside, tell your accommodation so it can secure the room. For a missing passport, follow the consular steps above.</p>
        </section>
        <section className={styles.helpSection} aria-labelledby="help-sources-title">
          <h2 id="help-sources-title">Official sources</h2>
          <ul>
            <li><a href="https://www.112.gov.tr/112-acm-projesi">Türkiye Ministry of Interior emergency call centres</a></li>
            <li><a href="https://www.gov.uk/foreign-travel-advice/turkey/getting-help">UK Foreign Office guidance on getting help in Türkiye</a></li>
            <li><a href="https://www.mfa.gov.tr/diplomatic-missions-in-turkey.en.mfa">Türkiye Ministry of Foreign Affairs diplomatic directory</a></li>
          </ul>
          <p className={styles.context}>Sources checked <time dateTime="2026-11-28">28 November 2026</time>.</p>
        </section>
        <EditorialPhoto className={photoStyles.band} src="/images/dest/ankara.jpg" alt="" sizes="(max-width: 900px) calc(100vw - 40px), 820px" position="center 57%" />
      </main>
    </div>
  );
}
