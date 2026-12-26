'use client';

import Image from 'next/image';
import Link from 'next/link';
import { createContext, useContext, useState, useSyncExternalStore, type ReactNode } from 'react';
import LeadForm, { type LeadTripSelection } from '@/app/(en)/components/LeadForm';
import { TRIP_STYLES, type TripStyle } from '@/lib/lead-form.mjs';
import HomeArrow from './HomeArrow';
import HomeSectionLink from './HomeSectionLink';
import { journeyExamples } from './home-journey-examples';
import styles from './HomeJourneyFlow.module.css';

const privateTrip = [{ value: 'Tourism', label: 'Private journey planning' }];
const journeyAnchor = 'sample-itinerary';
const journeyChange = 'ito:journey-change';

function journeyHref(style: TripStyle) {
  return '/?journey=' + style + '#' + journeyAnchor;
}

function defaultJourney(): TripStyle {
  return 'culture';
}

function currentJourney(): TripStyle {
  const value = new URLSearchParams(window.location.search).get('journey');
  return TRIP_STYLES.find((option) => option === value) ?? defaultJourney();
}

function subscribeToJourney(onChange: () => void) {
  window.addEventListener('popstate', onChange);
  window.addEventListener(journeyChange, onChange);
  return () => {
    window.removeEventListener('popstate', onChange);
    window.removeEventListener(journeyChange, onChange);
  };
}

type JourneyFlow = {
  style: TripStyle;
  selectStyle: (style: TripStyle, jumpToExample?: boolean) => void;
  selection: LeadTripSelection | undefined;
  planSelectedExample: () => void;
};

const JourneyContext = createContext<JourneyFlow | null>(null);

export function HomeJourneyFlow({ children }: { children: ReactNode }) {
  const style = useSyncExternalStore(subscribeToJourney, currentJourney, defaultJourney);
  const [selection, setSelection] = useState<LeadTripSelection>();

  function selectStyle(nextStyle: TripStyle, jumpToExample = false) {
    const url = new URL(window.location.href);
    url.searchParams.set('journey', nextStyle);
    if (jumpToExample) url.hash = journeyAnchor;

    if (url.href !== window.location.href) {
      if (jumpToExample) window.history.pushState(null, '', url);
      else window.history.replaceState(null, '', url);
      window.dispatchEvent(new Event(journeyChange));
    }

    if (jumpToExample) {
      const target = document.getElementById(journeyAnchor);
      target?.focus({ preventScroll: true });
      target?.scrollIntoView({ block: 'start' });
    }
  }

  function planSelectedExample() {
    setSelection((previous) => ({
      revision: (previous?.revision ?? 0) + 1,
      style,
      sample: journeyExamples[style].sample,
    }));
  }

  return (
    <JourneyContext.Provider value={{ style, selectStyle, selection, planSelectedExample }}>
      {children}
    </JourneyContext.Provider>
  );
}

export function useHomeJourney() {
  const journey = useContext(JourneyContext);
  if (!journey) throw new Error('Home journey controls must be inside HomeJourneyFlow.');
  return journey;
}

export function HomeJourneyStyleLink({ style, className, children }: { style: TripStyle; className?: string; children: ReactNode }) {
  const { selectStyle } = useHomeJourney();
  return (
    <a
      href={journeyHref(style)}
      className={className}
      onClick={(event) => {
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        selectStyle(style, true);
      }}
    >
      {children}
    </a>
  );
}

export function HomeJourneyForm() {
  const { selection } = useHomeJourney();
  return <LeadForm appearance="light" initialInterest="Tourism" interestOptions={privateTrip} tripSelection={selection} />;
}

function HomeJourneyShare({ style }: { style: TripStyle }) {
  const [result, setResult] = useState<{ url: string; copied: boolean }>();

  async function copyLink() {
    const url = new URL(journeyHref(style), window.location.origin).href;
    try {
      await navigator.clipboard.writeText(url);
      setResult({ url, copied: true });
    } catch {
      setResult({ url, copied: false });
    }
  }

  return (
    <div className={styles.share}>
      <button type="button" onClick={copyLink}>Copy route link</button>
      <span role="status">{result && (result.copied ? 'Link copied' : 'Select and copy the link below.')}</span>
      {result && !result.copied && (
        <label className={styles.shareFallback}>
          Route link
          <input value={result.url} readOnly onFocus={(event) => event.currentTarget.select()} />
        </label>
      )}
    </div>
  );
}

export function HomeJourneyExamples({ cultureStory, buttonClass, linkClass }: {
  cultureStory: ReactNode;
  buttonClass: string;
  linkClass: string;
}) {
  const { style, selectStyle, planSelectedExample } = useHomeJourney();
  const example = journeyExamples[style];
  const facts = (
    <dl className={styles.facts}>
      <div><dt>Duration</dt><dd>{example.duration}</dd></div>
      <div><dt>Who it’s for</dt><dd>{example.audience}</dd></div>
      <div><dt>Focus</dt><dd>{example.focus}</dd></div>
      <div><dt>Pace</dt><dd>{example.pace}</dd></div>
    </dl>
  );
  const response = (
    <dl className={styles.response}>
      <div><dt>Example brief</dt><dd>{example.brief}</dd></div>
      <div><dt>How we’d shape it</dt><dd>{example.decision}</dd></div>
    </dl>
  );

  return (
    <>
      <div className={styles.choices} role="group" aria-label="Choose a sample journey">
        {TRIP_STYLES.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => selectStyle(option)}
            aria-pressed={option === style}
            aria-controls="selected-journey-details"
          >
            {journeyExamples[option].label}
          </button>
        ))}
      </div>

      <span className={styles.visuallyHidden} role="status">{example.title}</span>

      <div id="selected-journey-details">
        <div className={styles.titleRow}>
          <h3 className={styles.title}>{example.title}</h3>
          <HomeJourneyShare key={style} style={style} />
        </div>
        {example.story === 'istanbul' ? (
          <>
            <div className={styles.overview}>{facts}{response}</div>
            {cultureStory}
          </>
        ) : (
          <div className={styles.story}>
            <div>
              <figure className={styles.photo}>
                <Image src={example.photo.src} alt={example.photo.alt} fill sizes="(max-width: 720px) calc(100vw - 36px), (max-width: 1476px) 53vw, 735px" />
                <figcaption>
                  <span>{example.photo.caption}</span>
                  {example.photo.credit && (
                    <small>
                      <a href={example.photo.credit.source}>{example.photo.credit.name}</a> · <a href={example.photo.credit.license}>CC BY-SA 4.0</a> · Resized
                    </small>
                  )}
                </figcaption>
              </figure>
              {facts}
            </div>
            <div>
              {response}
              <ol className={styles.days} role="list">
                {example.days.map((day, index) => (
                  <li key={day.title}>
                    <span>Day {index + 1}</span>
                    <h4>{day.title}</h4>
                    <p>{day.plan}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        )}

        <div className={styles.actions} id="your-journey">
          <HomeSectionLink className={buttonClass} targetId="trip-enquiry" onNavigate={planSelectedExample}>
            Plan a trip like this<span aria-hidden="true"><HomeArrow /></span>
          </HomeSectionLink>
          <Link className={linkClass} href={example.guide.href} prefetch={false}>
            {example.guide.label}<span aria-hidden="true"><HomeArrow /></span>
          </Link>
        </div>
      </div>
    </>
  );
}
