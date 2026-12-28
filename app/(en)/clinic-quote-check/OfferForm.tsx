'use client';

import Link from 'next/link';
import { useEffect, useId, useRef, useState } from 'react';
import { track } from '@vercel/analytics';
import { pushDataLayer } from '@/lib/gtm';
import { NOTE_LIMIT, sendLead } from '@/lib/lead-form.mjs';
import styles from '@/app/(en)/preview/Preview.module.css';
import page from './QuoteCheck.module.css';

const EMAIL = 'itineraryofturkiye@gmail.com';
// 'Quote review request' files the enquiry under "quote" in the weekly report (lib/lead-report.mjs).
const HEAD = 'Quote review request. Travel date not asked.\n\n';
const OFFER_LIMIT = NOTE_LIMIT - HEAD.length;

/** Three fields only: the offer, a name and an email. Recorded through the site's existing intake. */
export default function OfferForm() {
  const id = useId();
  const [offer, setOffer] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState('');
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'failed'>('idle');
  const [error, setError] = useState<{ field: 'offer' | 'name' | 'email'; text: string } | null>(null);
  const requestId = useRef<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);

  // The answer is much shorter than the form; on a phone it would end up behind the header.
  useEffect(() => { if (state === 'done') doneRef.current?.scrollIntoView({ block: 'center' }); }, [state]);

  function check() {
    const length = offer.trim().length;
    if (!length) return { field: 'offer', text: 'Please paste the offer first.' } as const;
    if (length > OFFER_LIMIT) return { field: 'offer', text: `This offer is longer than the form takes (${length.toLocaleString('en')} of ${OFFER_LIMIT.toLocaleString('en')} characters). Please shorten it, or email it to ${EMAIL}.` } as const;
    if (!name.trim()) return { field: 'name', text: 'Please add your name.' } as const;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return { field: 'email', text: 'Please add a valid email. Our reading goes there.' } as const;
    return null;
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (state === 'sending') return;
    const problem = check();
    setError(problem);
    if (problem) {
      setState('idle');
      formRef.current?.querySelector<HTMLElement>(`[name="${problem.field}"]`)?.focus();
      return;
    }
    setState('sending');
    requestId.current ??= crypto.randomUUID();
    // Text copied out of a chat or a PDF can carry control characters that the intake refuses.
    const text = [...offer.trim()].filter((character) => character === '\n' || character === '\t' || !/\p{Cc}/u.test(character)).join('');
    try {
      await sendLead(
        // The intake expects a travel time; this form does not ask, and the note says so.
        { interest: 'Tourism', country: '', timeline: 'Exploratory only', contact: 'Email', name, email, phone: '', tripNote: `${HEAD}${text}` },
        { requestId: requestId.current, page: '/clinic-quote-check', website, locale: 'en' },
      );
      setState('done');
    } catch {
      setState('failed');
      return;
    }
    try {
      track('lead_submit', { source: 'offer_form', result: 'recorded', locale: 'en', path: window.location.pathname });
      pushDataLayer('generate_lead', { form_source: 'offer_form', locale: 'en' });
    } catch {
      // Analytics availability must not change a confirmed intake result.
    }
  }

  if (state === 'done') {
    return (
      <div className={`${styles.form} ${styles.formDone}`} role="status" ref={doneRef}>
        <h2>Thank you, {name.trim().split(' ')[0]}.</h2>
        <p>Your offer is with our team in Istanbul. A person will write to {email.trim()} within one working day. Until then, we suggest you do not pay a deposit.</p>
      </div>
    );
  }

  const invalid = (field: string) => error?.field === field ? { 'aria-invalid': true, 'aria-describedby': `${id}-error` } : {};
  return (
    <form className={styles.form} onSubmit={submit} noValidate ref={formRef} aria-labelledby={`${id}-title`}>
      <p className={styles.formTitle} id={`${id}-title`}>Send the offer you received</p>
      <p className={styles.formSub}>Free. A written reading within one working day.</p>
      <p className={styles.field}>
        <label className={styles.fieldLabel} htmlFor={`${id}-offer`}>The clinic&apos;s offer</label>
        <textarea className={`${styles.textarea} ${page.offerInput}`} id={`${id}-offer`} name="offer" rows={6} value={offer} onChange={(event) => setOffer(event.target.value)}
          placeholder="Paste the message here: the price, what it says is included, the deposit…" required {...invalid('offer')} />
      </p>
      <div className={styles.formRow}>
        <p className={styles.field}>
          <label className={styles.fieldLabel} htmlFor={`${id}-name`}>Your name</label>
          <input className={styles.input} id={`${id}-name`} name="name" value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" maxLength={150} required {...invalid('name')} />
        </p>
        <p className={styles.field}>
          <label className={styles.fieldLabel} htmlFor={`${id}-email`}>Email</label>
          <input className={styles.input} id={`${id}-email`} name="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" maxLength={254} required {...invalid('email')} />
        </p>
      </div>
      <input className={styles.hp} tabIndex={-1} autoComplete="off" aria-hidden="true" value={website} onChange={(event) => setWebsite(event.target.value)} name="website" />
      {error && <p className={styles.formError} id={`${id}-error`} role="alert">{error.text}</p>}
      {state === 'failed' && <p className={styles.formError} role="alert">We could not send this just now. Please try again in a moment, or email it to {EMAIL}.</p>}
      <button className={`${styles.button} ${page.submit}`} type="submit" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Read my offer'}<span aria-hidden="true">→</span></button>
      <p className={styles.formNote}>Please leave out medical reports, photos and ID numbers. We use the text only to answer you. <Link href="/privacy" prefetch={false}>Privacy</Link></p>
    </form>
  );
}
