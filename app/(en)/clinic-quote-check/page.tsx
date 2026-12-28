import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/app/(en)/components/Icon';
import JsonLd from '@/app/(en)/components/JsonLd';
import OfferBar from '@/app/(en)/blog/OfferBar';
import Shell from '@/app/(en)/preview/Shell';
import styles from '@/app/(en)/preview/Preview.module.css';
import { SITE_URL, whatsAppUrl } from '@/lib/config';
import { homeText } from '@/lib/i18n/home/en';
import { DEFAULT_SHARE_IMAGE } from '@/lib/seo/identity';
import { breadcrumbSchema, faqSchema, serviceSchema } from '@/lib/seo/schema';
import { getStaticPageAlternates } from '@/lib/site-seo';
import CopyQuestions from './CopyQuestions';
import OfferForm from './OfferForm';
import { dentalChecks, missing, offerIntro, offerLines, questions, summary, unclear } from './example';
import page from './QuoteCheck.module.css';

const path = '/clinic-quote-check';
const title = 'Free Clinic Quote Check for Türkiye: Hair and Dental Offers';
const description = 'Paste the offer a clinic in Türkiye sent you. A person writes back within one working day with what is missing, what is unclear and three questions to ask. Free.';

export const metadata: Metadata = {
  title,
  description,
  alternates: getStaticPageAlternates(path),
  openGraph: { title, description, url: `${SITE_URL}${path}`, type: 'website', images: [DEFAULT_SHARE_IMAGE] },
};

const whatsapp = whatsAppUrl('Hello, I have an offer from a clinic in Türkiye and would like you to read it.\nThe offer: …');
const mail = `mailto:itineraryofturkiye@gmail.com?subject=${encodeURIComponent('Please read my clinic offer')}`;

const faq = [
  { q: 'Is it really free?', a: `Yes, and it commits you to nothing. We live from paid advice and trip planning. That is separate, starts at ${homeText.service.levels[0].price}, and only begins once you have agreed the fee in writing.` },
  { q: 'Does a clinic pay you?', a: 'No. We take no commission, referral payment or listing fee from any clinic. We are paid only by travellers.' },
  { q: 'Will you tell me which clinic to choose?', a: 'No. We tell you what the offer says and what it leaves out. Whether a treatment suits you is a question for a doctor who has examined you.' },
  { q: 'Will you contact the clinic?', a: 'No. We write only to you. You send the questions yourself, so the clinic’s answers reach you directly and in writing.' },
  { q: 'What should I leave out?', a: 'Medical reports, photos, passport or ID numbers and payment details. The clinic’s name, the price and what the offer includes are enough.' },
  { q: 'Can I send an offer that is not in English?', a: 'Yes. Paste it as it is, and tell us which language you would like the answer in. We reply in 20 languages.' },
];

const mark = (line: number) => <b className={page.mark} aria-label={`Line ${line}`}>{line}</b>;

