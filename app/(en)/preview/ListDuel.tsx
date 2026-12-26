'use client';

import Link from 'next/link';
import { useState } from 'react';
import { SHORTLIST_EVENT } from './CompareTool';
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
export default function ListDuel({ groups }: { groups: DuelGroup[] }) {
  const [groupId, setGroupId] = useState(groups[0].id);
  const group = groups.find((item) => item.id === groupId) ?? groups[0];
  const [picked, setPicked] = useState<string[]>(group.entries.slice(0, 2).map((entry) => entry.id));
  const pair = picked.map((id) => group.entries.find((entry) => entry.id === id)).filter((entry) => entry !== undefined);
  const rows = pair[0]?.checks ?? [];

  const change = (next: DuelGroup) => { setGroupId(next.id); setPicked(next.entries.slice(0, 2).map((entry) => entry.id)); };
  // A new pick replaces the one chosen longest ago, so two always stay on screen.
  const pick = (id: string) => setPicked((current) => (current.includes(id) ? current : [current[1], id]));
  const share = () => {
    const names = pair.map((entry) => `${entry.name} (${entry.place})`).join(', ');
    window.dispatchEvent(new CustomEvent(SHORTLIST_EVENT, { detail: `I am comparing these on the ITO List: ${names}.` }));
  };

  return (
    <div className={styles.duel}>
      <div className={styles.duelBar}>
        <div className={styles.duelTabs} role="tablist" aria-label="List categories">
          {groups.map((item) => (
            <button key={item.id} type="button" role="tab" aria-selected={item.id === group.id} onClick={() => change(item)}>{item.label}</button>
          ))}
        </div>
        <span className={styles.duelLive}>Real entries, read from public records</span>
      </div>

      <ul className={styles.duelPicks} aria-label={`Choose two: ${group.label}`}>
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
                <h3><Link href={`/the-ito-list/${entry.id}`} prefetch={false}>{entry.name}</Link></h3>
                <p>{entry.kind} · {entry.place}</p>
                <p className={styles.duelDate}>Record read {entry.checked}</p>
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
                      <span className={styles.duelStatus} data-s={check?.status ?? 'open'}>{check?.statusLabel ?? 'Not confirmed yet'}</span>
                      <p>{check?.note}</p>
                    </div>
                  );
                })}
              </div>
            </li>
          ))}
          <li className={styles.duelOpen}>
            <p className={styles.duelQ}><b>Ask before you pay</b><span>The first question we would put in writing.</span></p>
            <div className={styles.duelCells}>{pair.map((entry) => <div key={entry.id} className={styles.duelCell}><p>{entry.ask ?? 'Nothing outstanding on the entry questions.'}</p></div>)}</div>
          </li>
          {pair.some((entry) => entry.price) ? (
            <li>
              <p className={styles.duelQ}><b>Price</b><span>As the place states it. Paid to them, never to us.</span></p>
              <div className={styles.duelCells}>{pair.map((entry) => <div key={entry.id} className={styles.duelCell}><p>{entry.price ?? 'Not published'}</p></div>)}</div>
            </li>
          ) : null}
        </ol>

        <div className={styles.duelFoot}>
          <p>This is not a score and not a medical judgement. It records what could be confirmed, who said it, and the date we looked.</p>
          <div>
            <Link className={`${styles.button} ${styles.buttonGhost}`} href="/the-ito-list" prefetch={false}>Open the ITO List</Link>
            <a className={`${styles.button} ${styles.buttonLight}`} href="#advisor" onClick={share}>Ask an advisor about these<span aria-hidden="true">→</span></a>
          </div>
        </div>
      </div>
    </div>
  );
}
