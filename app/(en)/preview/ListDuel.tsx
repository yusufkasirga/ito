'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { SHORTLIST_EVENT } from './events';
import { homeText, type HomeText } from '@/lib/i18n/home/en';
import styles from './Preview.module.css';

export type DuelEntry = {
  id: string;
  name: string;
  kind: string;
  place: string;
  tier: string;
  checked: string;
  price: string | null;
  ask: string | null;
  checks: { id: string; label: string; question: string; status: string; statusLabel: string; note: string }[];
};
export type DuelGroup = { id: string; label: string; entries: DuelEntry[] };

const initials = (name: string) => name.replace(/^(Prof\. |Dr\. )+/, '').split(/\s+/).slice(0, 2).map((word) => word[0]).join('');

/** Two real entries of the ITO List, the same entry questions, read side by side. No scores. */
export default function ListDuel({ groups, brief = false, max = 2, t = homeText.selection, arrow = homeText.arrow, english = '' }: {
  groups: DuelGroup[]; brief?: boolean; max?: 2 | 3;
  /** Text of the short comparison on a home page in another language. The full page is English. */
  t?: HomeText['selection']; arrow?: string; english?: string;
}) {
  const [groupId, setGroupId] = useState(groups[0].id);
  const group = groups.find((item) => item.id === groupId) ?? groups[0];
  const [picked, setPicked] = useState<string[]>(group.entries.slice(0, 2).map((entry) => entry.id));

  // The full page opens on what was being compared on the home page: ?list=hair&with=id,id
  useEffect(() => {
    if (brief) return;
    const query = new URLSearchParams(window.location.search);
    const wanted = groups.find((item) => item.id === query.get('list'));
    if (!wanted) return;
    const ids = (query.get('with') ?? '').split(',').filter((id) => wanted.entries.some((entry) => entry.id === id)).slice(0, max);
    const apply = requestAnimationFrame(() => {
      setGroupId(wanted.id);
      setPicked(ids.length >= 2 ? ids : wanted.entries.slice(0, 2).map((entry) => entry.id));
    });
    return () => cancelAnimationFrame(apply);
  }, [brief, groups, max]);

  const pair = picked.map((id) => group.entries.find((entry) => entry.id === id)).filter((entry) => entry !== undefined);
  const all = pair[0]?.checks ?? [];
  const rows = brief ? all.slice(0, 2) : all;
  const full = `/the-ito-list/compare?list=${group.id}&with=${picked.join(',')}`;

  const change = (next: DuelGroup) => { setGroupId(next.id); setPicked(next.entries.slice(0, 2).map((entry) => entry.id)); };
  // A new pick replaces the one chosen longest ago, so two always stay on screen.
  // On the full page a pick toggles, up to three. Two always stay.
  const pick = (id: string) => setPicked((current) => {
    if (current.includes(id)) return !brief && current.length > 2 ? current.filter((item) => item !== id) : current;
    return current.length < max ? [...current, id] : [...current.slice(1), id];
  });
  const share = () => {
    const names = pair.map((entry) => `${entry.name} (${entry.place})`).join(', ');
    window.dispatchEvent(new CustomEvent(SHORTLIST_EVENT, { detail: `I am comparing these on the ITO List: ${names}.` }));
  };

  return (
    <div className={styles.duel} data-n={pair.length} data-brief={brief}>
      <div className={styles.duelBar}>
        <div className={styles.duelTabs} role="tablist" aria-label={t.tabsAria}>
          {groups.map((item) => (
            <button key={item.id} type="button" role="tab" aria-selected={item.id === group.id} onClick={() => change(item)}>{item.label}</button>
          ))}
        </div>
        <span className={styles.duelLive}>{t.live}</span>
      </div>

      <ul className={styles.duelPicks} aria-label={max === 3 ? `Choose two or three: ${group.label}` : t.choose.replace('{label}', group.label)}>
        {group.entries.map((entry) => (
          <li key={entry.id}>
            <button type="button" aria-pressed={picked.includes(entry.id)} onClick={() => pick(entry.id)}>
              <i className={styles.duelAvatar} aria-hidden="true">{initials(entry.name)}</i>
              <span><b>{entry.name}</b><small>{entry.place}</small></span>
            </button>
          </li>
        ))}
      </ul>

      <div className={styles.duelStage} aria-live="polite">
        <div className={styles.duelHeads}>
          {pair.map((entry) => (
            <article key={entry.id} className={`${styles.duelHead} ${styles.duelHeadPlain}`}>
              <div>
                <p className={styles.duelMark}>{entry.tier}</p>
                <h3><Link href={`/the-ito-list/${entry.id}`} prefetch={false} hrefLang={english ? 'en' : undefined}>{entry.name}</Link></h3>
                <p>{entry.kind} · {entry.place}</p>
                <p className={styles.duelDate}>{t.read.replace('{date}', entry.checked)}</p>
              </div>
            </article>
          ))}
        </div>

        <ol className={styles.duelRows}>
          {rows.map((row) => (
            <li key={row.id}>
              <p className={styles.duelQ}><b>{row.label}</b><span>{row.question}</span></p>
              <div className={styles.duelCells}>
                {pair.map((entry) => {
                  const check = entry.checks.find((item) => item.id === row.id);
                  return (
                    <div key={entry.id} className={styles.duelCell}>
                      <small className={styles.duelWho}>{entry.name}</small>
                      <span className={styles.duelStatus} data-s={check?.status ?? 'open'}>{check?.statusLabel ?? t.status.open}</span>
                      <p lang={english ? 'en' : undefined}>{check?.note}</p>
                    </div>
                  );
                })}
              </div>
            </li>
          ))}
          {brief ? null : (
            <>
          <li className={styles.duelOpen}>
            <p className={styles.duelQ}><b>Ask before you pay</b><span>The first question we would put in writing.</span></p>
            <div className={styles.duelCells}>{pair.map((entry) => <div key={entry.id} className={styles.duelCell}><small className={styles.duelWho}>{entry.name}</small><p>{entry.ask ?? 'Nothing outstanding on the entry questions.'}</p></div>)}</div>
          </li>
          {pair.some((entry) => entry.price) ? (
            <li>
              <p className={styles.duelQ}><b>Price</b><span>As the place states it. Paid to them, never to us.</span></p>
              <div className={styles.duelCells}>{pair.map((entry) => <div key={entry.id} className={styles.duelCell}><small className={styles.duelWho}>{entry.name}</small><p>{entry.price ?? 'Not published'}</p></div>)}</div>
            </li>
          ) : null}
            </>
          )}
        </ol>

        {brief ? (
          <div className={styles.duelMore}>
            <p><b>{t.moreStrong.replace('{n}', String(all.length - rows.length + 1))}</b>{t.more}{t.notesEnglish ? ` ${t.notesEnglish}` : ''}</p>
            <Link className={`${styles.button} ${styles.buttonLight}`} href={full} prefetch={false} hrefLang={english ? 'en' : undefined}>{t.open}{english ? <small className={styles.enTag} lang="en">{english}</small> : null}<span aria-hidden="true">{arrow}</span></Link>
          </div>
        ) : (
          <div className={styles.duelFoot}>
            <p>This is not a score and not a medical judgement. It records what could be confirmed, who said it, and the date we looked.</p>
            <div>
              <Link className={`${styles.button} ${styles.buttonGhost}`} href="/the-ito-list" prefetch={false}>Open the ITO List</Link>
              <a className={`${styles.button} ${styles.buttonLight}`} href="#advisor" onClick={share}>Ask an advisor about these<span aria-hidden="true">→</span></a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
