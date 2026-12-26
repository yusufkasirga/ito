'use client';

import { useEffect, useId, useRef, useState, useSyncExternalStore } from 'react';
import { whatsAppUrl } from '@/lib/config';
import { LEAD_TIMELINES, QUESTION_LIMIT, TRIP_DETAILS, TRIP_STYLES, contactRequirements, readTripContext, sendLead, validateLeadStep } from '@/lib/lead-form.mjs';
import type { LeadData, LeadErrorCode, TripStyle } from '@/lib/lead-form.mjs';
import { track } from '@vercel/analytics';
import { pushDataLayer } from '@/lib/gtm';
import Icon from './Icon';

const COPY = {
  en: {
    titles: ['What brings you to Türkiye?', 'What are you planning?', 'How can we reach you?'],
    interest: 'Area of interest', interestPlaceholder: 'Select your interest',
    interests: ['Private trip planning', 'General question'],
    unavailable: 'Online enquiries are unavailable for this service.',
    timeline: 'When would you like to travel?', timelinePlaceholder: 'Select an approximate timeframe',
    timelines: ['Within 2 weeks', 'In 2–4 weeks', 'In 1–2 months', 'In 2–3 months', 'In 3–6 months', 'More than 6 months from now', 'Still deciding'],
    optional: 'Optional',
    tripLabels: { groupSize: 'Number of travellers', destination: 'Places you are considering', support: 'What you need help with' },
    destinations: ['Istanbul', 'Cappadocia', 'Aegean Coast', 'Mediterranean Coast', 'Several regions', 'Another region', 'Still deciding'],
    support: ['Itinerary', 'Stay options', 'Transport options', 'Planning the whole trip'],
    styles: ['Culture & city life', 'Food & local experiences', 'Coast & slower journeys', 'Family travel'],
    stylesLabel: 'What would you like to explore?',
    tripNote: 'What matters most to you on this trip?',
    samples: {
      'istanbul-3-days': 'Starting from the three-day Istanbul itinerary',
      'istanbul-food-days': 'Food-focused days in Istanbul',
      'kas-3-days': 'Three slower days in Kaş',
      'turkiye-5-days': 'Five days in Istanbul and Cappadocia',
      'istanbul-car-free-family': 'Car-free Istanbul with kids',
    },
    removeSample: 'Remove sample',
    questionTitle: 'What would you like to ask?',
    question: 'Your question',
    questionHelp: `Use up to ${QUESTION_LIMIT} characters. Leave out health information, ID numbers and payment details.`,
    name: 'Your name', namePlaceholder: 'Full name', country: 'Country', countryPlaceholder: 'UK, UAE, Germany…',
    contact: 'Preferred contact', contactPlaceholder: 'Select method',
    contacts: ['Email', 'WhatsApp', 'Phone call', 'Video meeting'],
    email: 'Email', phone: 'Phone number', phoneHelp: 'Include your country code, for example +44 7700 900123.',
    back: 'Back', next: 'Continue →', send: 'Submit request', sending: 'Sending…', retry: 'Try again',
    errors: { select: 'Please select an option.', required: 'This field is required.', email: 'Enter a valid email address.', phone: 'Enter a valid phone number with + and your country code.', question: 'Use a short message in plain text.' },
    failure: 'We could not confirm receipt. Your details are still in this form. You can try again or contact ITO directly.',
    successTitle: 'Thank you. Your enquiry was recorded.',
    successTrip: 'The ITO team will review your enquiry and discuss your route and planning needs with you.',
    successQuestion: 'The ITO team will review your question.',
    successChannels: ['We will reply by email.', 'We will message you on WhatsApp.', 'We will call the number you provided.', 'We will email you to arrange a video call.'],
    whatsapp: 'Message us on WhatsApp', directEmail: 'Email ITO',
    safety: 'Please leave medical reports, photos, ID documents and payment details out of your first message.',
    privacy: 'We use these details to respond to your enquiry.', privacyLink: 'Privacy policy',
    step: (step: number, total: number) => `Step ${step} of ${total}`,
  },
  de: {
    titles: ['Was führt Sie in die Türkei?', 'Was planen Sie für Ihre Reise?', 'Wie können wir Sie erreichen?'],
    interest: 'Interesse', interestPlaceholder: 'Bitte Interesse auswählen',
    interests: ['Private Reiseplanung', 'Allgemeine Frage'],
    unavailable: 'Für diese Leistung sind Online-Anfragen derzeit nicht verfügbar.',
    timeline: 'Gewünschter Zeitraum', timelinePlaceholder: 'Bitte Zeitraum auswählen',
    timelines: ['Innerhalb von 2 Wochen', 'In 2–4 Wochen', 'In 1–2 Monaten', 'In 2–3 Monaten', 'In 3–6 Monaten', 'Frühestens in 6 Monaten', 'Noch unentschieden'],
    optional: 'Optional',
    tripLabels: { groupSize: 'Anzahl der Reisenden', destination: 'Welche Regionen kommen infrage?', support: 'Wobei wünschen Sie Unterstützung?' },
    destinations: ['Istanbul', 'Kappadokien', 'Ägäisküste', 'Mittelmeerküste', 'Mehrere Regionen', 'Eine andere Region', 'Noch unentschieden'],
    support: ['Reiseroute', 'Unterkunftsauswahl', 'Transportmöglichkeiten', 'Gesamte Reiseplanung'],
    styles: ['Kultur & Stadtleben', 'Kulinarik & lokale Erlebnisse', 'Küste & entspanntes Reisen', 'Familienreise'],
    stylesLabel: 'Was möchten Sie entdecken?',
    tripNote: 'Was ist Ihnen auf dieser Reise besonders wichtig?',
    samples: {
      'istanbul-3-days': 'Ausgehend von der dreitägigen Istanbul-Route',
      'istanbul-food-days': 'Kulinarische Tage in Istanbul',
      'kas-3-days': 'Drei entspannte Tage in Kaş',
      'turkiye-5-days': 'Fünf Tage in Istanbul und Kappadokien',
      'istanbul-car-free-family': 'Istanbul mit Kindern ohne Auto',
    },
    removeSample: 'Beispiel entfernen',
    questionTitle: 'Was möchten Sie fragen?',
    question: 'Ihre Frage',
    questionHelp: `Verwenden Sie bis zu ${QUESTION_LIMIT} Zeichen. Geben Sie keine Gesundheitsinformationen, Ausweisnummern oder Zahlungsdaten an.`,
    name: 'Ihr Name', namePlaceholder: 'Vollständiger Name', country: 'Land', countryPlaceholder: 'Deutschland, Österreich, Schweiz…',
    contact: 'Gewünschter Kontaktweg', contactPlaceholder: 'Bitte Kontaktweg auswählen',
    contacts: ['E-Mail', 'WhatsApp', 'Telefonanruf', 'Videogespräch'],
    email: 'E-Mail', phone: 'Telefonnummer', phoneHelp: 'Mit Landesvorwahl eingeben, zum Beispiel +49 151 12345678.',
    back: 'Zurück', next: 'Weiter →', send: 'Anfrage senden', sending: 'Wird gesendet…', retry: 'Erneut versuchen',
    errors: { select: 'Bitte wählen Sie eine Option.', required: 'Dieses Feld ist erforderlich.', email: 'Bitte geben Sie eine gültige E-Mail-Adresse ein.', phone: 'Bitte geben Sie eine gültige Telefonnummer mit + und Landesvorwahl ein.', question: 'Schreiben Sie eine kurze Nachricht als einfachen Text.' },
    failure: 'Wir konnten den Eingang nicht bestätigen. Ihre Angaben bleiben im Formular erhalten. Sie können es erneut versuchen oder ITO direkt kontaktieren.',
    successTitle: 'Vielen Dank. Ihre Anfrage wurde erfasst.',
    successTrip: 'Das ITO-Team prüft Ihre Anfrage und bespricht mit Ihnen Ihre Reiseroute und den gewünschten Planungsumfang.',
    successQuestion: 'Das ITO-Team prüft Ihre Frage.',
    successChannels: ['Wir antworten Ihnen per E-Mail.', 'Wir schreiben Ihnen über WhatsApp.', 'Wir rufen Sie unter der angegebenen Nummer an.', 'Wir schreiben Ihnen per E-Mail, um ein Videogespräch zu vereinbaren.'],
    whatsapp: 'Über WhatsApp schreiben', directEmail: 'ITO per E-Mail kontaktieren',
    safety: 'Bitte lassen Sie medizinische Berichte, Fotos, Ausweisdokumente und Zahlungsdaten in Ihrer ersten Nachricht weg.',
    privacy: 'Wir verwenden diese Angaben, um Ihre Anfrage zu beantworten.', privacyLink: 'Datenschutzerklärung',
    step: (step: number, total: number) => `Schritt ${step} von ${total}`,
  },
  ru: {
    titles: ['Что привело вас в Турцию?', 'Какую поездку вы планируете?', 'Как с вами связаться?'],
    interest: 'Что вас интересует', interestPlaceholder: 'Выберите направление',
    interests: ['Планирование частной поездки', 'Общий вопрос'],
    unavailable: 'Онлайн-заявки на эту услугу недоступны.',
    timeline: 'Желаемые сроки', timelinePlaceholder: 'Выберите сроки',
    timelines: ['В течение 2 недель', 'Через 2–4 недели', 'Через 1–2 месяца', 'Через 2–3 месяца', 'Через 3–6 месяцев', 'Более чем через 6 месяцев', 'Пока не решили'],
    optional: 'Необязательно',
    tripLabels: { groupSize: 'Количество путешественников', destination: 'Какие места вы рассматриваете?', support: 'С чем вам нужна помощь?' },
    destinations: ['Стамбул', 'Каппадокия', 'Эгейское побережье', 'Средиземноморское побережье', 'Несколько регионов', 'Другой регион', 'Пока не решили'],
    support: ['Маршрут', 'Выбор жилья', 'Варианты транспорта', 'Планирование всей поездки'],
    styles: ['Культура и городская жизнь', 'Гастрономия и местные традиции', 'Побережье и неспешный отдых', 'Семейное путешествие'],
    stylesLabel: 'Что вам хотелось бы открыть для себя?',
    tripNote: 'Что для вас важнее всего в этой поездке?',
    samples: {
      'istanbul-3-days': 'На основе трёхдневного маршрута по Стамбулу',
      'istanbul-food-days': 'Гастрономические дни в Стамбуле',
      'kas-3-days': 'Три неспешных дня в Каше',
      'turkiye-5-days': 'Пять дней в Стамбуле и Каппадокии',
      'istanbul-car-free-family': 'Стамбул с детьми без автомобиля',
    },
    removeSample: 'Убрать пример',
    questionTitle: 'Что вы хотите спросить?',
    question: 'Ваш вопрос',
    questionHelp: `До ${QUESTION_LIMIT} символов. Не указывайте сведения о здоровье, номера документов и платёжные данные.`,
    name: 'Ваше имя', namePlaceholder: 'Полное имя', country: 'Страна', countryPlaceholder: 'Россия, Казахстан, ОАЭ…',
    contact: 'Предпочтительный способ связи', contactPlaceholder: 'Выберите способ связи',
    contacts: ['Электронная почта', 'WhatsApp', 'Телефонный звонок', 'Видеовстреча'],
    email: 'Электронная почта', phone: 'Номер телефона', phoneHelp: 'Укажите код страны, например +7 999 1234567.',
    back: 'Назад', next: 'Продолжить →', send: 'Отправить заявку', sending: 'Отправляем…', retry: 'Попробовать снова',
    errors: { select: 'Выберите один из вариантов.', required: 'Обязательное поле.', email: 'Введите действительный адрес электронной почты.', phone: 'Введите действительный номер телефона с + и кодом страны.', question: 'Введите короткое сообщение обычным текстом.' },
    failure: 'Не удалось подтвердить получение заявки. Ваши данные остались в форме. Вы можете попробовать снова или связаться с ITO напрямую.',
    successTitle: 'Спасибо. Ваша заявка зарегистрирована.',
    successTrip: 'Команда ITO рассмотрит заявку и обсудит с вами маршрут и необходимую помощь в планировании.',
    successQuestion: 'Команда ITO рассмотрит ваш вопрос.',
    successChannels: ['Мы ответим по электронной почте.', 'Мы напишем вам в WhatsApp.', 'Мы позвоним по указанному номеру.', 'Мы свяжемся с вами по электронной почте, чтобы назначить видеозвонок.'],
    whatsapp: 'Написать в WhatsApp', directEmail: 'Написать в ITO по электронной почте',
    safety: 'Пожалуйста, не включайте в первое сообщение медицинские заключения, фотографии, удостоверения личности и платёжные данные.',
    privacy: 'Мы используем эти данные, чтобы ответить на вашу заявку.', privacyLink: 'Политика конфиденциальности',
    step: (step: number, total: number) => `Шаг ${step} из ${total}`,
  },
};
const INTERESTS = ['Tourism', 'Other'];
const CONTACTS = ['Email', 'WhatsApp', 'Phone call', 'Video meeting'];
const TRIP_FIELDS = ['groupSize', 'destination', 'support'] as const;

