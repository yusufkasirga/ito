'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { LEAD_TIMELINES, sendLead } from '@/lib/lead-form.mjs';
import { SHORTLIST_EVENT } from './CompareTool';
import styles from './Preview.module.css';

const needs = ['A trip', 'Treatment and a stay', 'Both'] as const;
const levels = ['Guidance', 'Planned', 'Private', 'Not sure yet'] as const;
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
};

/**
 * One-screen enquiry. It records through the site's existing intake, so the
 * team receives the same email and panel record as for the full form.
 */
export default function AdvisorForm({ context = '', page, submitLabel = 'Send to an advisor', compact = false, title, sub = 'Free first reply from a person in Istanbul, within one working day.', noteLabel = 'Anything we should know', noteRows, noteMax = 500, listen = true }: Props) {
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
        { requestId: requestId.current, page, website },
      );
      setState('done');
    } catch {
      setState('failed');
    }
  }

  if (state === 'done') {
    return (
      <div className={`${styles.form} ${styles.formDone}`} role="status">
        <h3>Thank you, {name.trim().split(' ')[0]}.</h3>
        <p>Your message is with our team in Istanbul. A person will reply to {email.trim()} within one working day.</p>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={submit} noValidate>
      {title && <><p className={styles.formTitle}>{title}</p><p className={styles.formSub}>{sub}</p></>}
      <fieldset className={styles.field}>
        <legend>What are you planning?</legend>
        <div className={styles.chips}>
          {needs.map((item) => <button key={item} type="button" className={styles.chip} aria-pressed={need === item} onClick={() => setNeed(item)}>{item}</button>)}
        </div>
      </fieldset>
      {!compact && (
        <fieldset className={styles.field}>
          <legend>How much should we take care of?</legend>
          <div className={styles.chips}>
            {levels.map((item) => <button key={item} type="button" className={styles.chip} aria-pressed={level === item} onClick={() => setLevel(item)}>{item}</button>)}
          </div>
        </fieldset>
      )}
      <div className={styles.formRow}>
        <p className={styles.field}>
          <label className={styles.fieldLabel} htmlFor={`${id}-name`}>Your name</label>
          <input className={styles.input} id={`${id}-name`} value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" maxLength={150} required />
        </p>
        <p className={styles.field}>
          <label className={styles.fieldLabel} htmlFor={`${id}-when`}>When would you travel?</label>
          <select className={styles.select} id={`${id}-when`} value={timeline} onChange={(event) => setTimeline(event.target.value)} required>
            <option value="">Choose</option>
            {LEAD_TIMELINES.map((item) => <option key={item}>{item}</option>)}
          </select>
        </p>
      </div>
      <div className={styles.formRow}>
        <p className={styles.field}>
          <label className={styles.fieldLabel} htmlFor={`${id}-email`}>Email</label>
          <input className={styles.input} id={`${id}-email`} type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" maxLength={254} required />
        </p>
        {!compact && (
        <p className={styles.field}>
          <label className={styles.fieldLabel} htmlFor={`${id}-phone`}>WhatsApp (optional)</label>
          <input className={styles.input} id={`${id}-phone`} type="tel" value={phone} onChange={(event) => setPhone(event.target.value)} autoComplete="tel" maxLength={40} placeholder="+44 …" />
        </p>
        )}
      </div>
      <p className={styles.field}>
        <label className={styles.fieldLabel} htmlFor={`${id}-note`}>{noteLabel}</label>
        <textarea className={styles.textarea} rows={noteRows ?? (compact ? 2 : 4)} id={`${id}-note`} value={note} onChange={(event) => setNote(event.target.value)} maxLength={noteMax} />
      </p>
      <input className={styles.hp} tabIndex={-1} autoComplete="off" aria-hidden="true" value={website} onChange={(event) => setWebsite(event.target.value)} name="website" />
      {state === 'invalid' && <p className={styles.formError} role="alert">Please add your name, a valid email and when you would travel.</p>}
      {state === 'failed' && <p className={styles.formError} role="alert">We could not send this just now. Please try again in a moment.</p>}
      <button className={styles.button} type="submit" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : submitLabel}<span aria-hidden="true">→</span></button>
      <p className={styles.formNote}>A person in Istanbul reads every message. We are paid only by you, never by a clinic, hotel or restaurant.</p>
    </form>
  );
}
