'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { track } from '@vercel/analytics';
import { pushDataLayer } from '@/lib/gtm';
import { LEAD_TIMELINES, sendLead } from '@/lib/lead-form.mjs';
import { SHORTLIST_EVENT } from './events';
import { homeText, type HomeText } from '@/lib/i18n/home/en';
import styles from './Preview.module.css';

// What the team reads in the enquiry stays English; the visitor sees the words of the page.
const needs = homeText.form.needs;
const levels = [...homeText.service.levels.map((item) => item.name), homeText.form.unsure];
const NOTE_LIMIT = 800;

type Props = {
  /** Text the page already knows, such as a generated plan. */
  context?: string;
  page: string;
  submitLabel?: string;
  /** A shorter form for the card beside a page's hero. */
  compact?: boolean;
  title?: string;
  /** The line under the title. */
  sub?: string;
  noteLabel?: string;
  noteRows?: number;
  noteMax?: number;
  /** Whether a shortlist or quiz result picked elsewhere on the page is added to the note. */
  listen?: boolean;
  /** Text of the form in another language, with the names of the three levels. */
  text?: { form: HomeText['form']; levels: string[]; arrow: string };
  locale?: string;
};

/**
 * One-screen enquiry. It records through the site's existing intake, so the
 * team receives the same email and panel record as for the full form.
 */
export default function AdvisorForm({ context = '', page, submitLabel, compact = false, title, sub, noteLabel, noteRows, noteMax = 500, listen = true, text, locale = 'en' }: Props) {
  const t = text?.form ?? homeText.form;
  const arrow = text?.arrow ?? homeText.arrow;
  const levelNames = [...(text?.levels ?? homeText.service.levels.map((item) => item.name)), t.unsure];
  const id = useId();
  const [need, setNeed] = useState<string>(needs[0]);
  const [level, setLevel] = useState<string>(levels[3]);
  const [timeline, setTimeline] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [note, setNote] = useState('');
  const [website, setWebsite] = useState('');
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'invalid' | 'failed'>('idle');
  const requestId = useRef<string | null>(null);

  useEffect(() => {
    if (!listen) return;
    const onShortlist = (event: Event) => {
      const text = (event as CustomEvent<string>).detail;
      setNote((current) => (current.includes(text) ? current : `${text}${current ? `\n${current}` : ''}`));
      setNeed(needs[1]);
    };
    window.addEventListener(SHORTLIST_EVENT, onShortlist);
    return () => window.removeEventListener(SHORTLIST_EVENT, onShortlist);
  }, [listen]);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (state === 'sending') return;
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || !timeline) { setState('invalid'); return; }
    setState('sending');
    requestId.current ??= crypto.randomUUID();
    const tripNote = [`Need: ${need}. Service level: ${level}.`, note.trim(), context].filter(Boolean).join('\n').slice(0, NOTE_LIMIT);
    try {
      await sendLead(
        { interest: 'Tourism', country: '', timeline, contact: 'Email', name, email, phone, tripNote },
        { requestId: requestId.current, page, website, locale },
      );
      setState('done');
    } catch {
      setState('failed');
      return;
    }
    // The same two events as the full form (LeadForm), so every recorded enquiry is counted.
    try {
      track('lead_submit', { source: 'advisor_form', result: 'recorded', locale, path: window.location.pathname });
      pushDataLayer('generate_lead', { form_source: 'advisor_form', locale });
    } catch {
      // Analytics availability must not change a confirmed intake result.
    }
  }

  if (state === 'done') {
    return (
      <div className={`${styles.form} ${styles.formDone}`} role="status">
        <h3>{t.thanks.replace('{name}', name.trim().split(' ')[0])}</h3>
        <p>{t.done.replace('{email}', email.trim())}</p>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={submit} noValidate>
      {title && <><p className={styles.formTitle}>{title}</p><p className={styles.formSub}>{sub ?? t.sub}</p></>}
      <fieldset className={styles.field}>
        <legend>{t.need}</legend>
        <div className={styles.chips}>
          {needs.map((item, index) => <button key={item} type="button" className={styles.chip} aria-pressed={need === item} onClick={() => setNeed(item)}>{t.needs[index]}</button>)}
        </div>
      </fieldset>
      {!compact && (
        <fieldset className={styles.field}>
          <legend>{t.level}</legend>
          <div className={styles.chips}>
            {levels.map((item, index) => <button key={item} type="button" className={styles.chip} aria-pressed={level === item} onClick={() => setLevel(item)}>{levelNames[index]}</button>)}
          </div>
        </fieldset>
      )}
      <div className={styles.formRow}>
        <p className={styles.field}>
          <label className={styles.fieldLabel} htmlFor={`${id}-name`}>{t.name}</label>
          <input className={styles.input} id={`${id}-name`} value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" maxLength={150} required />
        </p>
        <p className={styles.field}>
          <label className={styles.fieldLabel} htmlFor={`${id}-when`}>{t.when}</label>
          <select className={styles.select} id={`${id}-when`} value={timeline} onChange={(event) => setTimeline(event.target.value)} required>
            <option value="">{t.choose}</option>
            {LEAD_TIMELINES.map((item, index) => <option key={item} value={item}>{t.timelines[index]}</option>)}
          </select>
        </p>
      </div>
      <div className={styles.formRow}>
        <p className={styles.field}>
          <label className={styles.fieldLabel} htmlFor={`${id}-email`}>{t.email}</label>
          <input className={styles.input} id={`${id}-email`} type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" maxLength={254} required />
        </p>
        {!compact && (
        <p className={styles.field}>
          <label className={styles.fieldLabel} htmlFor={`${id}-phone`}>{t.phone}</label>
          <input className={styles.input} id={`${id}-phone`} type="tel" value={phone} onChange={(event) => setPhone(event.target.value)} autoComplete="tel" maxLength={40} placeholder={t.phonePlaceholder} dir="ltr" />
        </p>
        )}
      </div>
      <p className={styles.field}>
        <label className={styles.fieldLabel} htmlFor={`${id}-note`}>{noteLabel ?? t.note}</label>
        <textarea className={styles.textarea} rows={noteRows ?? (compact ? 2 : 4)} id={`${id}-note`} value={note} onChange={(event) => setNote(event.target.value)} maxLength={noteMax} />
      </p>
      <input className={styles.hp} tabIndex={-1} autoComplete="off" aria-hidden="true" value={website} onChange={(event) => setWebsite(event.target.value)} name="website" />
      {state === 'invalid' && <p className={styles.formError} role="alert">{t.invalid}</p>}
      {state === 'failed' && <p className={styles.formError} role="alert">{t.failed}</p>}
      <button className={styles.button} type="submit" disabled={state === 'sending'}>{state === 'sending' ? t.sending : submitLabel ?? t.submit}<span aria-hidden="true">{arrow}</span></button>
      <p className={styles.formNote}>{t.foot}</p>
    </form>
  );
}