function subscribeToNavigation(onChange: () => void) {
  window.addEventListener('popstate', onChange);
  return () => window.removeEventListener('popstate', onChange);
}

const browserQuery = () => window.location.search;
const noQuery = () => '';
const noSubscription = () => () => {};

export type LeadTripSelection = {
  revision: number;
  style: TripStyle;
  sample: string;
};

type LeadFormProps = {
  locale?: 'en' | 'de' | 'ru';
  interestOptions?: { value: string; label: string }[];
  initialInterest?: string;
  appearance?: 'dark' | 'light';
  acceptTripContext?: boolean;
  tripSelection?: LeadTripSelection;
};

/** Shared enquiry form. A recorded state requires explicit acceptance by the site. */
export default function LeadForm({
  locale = 'en', interestOptions, initialInterest = '', appearance = 'dark', acceptTripContext = false, tripSelection,
}: LeadFormProps) {
  const copy = COPY[locale];
  const availableInterests = interestOptions
    ? interestOptions.filter((option) => INTERESTS.includes(option.value))
    : INTERESTS.map((value, index) => ({ value, label: copy.interests[index] }));
  const firstStep = initialInterest === 'Tourism' && availableInterests.length === 1 && availableInterests[0].value === 'Tourism' ? 2 : 1;
  const formId = useId();
  const [step, setStep] = useState<number>(firstStep);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setData] = useState<LeadData>({ interest: availableInterests.some((option) => option.value === initialInterest) ? initialInterest : '', country: '', timeline: '', contact: '', name: '', email: '', phone: '' });
  const [appliedTripSelection, setAppliedTripSelection] = useState<{ revision: number; addedStyle?: TripStyle }>();
  const query = useSyncExternalStore(
    acceptTripContext ? subscribeToNavigation : noSubscription,
    acceptTripContext ? browserQuery : noQuery,
    noQuery,
  );
  const data = query && formData.interest === 'Tourism' ? { ...readTripContext(query), ...formData } : formData;
  const [errors, setErrors] = useState<Partial<Record<keyof LeadData, LeadErrorCode>>>({});
  const [submitError, setSubmitError] = useState(false);
  const [sending, setSending] = useState(false);
  const sendingRef = useRef(false);
  const requestIdRef = useRef<(Pick<LeadData, 'tripSample' | 'tripStyles'> & { id: string }) | null>(null);
  const stepTitle = useRef<HTMLLegendElement>(null);
  const confirmationTitle = useRef<HTMLHeadingElement>(null);
  const moveFocus = useRef(false);
  const required = contactRequirements(data.contact);
  const privateTrip = data.interest === 'Tourism';
  const selectedStyles = data.tripStyles?.split(',') ?? [];
  if (!sending && !submitted && firstStep === 2 && privateTrip && tripSelection
    && Number.isSafeInteger(tripSelection.revision) && tripSelection.revision !== appliedTripSelection?.revision) {
    const sample = TRIP_DETAILS.tripSample.find((option) => option === tripSelection.sample);
    if (sample && TRIP_STYLES.includes(tripSelection.style)) {
      // Apply the explicit choice once and leave manually selected interests and typed details intact.
      const keptStyles = selectedStyles.filter((style) => style !== appliedTripSelection?.addedStyle);
      const addedStyle = keptStyles.includes(tripSelection.style) ? undefined : tripSelection.style;
      setAppliedTripSelection({ revision: tripSelection.revision, addedStyle });
      setData({
        ...data,
        tripStyles: TRIP_STYLES.filter((style) => style === addedStyle || keptStyles.includes(style)).join(','),
        tripSample: sample,
      });
      setStep(firstStep);
      setErrors({});
      setSubmitError(false);
    }
  }
  const displayedStep = step - firstStep + 1;
  const totalSteps = 4 - firstStep;
  const id = (field: string) => `${formId}-${field}`;
  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    (submitted ? confirmationTitle : stepTitle).current?.focus();
  }, [step, submitted]);

  const update = (field: keyof LeadData, value: string) => {
    // An edited enquiry is a new request; unchanged retries retain their identity.
    if (requestIdRef.current && data[field] !== value) requestIdRef.current = null;
    if (field === 'tripStyles' && appliedTripSelection?.addedStyle
      && !value.split(',').includes(appliedTripSelection.addedStyle)) {
      setAppliedTripSelection({ revision: appliedTripSelection.revision });
    }
    setData((previous) => {
      if (field === 'interest' && previous.interest !== value) {
        return { ...previous, interest: value, timeline: '', groupSize: '', destination: '', support: '', question: '', tripStyles: undefined, tripNote: '', tripSample: undefined };
      }
      if (field === 'contact' && privateTrip) {
        const preferred = contactRequirements(value);
        return { ...previous, contact: value, email: preferred.email ? previous.email : '', phone: preferred.phone ? previous.phone : '' };
      }
      return { ...previous, [field]: value };
    });
    setErrors((previous) => ({ ...previous, [field]: undefined }));
  };
  const changeStep = (nextStep: number) => {
    moveFocus.current = true;
    setStep(nextStep);
    setSubmitError(false);
  };
  const fieldError = (field: keyof LeadData) => errors[field] && (
    <span id={id(`${field}-err`)} role="alert" className="lf-err">{copy.errors[errors[field]]}</span>
  );
  const accessibility = (field: keyof LeadData) => ({
    'aria-invalid': Boolean(errors[field]),
    'aria-describedby': errors[field] ? id(`${field}-err`) : undefined,
  });
  const submit = async () => {
    if (sendingRef.current || submitted) return;
    const nextErrors = validateLeadStep(data, step, { requireQuestion: true });
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    if (step < 3) {
      changeStep(step + 1);
      return;
    }
    // The ref closes the interval before React renders the disabled button.
    sendingRef.current = true;
    setSending(true);
    setSubmitError(false);
    try {
      const { tripSample, tripStyles } = data;
      if (!requestIdRef.current || requestIdRef.current.tripSample !== tripSample || requestIdRef.current.tripStyles !== tripStyles) {
        requestIdRef.current = { id: globalThis.crypto.randomUUID(), tripSample, tripStyles };
      }
      await sendLead(data, { requestId: requestIdRef.current.id, locale, page: window.location.pathname });
    } catch {
      setSubmitError(true);
      return;
    } finally {
      sendingRef.current = false;
      setSending(false);
    }
    moveFocus.current = true;
    setSubmitted(true);
    try {
      track('lead_submit', { source: 'form_submit', result: 'recorded', locale, path: window.location.pathname });
      pushDataLayer('generate_lead', { form_source: 'form_submit', locale });
    } catch {
      // Analytics availability must not change a confirmed intake result.
    }
  };
  const whatsapp = whatsAppUrl();
  const directContact = (source: string) => whatsapp.startsWith('https://wa.me/') ? (
    <a className="lf-btn lf-wa" href={whatsapp} data-wa-source={source} target="_blank" rel="noopener noreferrer">
      <Icon name="whatsapp" size={17} /> {copy.whatsapp}
    </a>
  ) : (
    <a className="lf-btn lf-direct" href="mailto:info@itineraryofturkiye.com">{copy.directEmail}</a>
  );

  if (!availableInterests.length) return <p>{copy.unavailable}</p>;

  return (
    <div className="lf-scope" data-appearance={appearance}>
      <style>{`
        .lf-scope .lf-box { padding: 28px; border: 1px solid rgba(255,250,241,.16); border-radius: 20px; background: rgba(255,255,255,.06); }
        .lf-scope .lf-prog { height: 4px; background: rgba(255,250,241,.1); border-radius: 999px; overflow: hidden; margin-bottom: 24px; }
        .lf-scope .lf-bar { height: 100%; background: linear-gradient(90deg, #c9a96a, #8ed8dc); transition: width .35s; }
        .lf-scope .lf-ttl { margin: 0 0 18px; color: #fff; font-size: 18px; font-weight: 900; font-family: var(--font-inter), system-ui, sans-serif; }
        .lf-scope .lf-fields { border: 0; padding: 0; margin: 0; min-width: 0; }
        .lf-scope .lf-row { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
        .lf-scope .lf-field { display: grid; gap: 8px; margin-bottom: 12px; }
        .lf-scope .lf-field label { font-size: 11px; font-weight: 900; letter-spacing: .04em; color: rgba(255,250,241,.78); text-transform: uppercase; }
        .lf-scope .lf-field :is(input, select, textarea) { width: 100%; min-height: 52px; padding: 0 14px; border: 1px solid rgba(255,250,241,.18); border-radius: 12px; color: #fff; background: rgba(7,23,38,.5); font: 16px var(--font-inter), sans-serif; outline: none; transition: border .2s; }
        .lf-scope .lf-field :is(input, select, textarea):focus-visible { border-color: #8ed8dc; outline: 2px solid #8ed8dc; outline-offset: 2px; }
        .lf-scope .lf-field textarea { min-height: 126px; padding-block: 12px; resize: vertical; }
        .lf-scope .lf-full-field { grid-column: 1 / -1; }
        .lf-scope .lf-field .lf-optional { margin-inline-start: 5px; color: inherit; font-weight: 400; }
        .lf-scope .lf-field textarea[name="tripNote"] { min-height: 86px; }
        .lf-scope .lf-styles { border: 0; margin: 0 0 14px; padding: 0; min-width: 0; }
        .lf-scope .lf-styles legend, .lf-scope .lf-sample { color: rgba(255,250,241,.86); font-size: 14px; font-weight: 600; }
        .lf-scope .lf-choices { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px; }
        .lf-scope .lf-choice { display: inline-flex; align-items: center; gap: 8px; min-height: 44px; padding: 7px 12px; border: 1px solid rgba(255,250,241,.3); border-radius: 8px; color: #fffaf1; font-size: 14px; cursor: pointer; }
        .lf-scope .lf-choice:has(:checked) { color: #10243a; background: #8fe3d4; border-color: #8fe3d4; }
        .lf-scope .lf-choice input { width: 16px; height: 16px; flex: 0 0 16px; margin: 0; accent-color: #134040; }
        .lf-scope .lf-choice:has(:focus-visible) { outline: 2px solid #8ed8dc; outline-offset: 2px; }
        .lf-scope .lf-sample { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 4px 12px; margin-bottom: 14px; padding: 3px 12px; border-radius: 8px; background: rgba(255,250,241,.1); }
        .lf-scope .lf-sample button { min-height: 44px; padding: 0; border: 0; color: inherit; background: transparent; font: inherit; text-decoration: underline; text-underline-offset: 3px; cursor: pointer; }
        .lf-scope .lf-field [aria-invalid="true"] { border-color: #ff9a9a; }
        .lf-scope .lf-field option { color: #081f35; }
        .lf-scope .lf-err { color: #ffb0b0; font-size: 13px; display: block; margin-top: 2px; line-height: 1.5; }
        .lf-scope .lf-help { color: rgba(255,250,241,.72); font-size: 12px; line-height: 1.6; margin: 0; }
        .lf-scope .lf-help a { color: inherit; text-underline-offset: 3px; }
        .lf-scope .lf-btn { min-height: 52px; padding: 14px 26px; border-radius: 999px; border: none; font: 800 14px var(--font-inter), sans-serif; cursor: pointer; }
        .lf-scope .lf-btn-primary { background: #c9a96a; color: #081f35; flex: 1; }
        .lf-scope .lf-btn-ghost { background: rgba(255,255,255,.12); color: #fff; }
        .lf-scope .lf-btn:disabled { opacity: .65; cursor: wait; }
        .lf-scope .lf-btn:focus-visible { outline: 2px solid #8ed8dc; outline-offset: 4px; }
        .lf-scope .lf-success h3 { color: #8ed8dc; font-size: 20px; margin: 0 0 10px; font-family: var(--font-playfair), serif; }
        .lf-scope .lf-success p { color: rgba(255,250,241,.75); font-size: 14px; line-height: 1.7; margin: 0 0 14px; }
        .lf-scope a.lf-wa, .lf-scope a.lf-direct { display: inline-flex; align-items: center; gap: 8px; text-decoration: none; }
        .lf-scope a.lf-wa { background: #25D366; color: #082b17; }
        .lf-scope a.lf-direct { background: #8ed8dc; color: #081f35; }
        .lf-scope .lf-failure { padding: 16px; border: 1px solid rgba(255,154,154,.4); border-radius: 12px; margin-top: 16px; }
        .lf-scope .lf-failure p { margin: 0 0 12px; }
        .lf-scope[data-appearance="light"] .lf-box { padding: 0; border: 0; border-radius: 0; background: transparent; }
        .lf-scope[data-appearance="light"] .lf-ttl { color: #10243a; font-family: inherit; font-size: clamp(24px, 3vw, 28px); font-weight: 500; letter-spacing: -.04em; }
        .lf-scope[data-appearance="light"] .lf-field label { color: #40545b; font-size: 15px; letter-spacing: 0; font-weight: 500; text-transform: none; }
        .lf-scope[data-appearance="light"] .lf-field :is(input, select, textarea), .lf-scope[data-appearance="light"] .lf-choice { background: #faf7f0; color: #10243a; border-color: #81969a; border-radius: 7px; }
        .lf-scope[data-appearance="light"] .lf-choice:has(:checked), .lf-scope[data-appearance="light"] .lf-sample { color: #10243a; background: #e4f3ed; border-color: #517c70; }
        .lf-scope[data-appearance="light"] .lf-styles legend, .lf-scope[data-appearance="light"] .lf-help, .lf-scope[data-appearance="light"] .lf-success p { color: #40545b; font-size: 14px; }
        .lf-scope[data-appearance="light"] .lf-help a { color: #006664; }
        .lf-scope[data-appearance="light"] .lf-prog { background: #ccd5d0; height: 3px; }
        .lf-scope[data-appearance="light"] .lf-bar, .lf-scope[data-appearance="light"] .lf-btn-primary { background: #133939; }
        .lf-scope[data-appearance="light"] .lf-btn-primary { color: #faf7f0; font-weight: 550; }
        .lf-scope[data-appearance="light"] .lf-btn-ghost { background: #d6dfdc; color: #10243a; }
        .lf-scope[data-appearance="light"] .lf-err { color: #9c3333; }
        .lf-scope[data-appearance="light"] .lf-failure { color: #10243a; border-color: #b46161; }
        .lf-scope[data-appearance="light"] .lf-success h3 { color: #133939; font-family: inherit; }
        .lf-scope[data-appearance="light"] :is(.lf-field input, .lf-field select, .lf-field textarea, .lf-btn):focus-visible, .lf-scope[data-appearance="light"] .lf-choice:has(:focus-visible) { outline-color: #006664; }
        @media (max-width: 480px) { .lf-scope .lf-box { padding: 22px 18px; } .lf-scope .lf-row { grid-template-columns: 1fr; gap: 0; } }
        @media (prefers-reduced-motion: reduce) { .lf-scope .lf-bar { transition: none; } }
      `}</style>
      <form className="lf-box" noValidate aria-busy={sending} onSubmit={(event) => { event.preventDefault(); void submit(); }}>
        {!submitted ? (
          <>
            <div className="lf-prog" role="progressbar" aria-label={copy.step(displayedStep, totalSteps)} aria-valuenow={displayedStep} aria-valuemin={1} aria-valuemax={totalSteps}>
              <div className="lf-bar" style={{ width: `${(displayedStep / totalSteps) * 100}%` }} />
            </div>
            <fieldset className="lf-fields" disabled={sending}>
              <legend className="lf-ttl" tabIndex={-1} ref={stepTitle}>{step === 2 && data.interest === 'Other' ? copy.questionTitle : copy.titles[step - 1]}</legend>
              {step === 1 && (
                <div className="lf-field">
                  <label htmlFor={id('interest')}>{copy.interest} *</label>
                  <select id={id('interest')} name="interest" required {...accessibility('interest')} value={data.interest} onChange={(event) => update('interest', event.target.value)}>
                    <option value="">{copy.interestPlaceholder}</option>
                    {availableInterests.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}
                  </select>
                  {fieldError('interest')}
                </div>
              )}
              {step === 2 && privateTrip && (
                <>
                  {data.tripSample && (
                    <div className="lf-sample">
                      <span>{copy.samples[data.tripSample]}</span>
                      <button type="button" onClick={() => { update('tripSample', ''); stepTitle.current?.focus(); }}>{copy.removeSample}</button>
                    </div>
                  )}
                  <div className="lf-field">
                    <label htmlFor={id('timeline')}>{copy.timeline} *</label>
                    <select id={id('timeline')} name="timeline" required {...accessibility('timeline')} value={data.timeline} onChange={(event) => update('timeline', event.target.value)}>
                      <option value="">{copy.timelinePlaceholder}</option>
                      {LEAD_TIMELINES.map((value, index) => <option key={value} value={value}>{copy.timelines[index]}</option>)}
                    </select>
                    {fieldError('timeline')}
                  </div>
                  <fieldset className="lf-styles" {...accessibility('tripStyles')}>
                    <legend>{copy.stylesLabel}</legend>
                    <div className="lf-choices">
                      {TRIP_STYLES.map((style, index) => (
                        <label key={style} className="lf-choice">
                          <input type="checkbox" name="tripStyles" value={style} checked={selectedStyles.includes(style)}
                            onChange={(event) => update('tripStyles', TRIP_STYLES.filter((option) => option === style ? event.target.checked : selectedStyles.includes(option)).join(','))} />
                          {copy.styles[index]}
                        </label>
                      ))}
                    </div>
                    {fieldError('tripStyles')}
                  </fieldset>
                  <div className="lf-field">
                    <label htmlFor={id('tripNote')}>{copy.tripNote}<span className="lf-optional">({copy.optional})</span></label>
                    <textarea id={id('tripNote')} name="tripNote" rows={3} maxLength={QUESTION_LIMIT}
                      aria-invalid={Boolean(errors.tripNote)} aria-describedby={`${id('trip-note-help')}${errors.tripNote ? ` ${id('tripNote-err')}` : ''}`}
                      value={data.tripNote ?? ''} onChange={(event) => update('tripNote', event.target.value)} />
                    <p id={id('trip-note-help')} className="lf-help">{copy.questionHelp}</p>
                    {fieldError('tripNote')}
                  </div>
                  <div className="lf-row">
                    {TRIP_FIELDS.map((field) => {
                      const labels = field === 'groupSize' ? TRIP_DETAILS.groupSize : field === 'destination' ? copy.destinations : copy.support;
                      return (
                        <div key={field} className={field === 'support' ? 'lf-field lf-full-field' : 'lf-field'}>
                          <label htmlFor={id(field)}>{copy.tripLabels[field]}</label>
                          <select id={id(field)} name={field} {...accessibility(field)} value={data[field] ?? ''} onChange={(event) => update(field, event.target.value)}>
                            <option value="">{copy.optional}</option>
                            {TRIP_DETAILS[field].map((value, index) => <option key={value} value={value}>{labels[index]}</option>)}
                          </select>
                          {fieldError(field)}
                        </div>
                      );
                    })}
                  </div>
                </>
              )}
              {step === 2 && data.interest === 'Other' && (
                <div className="lf-field">
                  <label htmlFor={id('question')}>{copy.question} *</label>
                  <p id={id('question-help')} className="lf-help">{copy.questionHelp}</p>
                  <textarea id={id('question')} name="question" rows={4} maxLength={QUESTION_LIMIT} required
                    aria-invalid={Boolean(errors.question)} aria-describedby={`${id('question-help')}${errors.question ? ` ${id('question-err')}` : ''}`}
                    value={data.question ?? ''} onChange={(event) => update('question', event.target.value)} />
                  {fieldError('question')}
                </div>
              )}
              {step === 3 && (
                <>
                  <div className="lf-field">
                    <label htmlFor={id('name')}>{copy.name} *</label>
                    <input id={id('name')} name="name" autoComplete="name" required maxLength={150} {...accessibility('name')} type="text" placeholder={copy.namePlaceholder} value={data.name} onChange={(event) => update('name', event.target.value)} />
                    {fieldError('name')}
                  </div>
                  <div className="lf-row">
                    <div className="lf-field">
                      <label htmlFor={id('country')}>{copy.country}{privateTrip ? <span className="lf-optional">({copy.optional})</span> : ' *'}</label>
                      <input id={id('country')} name="country" autoComplete="country-name" required={!privateTrip} maxLength={100} {...accessibility('country')} type="text" placeholder={copy.countryPlaceholder} value={data.country} onChange={(event) => update('country', event.target.value)} />
                      {fieldError('country')}
                    </div>
                    <div className="lf-field">
                      <label htmlFor={id('contact')}>{copy.contact} *</label>
                      <select id={id('contact')} name="contact" required {...accessibility('contact')} value={data.contact} onChange={(event) => { update('contact', event.target.value); setErrors({}); }}>
                        <option value="">{copy.contactPlaceholder}</option>
                        {CONTACTS.map((value, index) => <option key={value} value={value}>{copy.contacts[index]}</option>)}
                      </select>
                      {fieldError('contact')}
                    </div>
                  </div>
                  {(!privateTrip || required.email) && (
                    <div className="lf-field">
                      <label htmlFor={id('email')}>{copy.email}{required.email ? ' *' : ''}</label>
                      <input id={id('email')} name="email" type="email" autoComplete="email" required={required.email} maxLength={254} {...accessibility('email')} placeholder="your@email.com" value={data.email} onChange={(event) => update('email', event.target.value)} />
                      {fieldError('email')}
                    </div>
                  )}
                  {required.phone && (
                    <div className="lf-field">
                      <label htmlFor={id('phone')}>{copy.phone} *</label>
                      <input id={id('phone')} name="phone" type="tel" autoComplete="tel" required maxLength={40} aria-invalid={Boolean(errors.phone)} aria-describedby={`${id('phone-help')}${errors.phone ? ` ${id('phone-err')}` : ''}`} placeholder="+44 7700 900123" value={data.phone} onChange={(event) => update('phone', event.target.value)} />
                      <p id={id('phone-help')} className="lf-help">{copy.phoneHelp}</p>
                      {fieldError('phone')}
                    </div>
                  )}
                </>
              )}
              {step === 3 && (
                <p className="lf-help" style={{ marginTop: '16px' }}>
                  {copy.privacy}{' '}<a href={locale === 'de' ? '/de/privacy' : '/privacy'}>{copy.privacyLink}</a>.
                </p>
              )}
              <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
                {step > firstStep && <button type="button" className="lf-btn lf-btn-ghost" onClick={() => { setErrors({}); changeStep(step - 1); }}>{copy.back}</button>}
                <button type="submit" className="lf-btn lf-btn-primary" disabled={sending}>
                  {step < 3 ? copy.next : sending ? copy.sending : submitError ? copy.retry : copy.send}
                </button>
              </div>
            </fieldset>
            {submitError && (
              <div className="lf-failure">
                <p role="alert" className="lf-err">{copy.failure}</p>
                {directContact('form_fallback')}
              </div>
            )}
          </>
        ) : (
          <div className="lf-success" role="status">
            <h3 tabIndex={-1} ref={confirmationTitle}>{copy.successTitle}</h3>
            <p>{data.interest === 'Tourism' ? copy.successTrip : copy.successQuestion} {copy.successChannels[CONTACTS.indexOf(data.contact)]}</p>
          </div>
        )}
        {(!privateTrip || step === 3) && <p className="lf-help" style={{ marginTop: '16px' }}>{copy.safety}</p>}
      </form>
    </div>
  );
}
