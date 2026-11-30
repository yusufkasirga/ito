'use client';

import { useId, useRef, useState } from 'react';
import type { ArticleFeedbackContext, ArticleFeedbackReason } from '@/lib/article-feedback-contract.mjs';
import styles from './ArticleFeedback.module.css';

const COPY = {
  en: {
    title: 'Did this guide answer your question?', yes: 'Yes', no: 'Not yet', reason: 'What could we improve?', choose: 'Choose a reason',
    reasons: ['Missing information', 'Hard to understand', 'Information may be out of date', 'A link does not work', 'The language is not right'],
    send: 'Send feedback', sending: 'Saving…', thanks: 'Thank you. Your feedback was recorded.',
    privacy: 'We record your choice and this guide’s language and version. No name or contact details are requested.',
    privacyLink: 'Privacy policy', failure: 'We could not confirm your feedback was saved. Please try again.',
    changed: 'This guide has changed. Reload it before sending feedback.', reload: 'Reload this guide',
    limited: 'Please wait before sending more feedback.',
  },
  de: {
    title: 'Hat dieser Ratgeber Ihre Frage beantwortet?', yes: 'Ja', no: 'Noch nicht', reason: 'Was können wir verbessern?', choose: 'Grund auswählen',
    reasons: ['Informationen fehlen', 'Schwer verständlich', 'Informationen könnten veraltet sein', 'Ein Link funktioniert nicht', 'Die Sprache passt nicht'],
    send: 'Feedback senden', sending: 'Wird gespeichert…', thanks: 'Vielen Dank. Ihr Feedback wurde gespeichert.',
    privacy: 'Wir speichern Ihre Auswahl sowie Sprache und Version dieses Ratgebers. Name und Kontaktdaten werden nicht abgefragt.',
    privacyLink: 'Datenschutzerklärung', failure: 'Wir konnten die Speicherung nicht bestätigen. Bitte versuchen Sie es erneut.',
    changed: 'Dieser Ratgeber wurde geändert. Laden Sie ihn vor dem Senden neu.', reload: 'Ratgeber neu laden', limited: 'Bitte warten Sie, bevor Sie weiteres Feedback senden.',
  },
  es: {
    title: '¿Esta guía respondió a tu pregunta?', yes: 'Sí', no: 'Todavía no', reason: '¿Qué podemos mejorar?', choose: 'Elige un motivo',
    reasons: ['Falta información', 'Es difícil de entender', 'La información puede estar desactualizada', 'Un enlace no funciona', 'El idioma no es adecuado'],
    send: 'Enviar opinión', sending: 'Guardando…', thanks: 'Gracias. Tu opinión se ha registrado.',
    privacy: 'Registramos tu elección, el idioma y la versión de esta guía. No pedimos tu nombre ni datos de contacto.',
    privacyLink: 'Privacidad (en inglés)', failure: 'No pudimos confirmar que se guardara tu opinión. Inténtalo de nuevo.',
    changed: 'Esta guía ha cambiado. Vuelve a cargarla antes de enviar tu opinión.', reload: 'Volver a cargar la guía', limited: 'Espera antes de enviar más opiniones.',
  },
  ko: {
    title: '이 가이드가 궁금한 점을 해결했나요?', yes: '예', no: '아직 아니요', reason: '어떤 점을 개선하면 좋을까요?', choose: '이유를 선택하세요',
    reasons: ['정보가 부족해요', '이해하기 어려워요', '정보가 오래된 것 같아요', '링크가 작동하지 않아요', '언어가 적절하지 않아요'],
    send: '의견 보내기', sending: '저장 중…', thanks: '감사합니다. 의견이 저장되었습니다.',
    privacy: '선택한 답변과 이 가이드의 언어 및 버전을 기록합니다. 이름이나 연락처를 요청하지 않습니다.',
    privacyLink: '개인정보 처리방침 (영어)', failure: '의견이 저장되었는지 확인하지 못했습니다. 다시 시도해 주세요.',
    changed: '가이드가 변경되었습니다. 의견을 보내기 전에 새로고침해 주세요.', reload: '가이드 새로고침', limited: '추가 의견을 보내기 전에 잠시 기다려 주세요.',
  },
  'zh-CN': {
    title: '这篇指南解答了您的问题吗？', yes: '是', no: '还没有', reason: '哪些方面可以改进？', choose: '请选择原因',
    reasons: ['缺少信息', '内容难以理解', '信息可能已过时', '链接无法使用', '语言不合适'],
    send: '提交反馈', sending: '正在保存…', thanks: '感谢您，反馈已记录。',
    privacy: '我们记录您的选择以及本指南的语言和版本，不要求提供姓名或联系方式。',
    privacyLink: '隐私政策（英语）', failure: '未能确认反馈是否已保存，请重试。',
    changed: '本指南已更新，请刷新后再提交反馈。', reload: '刷新本指南', limited: '请稍后再提交更多反馈。',
  },
};
const NEGATIVE_REASONS: ArticleFeedbackReason[] = ['missing-information', 'unclear', 'outdated', 'broken-link', 'wrong-language'];

