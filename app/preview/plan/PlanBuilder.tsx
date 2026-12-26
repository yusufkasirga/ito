'use client';

import Link from 'next/link';
import { useState } from 'react';
import AdvisorForm from '../AdvisorForm';
import styles from '../Preview.module.css';
import { buildPlan, cityPlans, interests, treatments, type CityId, type Interest, type Pace, type Purpose, type Treatment } from './plan-data';

const cityIds = Object.keys(cityPlans) as CityId[];
const paces: { id: Pace; label: string }[] = [{ id: 'easy', label: 'Easy' }, { id: 'balanced', label: 'Balanced' }, { id: 'full', label: 'Full days' }];

type Initial = { city?: string; days?: string; purpose?: string };

/** Builds a day-by-day plan in the browser and offers to send it to an advisor. */
export default function PlanBuilder({ initial }: { initial: Initial }) {
  const [purpose, setPurpose] = useState<Purpose>(initial.purpose === 'treatment' ? 'treatment' : 'holiday');
  const [treatment, setTreatment] = useState<Treatment>('hair');
  const [city, setCity] = useState<CityId>(cityIds.includes(initial.city as CityId) ? initial.city as CityId : 'istanbul');
  const [second, setSecond] = useState<CityId | ''>('');
  const [days, setDays] = useState(Math.min(14, Math.max(3, Number(initial.days) || 5)));
  const [pace, setPace] = useState<Pace>('balanced');
  const [picked, setPicked] = useState<Interest[]>(['culture', 'food']);

  const care = treatments.find((item) => item.id === treatment)!;
  const minDays = purpose === 'treatment' ? care.minDays : 3;
  const length = Math.max(days, minDays);
  const stop = purpose === 'holiday' && length >= 6 ? second : '';
  const plan = buildPlan({ city, second: stop, days: length, purpose, treatment, pace, picked });
  const place = cityPlans[city];
  const title = `${length} days in ${place.name}${stop && stop !== city ? ` and ${cityPlans[stop].name}` : ''}`;
  const summary = `Plan: ${title}; ${purpose === 'treatment' ? care.label : 'holiday'}; pace ${pace}; interests ${picked.join(', ') || 'none'}. Days: ${plan.map((day, index) => `${index + 1} ${day.title}`).join(' | ')}`;

  const toggle = (id: Interest) => setPicked((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);

  return (
    <div className={styles.builder}>
      <form className={styles.panel} onSubmit={(event) => event.preventDefault()} aria-label="Plan options">
        <fieldset className={styles.field}>
          <legend>What is the trip for?</legend>
          <div className={styles.chips}>
            <button type="button" className={styles.chip} aria-pressed={purpose === 'holiday'} onClick={() => setPurpose('holiday')}>A holiday</button>
            <button type="button" className={styles.chip} aria-pressed={purpose === 'treatment'} onClick={() => setPurpose('treatment')}>Treatment and a stay</button>
          </div>
        </fieldset>
        {purpose === 'treatment' && (
          <p className={styles.field}>
            <label className={styles.fieldLabel} htmlFor="plan-treatment">Treatment</label>
            <select className={styles.select} id="plan-treatment" value={treatment} onChange={(event) => setTreatment(event.target.value as Treatment)}>
              {treatments.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
            </select>
          </p>
        )}
        <p className={styles.field}>
          <label className={styles.fieldLabel} htmlFor="plan-city">Where</label>
          <select className={styles.select} id="plan-city" value={city} onChange={(event) => setCity(event.target.value as CityId)}>
            {cityIds.map((id) => <option key={id} value={id}>{cityPlans[id].name}</option>)}
          </select>
        </p>
        <p className={styles.field}>
          <label className={styles.fieldLabel} htmlFor="plan-days">Days: {length}</label>
          <input className={styles.range} id="plan-days" type="range" min={minDays} max={14} value={length} onChange={(event) => setDays(Number(event.target.value))} />
        </p>
        {purpose === 'holiday' && length >= 6 && (
          <p className={styles.field}>
            <label className={styles.fieldLabel} htmlFor="plan-second">Add a second stop</label>
            <select className={styles.select} id="plan-second" value={second} onChange={(event) => setSecond(event.target.value as CityId | '')}>
              <option value="">Stay in one place</option>
              {cityIds.filter((id) => id !== city).map((id) => <option key={id} value={id}>{cityPlans[id].name}</option>)}
            </select>
          </p>
        )}
        <fieldset className={styles.field}>
          <legend>Pace</legend>
          <div className={styles.chips}>
            {paces.map((item) => <button key={item.id} type="button" className={styles.chip} aria-pressed={pace === item.id} onClick={() => setPace(item.id)}>{item.label}</button>)}
          </div>
        </fieldset>
        <fieldset className={styles.field} style={{ marginBottom: 0 }}>
          <legend>What you enjoy</legend>
          <div className={styles.chips}>
            {interests.map((item) => <button key={item.id} type="button" className={styles.chip} aria-pressed={picked.includes(item.id)} onClick={() => toggle(item.id)}>{item.label}</button>)}
          </div>
        </fieldset>
      </form>

      <div aria-live="polite">
        <div className={styles.planHead}>
          <div>
            <p className={styles.label}>Your draft plan</p>
            <h2>{title}</h2>
          </div>
          <button type="button" className={`${styles.button} ${styles.buttonGhost}`} onClick={() => window.print()}>Print or save</button>
        </div>
        <p className={styles.caution} style={{ margin: '0 0 18px' }}>{place.base} {place.arrive} <Link className={styles.textLink} href={place.guide.href} prefetch={false}>{place.guide.label}</Link></p>

        {plan.map((day, index) => (
          <article key={`${index}-${day.title}`} className={`${styles.day} ${day.kind === 'care' ? styles.dayCare : ''} ${day.kind === 'move' ? styles.dayMove : ''}`}>
            <p className={styles.dayNo}>Day<b>{index + 1}</b></p>
            <div>
              <h3>{day.title}</h3>
              <p className={styles.dayArea}>{day.area}</p>
              <ul className={styles.slots}>
                <li><b>Morning</b><span>{day.morning}</span></li>
                <li><b>Afternoon</b><span>{day.afternoon}</span></li>
                <li><b>Evening</b><span>{day.evening}</span></li>
              </ul>
              <p className={styles.dayWhy}><strong>Why this way: </strong>{day.why}{day.guide && <> <Link className={styles.textLink} href={day.guide.href} prefetch={false}>{day.guide.label}</Link></>}</p>
            </div>
          </article>
        ))}

        {purpose === 'treatment' && (
          <p className={styles.caution}>Clinic days are a typical pattern, not medical advice. Your doctor’s schedule and instructions replace them. <Link className={styles.textLink} href={care.guide.href} prefetch={false}>{care.guide.label}</Link></p>
        )}

        <section className={styles.adds} aria-labelledby="adds-title">
          <h3 id="adds-title">What an advisor adds to this draft</h3>
          <ul>
            <li>The right hotel from the Selection for these days</li>
            <li>Tables booked where residents eat, at the right hour</li>
            <li>Drivers, boats and guides we have used ourselves</li>
            <li>Clinic appointments checked against the plan</li>
            <li>Opening days, closures and holidays for your dates</li>
            <li>One person to message while you are here</li>
          </ul>
          <AdvisorForm page="/preview/plan" context={summary} submitLabel="Send this plan to an advisor" />
        </section>
      </div>
    </div>
  );
}
