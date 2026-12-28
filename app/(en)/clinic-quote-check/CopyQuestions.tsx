'use client';

import { useState } from 'react';
import { track } from '@vercel/analytics';
import page from './QuoteCheck.module.css';

export default function CopyQuestions({ text }: { text: string }) {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle');

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setState('copied');
    } catch {
      setState('failed');
      return;
    }
    try { track('quote_questions_copied'); } catch { /* counting must not disturb the visitor */ }
  }

  return (
    <p className={page.copy}>
      <button type="button" onClick={copy}>{state === 'copied' ? 'Copied' : 'Copy the questions'}</button>
      <span role="status">{state === 'copied' ? 'Paste them into your chat with the clinic.' : state === 'failed' ? 'Your browser did not allow copying. Please select the text above.' : ''}</span>
    </p>
  );
}