export default function ArticleFeedback({ context }: { context: ArticleFeedbackContext }) {
  const copy = COPY[context.locale];
  const id = useId();
  const [helpful, setHelpful] = useState<boolean | null>(null);
  const [reason, setReason] = useState<ArticleFeedbackReason | ''>('');
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<'failure' | 'changed' | 'limited' | ''>('');
  const pending = useRef(false);
  const requestId = useRef<string | null>(null);

  function choose(value: boolean) {
    if (helpful !== value) requestId.current = null;
    setHelpful(value); setReason(value ? 'answered' : ''); setError('');
  }
  async function submit() {
    if (pending.current || submitted || helpful === null || !reason) return;
    pending.current = true; setSending(true); setError('');
    try {
      requestId.current ??= globalThis.crypto.randomUUID();
      const response = await fetch('/api/article-feedback', {
        method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        signal: AbortSignal.timeout(12000), body: JSON.stringify({ ...context, requestId: requestId.current, helpful, reason }),
      });
      const result = await response.json();
      if (!response.ok || result.success !== true) {
        setError(result.error === 'article-changed' ? 'changed' : response.status === 429 ? 'limited' : 'failure');
        return;
      }
      setSubmitted(true);
    } catch { setError('failure'); }
    finally { pending.current = false; setSending(false); }
  }

  return <section className={styles.box} aria-labelledby={`${id}-title`} lang={context.locale}>
    <h2 id={`${id}-title`}>{copy.title}</h2>
    {submitted ? <p className={styles.success} role="status">{copy.thanks}</p> : <form aria-busy={sending} onSubmit={event => { event.preventDefault(); void submit(); }}>
      <fieldset disabled={sending}>
        <legend className={styles.srOnly}>{copy.title}</legend>
        <div className={styles.choices}>
          <button type="button" aria-pressed={helpful === true} onClick={() => choose(true)}>{copy.yes}</button>
          <button type="button" aria-pressed={helpful === false} onClick={() => choose(false)}>{copy.no}</button>
        </div>
        {helpful === false && <div className={styles.reason}>
          <label htmlFor={`${id}-reason`}>{copy.reason}</label>
          <select id={`${id}-reason`} required value={reason} onChange={event => { requestId.current = null; setReason(event.target.value as ArticleFeedbackReason); setError(''); }}>
            <option value="">{copy.choose}</option>
            {NEGATIVE_REASONS.map((value, index) => <option key={value} value={value}>{copy.reasons[index]}</option>)}
          </select>
        </div>}
        <button className={styles.submit} type="submit" disabled={sending || helpful === null || !reason}>{sending ? copy.sending : copy.send}</button>
      </fieldset>
      {error && <p className={styles.error} role="alert">{copy[error]}{error === 'changed' && <> <a href={context.path}>{copy.reload}</a></>}</p>}
    </form>}
    <p className={styles.privacy}>{copy.privacy} <a href={context.locale === 'de' ? '/de/privacy' : '/privacy'}>{copy.privacyLink}</a>.</p>
  </section>;
}
