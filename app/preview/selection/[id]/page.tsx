import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import AdvisorForm from '../../AdvisorForm';
import Shell from '../../Shell';
import { categories, criteria, entries, sources } from '../../data';
import styles from '../../Preview.module.css';

const guides: Record<string, { label: string; href: string }[]> = {
  clinics: [
    { label: 'How to verify a clinic in Türkiye', href: '/blog/verify-clinic-in-turkey' },
    { label: 'What to ask before paying a deposit', href: '/blog/questions-to-ask-clinic-turkey' },
    { label: 'Choosing a recovery hotel in Istanbul', href: '/blog/recovery-hotel-istanbul' },
  ],
  hotels: [
    { label: 'Where to stay in Istanbul', href: '/blog/where-to-stay-in-istanbul' },
    { label: 'Palace hotels on the Bosphorus', href: '/blog/bosphorus-palace-hotels' },
    { label: 'Choosing a recovery hotel in Istanbul', href: '/blog/recovery-hotel-istanbul' },
  ],
  restaurants: [
    { label: 'Istanbul food guide', href: '/blog/istanbul-food-guide' },
    { label: 'Meyhane etiquette for first-timers', href: '/blog/istanbul-meyhane-etiquette' },
    { label: 'Halal fine dining in Istanbul', href: '/blog/halal-fine-dining-istanbul' },
  ],
  transfers: [
    { label: 'IST or SAW: transfers and timing', href: '/blog/istanbul-airport-transfer' },
    { label: 'Taxi tips in Istanbul', href: '/blog/istanbul-taxi-tips-scams' },
    { label: 'Arriving late at night', href: '/destinations/late-night-arrival-istanbul' },
  ],
};

export function generateStaticParams() {
  return entries.map((entry) => ({ id: entry.id }));
}