export default function ClinicQuoteCheckPage() {
  return (
    <Shell live mainId="quote-check">
      <JsonLd data={[
        serviceSchema({ path, name: 'Free reading of a clinic’s written offer', serviceType: 'Written reading of a treatment offer for missing and unclear terms', audience: 'International visitors who have received an offer from a clinic in Türkiye' }),
        breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Clinic quote check', path }]),
        faqSchema(faq),
      ]} />

      <section className={page.hero} aria-labelledby="quote-check-title">
        <Image src="/images/istanbul/golden-horn-rooftops.jpg" alt="" fill priority sizes="100vw" />
        <div className={page.heroShade} />
        <div className={`${styles.wrap} ${page.heroGrid}`}>
          <div className={page.heroText}>
            <p className={styles.label}>Free clinic offer reading</p>
            <h1 id="quote-check-title">A clinic in Türkiye sent you an offer? <em>We read it for free.</em></h1>
            <p className={page.lede}>Paste it here. Within one working day a person in Istanbul writes back with what is missing, what is unclear and three questions to ask before you pay a deposit.</p>
            <ul className={page.trust}>
              <li>No clinic pays us</li>
              <li>No phone number needed</li>
              <li>A person, not a bot</li>
            </ul>
            <a className={page.down} href="#example">See a whole example first <span aria-hidden="true">↓</span></a>
          </div>
          <div id="advisor" className={page.formSide}>
            <OfferForm />
            <p className={page.other} data-wa-source="quote-check-form">
              <span>Rather not use a form?</span>
              <a href={whatsapp} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" size={18} />WhatsApp</a>
              <a href={mail}>Email</a>
            </p>
          </div>
        </div>
      </section>

      <section className={page.example} id="example" aria-labelledby="example-title">
        <div className={styles.wrap}>
          <header className={page.exampleHead}>
            <p className={styles.label}>What you get back</p>
            <h2 id="example-title">One offer, <em>read from start to finish.</em></h2>
            <p><span className={styles.sampleFlag}>Invented example</span> No real clinic or customer is behind it. Your reading follows the same three parts.</p>
          </header>

          <div className={page.exampleGrid}>
            <figure className={page.chat}>
              <figcaption>The offer, as it arrives</figcaption>
              <div className={page.bubble}>
                <p>{offerIntro}</p>
                <ol>{offerLines.map((line) => <li key={line.id}>{mark(line.id)}<span>{line.text}</span></li>)}</ol>
              </div>
            </figure>

            <article className={page.reading} aria-label="Our reading of the example offer">
              <p className={page.readingTag}>Our reading, as you would receive it</p>
              <p className={page.summary}>{summary}</p>

              <h3><span>1</span>What is missing</h3>
              <ul className={page.missing}>{missing.map((item) => <li key={item.title}><b>{item.title}</b><span>{item.text}</span></li>)}</ul>

              <h3><span>2</span>What is unclear</h3>
              <ul className={page.unclear}>{unclear.map((item) => <li key={item.line}>{mark(item.line)}<div><b>“{item.quote}”</b><span>{item.text}</span></div></li>)}</ul>

              <h3><span>3</span>What to ask in writing</h3>
              <ol className={page.questions}>{questions.map((question) => <li key={question}>{question}</li>)}</ol>
              <CopyQuestions text={questions.map((question, index) => `${index + 1}. ${question}`).join('\n')} />

              <p className={page.limit}>A reading covers the text of the offer. It does not say whether a clinic is good or whether a treatment suits you.</p>
            </article>
          </div>

          <p className={page.next}><a className={styles.button} href="#advisor">Now send us yours<span aria-hidden="true">↑</span></a></p>
        </div>
      </section>

      <section className={page.dental} aria-labelledby="dental-title">
        <div className={`${styles.wrap} ${page.dentalGrid}`}>
          <figure><Image src="/images/home/dental-veneers.jpg" alt="A dentist’s shade guide with sample teeth in different tones" fill sizes="(max-width: 980px) 100vw, 45vw" /></figure>
          <div>
            <p className={styles.label}>Is yours a dental offer?</p>
            <h2 id="dental-title">The same reading, <em>four more checks.</em></h2>
            <ul>{dentalChecks.map((item) => <li key={item.title}><b>{item.title}</b><span>{item.text}</span></li>)}</ul>
            <p className={page.guides}>Read more: <Link href="/blog/dental-warranty-turkey">dental warranties</Link>, <Link href="/blog/dental-implants-visit-1-visit-2">implants over two visits</Link></p>
          </div>
        </div>
      </section>

      <section className={page.faq} aria-labelledby="quote-faq-title">
        <div className={`${styles.wrap} ${page.faqGrid}`}>
          <div>
            <h2 id="quote-faq-title">Before you send it</h2>
            <p>Would you rather check it yourself? Start with <Link href="/services/reading-medical-quote-turkey">how to read a clinic quote</Link> and <Link href="/services/verify-turkish-doctor-license">how to check a doctor</Link>.</p>
          </div>
          <div>{faq.map((item) => <details key={item.q}><summary>{item.q}</summary><p>{item.a}</p></details>)}</div>
        </div>
      </section>

      <section className={page.close} aria-labelledby="quote-close-title">
        <div className={styles.wrap}>
          <h2 id="quote-close-title">Ask before <em>you pay.</em></h2>
          <a className={`${styles.button} ${styles.buttonLight}`} href="#advisor">Send my offer<span aria-hidden="true">↑</span></a>
        </div>
      </section>

      <OfferBar href={whatsapp} formHref="#advisor" title="Send us your offer" sub="Free, by WhatsApp or form" form="Send it with the form" close="Hide the WhatsApp bar" />
    </Shell>
  );
}
