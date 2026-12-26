'use client';

import { useState } from 'react';
import { SHORTLIST_EVENT } from './events';
import { homeText, type HomeText } from '@/lib/i18n/home/en';
import styles from './Preview.module.css';

const ids = ['why', 'when', 'budget', 'party'];
// The note that travels with the enquiry is always English, whatever language the page speaks.
const english = homeText.fit.questions;

type Text = Pick<HomeText, 'fit'> & { levels: HomeText['service']['levels'] };
type Result = { level: number; why: string; first: string };

function fit(answers: number[], t: HomeText['fit']): Result {
  const [why, when, budget, party] = answers;
  const soon = when === 0;
  if (budget === 0) return { level: 0, why: t.why.guidance, first: soon ? t.step.guidanceSoon : t.step.guidance };
  if (budget === 1 && party < 2) return { level: 1, why: why === 1 ? t.why.plannedJourney : t.why.planned, first: soon ? t.step.plannedSoon : t.step.planned };
  return { level: 2, why: party === 2 ? t.why.privateGroup : t.why.private, first: t.step.private };
}

/** Four questions, then the level that fits and the first step, sent on with the enquiry. */
export default function FitQuiz({ text, arrow = homeText.arrow }: { text?: Text; arrow?: string }) {
  const t = text?.fit ?? homeText.fit;
  const levels = text?.levels ?? homeText.service.levels;
  const questions = t.questions;
  const [answers, setAnswers] = useState<number[]>([]);
  const step = answers.length;
  const done = step === questions.length;
  const result = done ? fit(answers, t) : null;

  const send = () => {
    const summary = english.map((question, index) => `${question.ask} ${question.options[answers[index]]}.`).join(' ');
    window.dispatchEvent(new CustomEvent(SHORTLIST_EVENT, { detail: `Fit check: ${summary} Suggested level: ${homeText.service.levels[result!.level].name}.` }));
  };

  return (
    <div className={styles.quiz} aria-live="polite">
      <div className={styles.quizBar} aria-hidden="true">{questions.map((question, index) => <i key={ids[index]} data-done={index < step} />)}</div>
      {!done ? (
        <div className={styles.quizStep} key={step}>
          <p className={styles.quizCount}>{t.count.replace('{step}', String(step + 1)).replace('{total}', String(questions.length))}</p>
          <h3>{questions[step].ask}</h3>
          <div className={styles.quizOptions}>
            {questions[step].options.map((option, index) => (
              <button key={option} type="button" onClick={() => setAnswers([...answers, index])}>{option}</button>
            ))}
          </div>
          {step > 0 && <button type="button" className={styles.quizBack} onClick={() => setAnswers(answers.slice(0, -1))}>{t.back}</button>}
        </div>
      ) : (
        <div className={styles.quizStep} key="result">
          <p className={styles.quizCount}>{t.result}</p>
          <h3>{levels[result!.level].name} <span>{levels[result!.level].price}</span></h3>
          <p>{result!.why}</p>
          <p className={styles.quizFirst}><b>{t.first}</b>{result!.first}</p>
          <div className={styles.quizActions}>
            <a className={`${styles.button} ${styles.buttonLight}`} href="#advisor" onClick={send}>{t.send}<span aria-hidden="true">{arrow}</span></a>
            <button type="button" className={styles.quizBack} onClick={() => setAnswers([])}>{t.again}</button>
          </div>
        </div>
      )}
    </div>
  );
}
