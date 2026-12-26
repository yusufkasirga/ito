'use client';

import { useState } from 'react';
import { SHORTLIST_EVENT } from './CompareTool';
import styles from './Preview.module.css';

const questions = [
  { id: 'why', ask: 'What brings you to Türkiye?', options: ['A treatment', 'A journey', 'Both'] },
  { id: 'when', ask: 'When would you travel?', options: ['Within a month', 'In one to three months', 'Later this year', 'Not sure yet'] },
  { id: 'budget', ask: 'Your budget for the whole visit?', options: ['Under $3,000', '$3,000 to $7,000', '$7,000 to $15,000', 'Above $15,000'] },
  { id: 'party', ask: 'How many of you are coming?', options: ['Just me', 'Two of us', 'Three or more'] },
] as const;

type Result = { level: string; price: string; why: string; first: string };

function fit(answers: number[]): Result {
  const [why, when, budget, party] = answers;
  const soon = when === 0;
  if (budget === 0) {
    return { level: 'Guidance', price: '$390', why: 'At this budget the best use of our time is checking your plan and quotes before you commit, while you book directly.', first: soon ? 'Send us the offers you already have today. A month is enough if we start now.' : 'Send us the offers you already have, or tell us the dates and we suggest where to begin.' };
  }
  if (budget === 1 && party < 2) {
    return { level: 'Planned', price: '$1,900', why: why === 1 ? 'A designed and reserved trip fits this budget well, with room left for the hotels and tables worth paying for.' : 'This budget covers the visit comfortably when the stay is planned around your appointment dates from the start.', first: soon ? 'Tell us your dates today. We reply within one working day with what is realistic in a month.' : 'Tell us your dates. We reply within one working day with a first outline.' };
  }
  return { level: 'Private', price: 'from $4,900', why: party === 2 ? 'With three or more travelling, one named advisor and a private driver keep the days simple for everyone.' : 'At this level it makes sense to have one person in Istanbul on your side from landing to take-off.', first: 'Ask for a 15-minute video call. You speak to the advisor who would look after you.' };
}

/** Four questions, then the level that fits and the first step, sent on with the enquiry. */
export default function FitQuiz() {
  const [answers, setAnswers] = useState<number[]>([]);
  const step = answers.length;
  const done = step === questions.length;
  const result = done ? fit(answers) : null;

  const send = () => {
    const summary = questions.map((question, index) => `${question.ask} ${question.options[answers[index]]}.`).join(' ');
    window.dispatchEvent(new CustomEvent(SHORTLIST_EVENT, { detail: `Fit check: ${summary} Suggested level: ${result!.level}.` }));
  };

  return (
    <div className={styles.quiz} aria-live="polite">
      <div className={styles.quizBar} aria-hidden="true">{questions.map((question, index) => <i key={question.id} data-done={index < step} />)}</div>
      {!done ? (
        <div className={styles.quizStep} key={step}>
          <p className={styles.quizCount}>Question {step + 1} of {questions.length}</p>
          <h3>{questions[step].ask}</h3>
          <div className={styles.quizOptions}>
            {questions[step].options.map((option, index) => (
              <button key={option} type="button" onClick={() => setAnswers([...answers, index])}>{option}</button>
            ))}
          </div>
          {step > 0 && <button type="button" className={styles.quizBack} onClick={() => setAnswers(answers.slice(0, -1))}>Back</button>}
        </div>
      ) : (
        <div className={styles.quizStep} key="result">
          <p className={styles.quizCount}>What fits you</p>
          <h3>{result!.level} <span>{result!.price}</span></h3>
          <p>{result!.why}</p>
          <p className={styles.quizFirst}><b>Your first step</b>{result!.first}</p>
          <div className={styles.quizActions}>
            <a className={`${styles.button} ${styles.buttonLight}`} href="#advisor" onClick={send}>Send this to an advisor<span aria-hidden="true">→</span></a>
            <button type="button" className={styles.quizBack} onClick={() => setAnswers([])}>Start again</button>
          </div>
        </div>
      )}
    </div>
  );
}