export default async function ProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const entry = entries.find((item) => item.id === id);
  if (!entry) notFound();
  const category = categories.find((item) => item.id === entry.category)!;
  const rows = criteria[entry.category];
  const total = entry.scores.reduce((sum, score) => sum + score, 0);
  const strongest = rows[entry.scores.indexOf(Math.max(...entry.scores))];
  const peers = entries.filter((item) => item.category === entry.category && item.id !== entry.id).slice(0, 3);
  const nearby = entries.filter((item) => item.category !== entry.category && item.category !== 'transfers').slice(0, 3);

  return (
    <Shell>
      <section className={styles.profileTop}>
        <div className={`${styles.wrap} ${styles.profileGrid}`}>
          <div>
            <p className={styles.crumbsDark}><Link href="/preview">ITO</Link> / <Link href="/preview#selection">The Selection</Link> / <Link href="/preview/istanbul#selection">{entry.city}</Link> / {category.label}</p>
            <p className={styles.markInline}><i>{entry.mark === 'Distinguished' ? '◆◆' : '◆'}</i>ITO {entry.mark} <span className={styles.sampleFlag}>Sample data</span></p>
            <h1>{entry.name}</h1>
            <p className={styles.profileMeta}>{entry.kind} · {entry.district}, {entry.city}</p>
            <p className={styles.profileLede}>{entry.summary}</p>
            <dl className={styles.stats}>
              <div><dt>Criteria score</dt><dd>{total} / {rows.length * 5}</dd></div>
              <div><dt>Typical price</dt><dd>{entry.priceBand}</dd></div>
              <div><dt>Last verified</dt><dd>December 2026</dd></div>
            </dl>
            <p style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <a className={styles.button} href="#advisor">Ask an advisor about {entry.name}<span aria-hidden="true">→</span></a>
              <Link className={`${styles.button} ${styles.buttonGhost}`} href="/preview#selection">Compare with others</Link>
            </p>
          </div>
          <div className={styles.profileImage}><Image src={entry.image} alt="" fill priority sizes="(max-width: 980px) 100vw, 560px" /></div>
        </div>
      </section>

      <section className={styles.sectionTight}>
        <div className={`${styles.wrap} ${styles.profileBody}`}>
          <div>
            <div className={styles.evidence}>
              <div className={styles.evidenceGood}><p className={styles.label}>Strongest evidence</p><p>{strongest.label}: {entry.notes[entry.scores.indexOf(Math.max(...entry.scores))]}</p></div>
              <div className={styles.evidenceOpen}><p className={styles.label}>Clarify before you pay</p><p>{entry.openQuestion}</p></div>
            </div>

            <h2 className={styles.profileH2}>What we checked</h2>
            <ol className={styles.checks}>
              {rows.map((row, index) => (
                <li key={row.id}>
                  <div className={styles.checkHead}>
                    <strong>{row.label}</strong>
                    <span className={styles.score}><span className={styles.scoreBar}><i style={{ width: `${entry.scores[index] * 20}%` }} /></span><b>{entry.scores[index]} / 5</b></span>
                  </div>
                  <p className={styles.checkQ}>{row.question}</p>
                  <p>{entry.notes[index]}</p>
                  <p className={styles.checkSource}>Evidence: {row.evidence}</p>
                </li>
              ))}
            </ol>

            <h2 className={styles.profileH2}>Reviews, at the source</h2>
            <p className={styles.profileNote}>We do not copy reviews onto this page. Each link opens the platform where they were written, so you read them in full, with dates and replies. Where a platform offers its own widget, the live score is shown from their system.</p>
            <ul className={styles.sources}>
              {sources[entry.category].map((source) => (
                <li key={source}>
                  <div><strong>{source}</strong><span>Score and number of reviews read from {source} on the date shown.</span></div>
                  <span className={styles.sourceLink}>Open on {source} ↗</span>
                </li>
              ))}
            </ul>
            <p className={styles.profileNote}>What we look for when we read them: reports written six months or more after the visit, photos, complaints and how the {category.singular} answered them.</p>

            <h2 className={styles.profileH2}>Details</h2>
            <dl className={styles.details}>
              <div><dt>Address</dt><dd>{entry.district}, {entry.city} (full address on the live page)</dd></div>
              <div><dt>Official website</dt><dd>Link to the {category.singular}’s own site</dd></div>
              <div><dt>Languages</dt><dd>As confirmed in writing by the {category.singular}</dd></div>
              <div><dt>Our relationship</dt><dd>None. ITO receives no payment from this {category.singular}.</dd></div>
            </dl>
            <p className={styles.byline}>Researched by the ITO Editorial Team. A score records what we could verify. It is not a medical opinion or a guarantee of results.</p>
          </div>

          <aside className={styles.profileAside}>
            <div className={styles.asideBox}>
              <h3>Plan around {entry.name}</h3>
              <ul>
                {nearby.map((item) => <li key={item.id}><Link href={`/preview/selection/${item.id}`} prefetch={false}><b>{item.name}</b><span>{item.kind} · {item.district}</span></Link></li>)}
              </ul>
              <Link className={styles.textLink} href={`/preview/plan?city=istanbul${entry.category === 'clinics' ? '&days=7&purpose=treatment' : ''}`}>Build a plan →</Link>
            </div>
            <div className={styles.asideBox}>
              <h3>Other {category.label.toLowerCase()} in the Selection</h3>
              <ul>
                {peers.map((item) => <li key={item.id}><Link href={`/preview/selection/${item.id}`} prefetch={false}><b>{item.name}</b><span>{item.kind} · {item.district}</span></Link></li>)}
              </ul>
            </div>
            <div className={styles.asideBox}>
              <h3>Read before you decide</h3>
              <ul>
                {guides[entry.category].map((guide) => <li key={guide.href}><Link href={guide.href} prefetch={false}><b>{guide.label}</b></Link></li>)}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionDark}`} id="advisor" aria-labelledby="advisor-title">
        <div className={`${styles.wrap} ${styles.advisor}`}>
          <div>
            <p className={styles.label}>Talk to an advisor</p>
            <h2 id="advisor-title">Considering {entry.name}?</h2>
            <p style={{ color: 'rgb(255 255 255 / 0.8)' }}>We work for you, not for them. Tell us your dates and we will check the open questions, compare the alternatives and plan the stay around it.</p>
            <ul className={styles.advisorPoints}>
              <li>We accompany you from the first quote to the follow-up</li>
              <li>No payment from any {category.singular}, ever</li>
              <li>A clear written fee before anything is booked</li>
            </ul>
          </div>
          <AdvisorForm page={`/preview/selection/${entry.id}`} context={`Profile viewed: ${entry.name} (${entry.kind}, ${entry.district}).`} />
        </div>
      </section>
    </Shell>
  );
}
