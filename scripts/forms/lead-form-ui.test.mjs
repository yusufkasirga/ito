import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';
import ts from 'typescript';
import * as lead from '../../lib/lead-form.mjs';

// Execute the real component's event handlers with a small hook host. No DOM,
// real network request, or third-party test dependency is needed for this flow.
const componentJs = ts.transpileModule(
  readFileSync(new URL('../../app/(en)/components/LeadForm.tsx', import.meta.url), 'utf8'),
  { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX } },
).outputText;

// The form's text lives in lib/i18n/messages/<code>.ts. English is built into
// the component; the site passes every other language as the `messages` prop.
const messageCache = {};
function messagesFor(locale) {
  if (!messageCache[locale]) {
    const source = ts.transpileModule(
      readFileSync(new URL(`../../lib/i18n/messages/${locale}.ts`, import.meta.url), 'utf8'),
      { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS } },
    ).outputText;
    const loaded = { exports: {} };
    vm.runInNewContext(source, { exports: loaded.exports, require: (name) => { assert.equal(name, '@/lib/lead-form.mjs'); return lead; } });
    messageCache[locale] = loaded.exports;
  }
  return messageCache[locale];
}

function formHost(fetchImpl, locale = 'en', whatsappUrl = 'https://wa.me/example', props = {}, search = '') {
  const state = [];
  const events = [];
  const dataLayer = [];
  let cursor = 0;
  let idCount = 0;
  let rendering = false;
  let rerender = false;
  const jsx = (type, props) => ({ type, props: props ?? {} });
  const react = {
    useId: () => 'test-form',
    useEffect() {},
    useSyncExternalStore: (_subscribe, getSnapshot) => getSnapshot(),
    useState(initial) {
      const index = cursor++;
      if (!(index in state)) state[index] = initial;
      return [state[index], (value) => {
        const next = typeof value === 'function' ? value(state[index]) : value;
        if (Object.is(next, state[index])) return;
        state[index] = next;
        if (rendering) rerender = true;
      }];
    },
    useRef(initial) {
      const index = cursor++;
      if (!(index in state)) state[index] = { current: initial };
      return state[index];
    },
  };
  const modules = {
    react,
    'react/jsx-runtime': { jsx, jsxs: jsx },
    '@/lib/i18n/messages/en': messagesFor('en'),
    '@/lib/config': { whatsAppUrl: (message) => message ? `${whatsappUrl}?text=${encodeURIComponent(message)}` : whatsappUrl },
    '@/lib/lead-form.mjs': { ...lead, sendLead: (data, options) => lead.sendLead(data, { ...options, fetchImpl, timeoutMs: 1000 }) },
    '@vercel/analytics': { track: (...args) => events.push(args) },
    '@/lib/gtm': { pushDataLayer: (event, params) => dataLayer.push({ event, ...params }) },
    './Icon': { default: () => null },
  };
  const evaluated = { exports: {} };
  vm.runInNewContext(componentJs, {
    exports: evaluated.exports,
    require: (name) => { assert.ok(name in modules, `Unexpected dependency: ${name}`); return modules[name]; },
    window: { location: { pathname: '/contact', search } },
    crypto: { randomUUID: () => { idCount++; return `ef66ce9b-fb98-48a6-807a-${idCount.toString(16).padStart(12, '0')}`; } },
  });
  function render() {
    for (let pass = 0; pass < 25; pass++) {
      cursor = 0;
      rerender = false;
      rendering = true;
      const tree = evaluated.exports.default({ locale, ...(locale === 'en' ? {} : { messages: messagesFor(locale).leadForm }), ...props });
      rendering = false;
      if (!rerender) return tree;
    }
    assert.fail('Form state did not settle after a prop change');
  }
  function nodes(tree = render()) {
    if (!tree || typeof tree !== 'object') return [];
    return [tree, ...[tree.props?.children].flat(Infinity).flatMap((child) => nodes(child ?? null))];
  }
  function fill(name, value) {
    const input = nodes().find((node) => node.props.name === name);
    assert.ok(input, `Missing field: ${name}`);
    input.props.onChange({ target: { value } });
  }
  function submit() {
    nodes().find((node) => node.type === 'form').props.onSubmit({ preventDefault() {} });
  }
  function prepare() {
    fill('interest', 'Tourism'); submit();
    fill('timeline', '1–2 months'); submit();
    fill('name', 'Sample Visitor'); fill('country', 'Germany');
    fill('contact', 'Email'); fill('email', 'visitor@example.test');
  }
  return {
    nodes, fill, submit, prepare, events, dataLayer,
    setProps(nextProps) { props = { ...props, ...nextProps }; },
    get idCount() { return idCount; },
  };
}
const settle = () => new Promise((resolve) => setImmediate(resolve));

test('real form prevents repeated pending submissions and tracks only confirmed intake', async () => {
  let calls = 0;
  let resolveRequest;
  const host = formHost(async () => {
    calls++;
    return new Promise((resolve) => { resolveRequest = resolve; });
  });
  host.prepare();
  assert.equal(host.idCount, 0);
  host.submit(); host.submit();
  assert.equal(host.idCount, 1);
  assert.equal(calls, 1);
  assert.equal(host.nodes().find((node) => node.type === 'fieldset').props.disabled, true);
  assert.equal(host.events.length, 0);
  assert.equal(host.nodes().some((node) => node.props.className === 'lf-success'), false);
  resolveRequest({ ok: true, json: async () => ({ success: true }) });
  await settle();
  const confirmation = host.nodes().find((node) => node.props.className === 'lf-success');
  assert.equal(confirmation.props.children[0].props.children, 'Thank you. Your enquiry was recorded.');
  assert.equal(host.events.length, 1);
  assert.equal(host.events[0][0], 'lead_submit');
  assert.deepEqual(host.dataLayer, [{ event: 'generate_lead', form_source: 'form_submit', locale: 'en' }]);
  host.submit();
  assert.equal(calls, 1);
});

test('real form failure keeps values, displays an explicit WhatsApp fallback and allows retry', async () => {
  let calls = 0;
  const requests = [];
  const host = formHost(async (url, init) => {
    requests.push({ url, body: JSON.parse(init.body) });
    return { ok: true, json: async () => ({ success: ++calls === 2 }) };
  });
  host.prepare(); host.submit();
  await settle();
  const failed = host.nodes();
  assert.equal(host.events.length, 0);
  assert.equal(failed.some((node) => node.props.className === 'lf-success'), false);
  assert.ok(failed.some((node) => node.props.role === 'alert'));
  assert.equal(failed.find((node) => node.props['data-wa-source'] === 'form_fallback').props.href, 'https://wa.me/example');
  assert.equal(failed.find((node) => node.props.name === 'name').props.value, 'Sample Visitor');
  assert.equal(failed.find((node) => node.props.name === 'email').props.value, 'visitor@example.test');
  assert.equal(failed.find((node) => node.type === 'fieldset').props.disabled, false);
  host.submit();
  await settle();
  assert.equal(host.nodes().some((node) => node.props.className === 'lf-success'), true);
  assert.equal(host.events.length, 1);
  assert.equal(host.idCount, 1);
  assert.deepEqual(requests[0], requests[1]);
  assert.equal(requests[0].url, '/api/leads');
  assert.equal(Object.hasOwn(requests[0].body, 'access_key'), false);
});

test('the form offers direct email when there is no configured WhatsApp number', async () => {
  const host = formHost(async () => ({ ok: false }), 'en', '/#contact');
  host.prepare();
  host.submit();
  await settle();
  assert.ok(host.nodes().some((node) => node.props.href === 'mailto:itineraryofturkiye@gmail.com'));
  assert.equal(host.nodes().some((node) => node.props['data-wa-source'] === 'form_fallback'), false);
});

test('each language shows a factual privacy notice beside final submission', () => {
  const notices = {
    en: ['We use these details to respond to your enquiry.', '/privacy'],
    de: ['Wir verwenden diese Angaben, um Ihre Anfrage zu beantworten.', '/de/privacy'],
    ru: ['Мы используем эти данные, чтобы ответить на вашу заявку.', '/privacy'],
    ar: ['نستخدم هذه البيانات للردّ على طلبك.', '/privacy'],
  };
  for (const [locale, [notice, path]] of Object.entries(notices)) {
    const host = formHost(async () => assert.fail('Preparing a form must not send it'), locale);
    host.prepare();
    const nodes = host.nodes();
    assert.ok(nodes.some((node) => node.type === 'p' && node.props.children?.includes(notice)));
    assert.ok(nodes.some((node) => node.type === 'a' && node.props.href === path));
    assert.equal(host.idCount, 0);
  }
});

test('only private-trip and general enquiries are offered in default and customized forms', () => {
  const neverSend = async () => assert.fail('No user submitted a form');
  const options = (host) => host.nodes().filter((node) => node.type === 'option').map((node) => node.props.value);
  for (const locale of ['en', 'de', 'ru', 'ar']) {
    assert.deepEqual(options(formHost(neverSend, locale)), ['', 'Tourism', 'Other']);
  }

  for (const value of ['Medical Tourism', 'Investment / Real Estate', 'Business']) {
    const retiredOption = { value, label: value };
    const retiredOnly = formHost(neverSend, 'en', undefined, { initialInterest: value, interestOptions: [retiredOption] });
    assert.equal(retiredOnly.nodes().some((node) => node.type === 'form'), false);

    const enabledTrip = formHost(neverSend, 'en', undefined, { initialInterest: value, interestOptions: [retiredOption, { value: 'Tourism', label: 'Private trip' }] });
    assert.deepEqual(options(enabledTrip), ['', 'Tourism']);
    assert.equal(enabledTrip.nodes().find((node) => node.props.name === 'interest').props.value, '');
  }
});

test('editing a failed enquiry allocates a new identity only at the next valid send', async () => {
  const requests = [];
  const host = formHost(async (_url, init) => {
    requests.push(JSON.parse(init.body));
    return { ok: true, json: async () => ({ success: requests.length === 3 }) };
  });
  host.prepare(); host.submit();
  await settle();
  assert.equal(host.idCount, 1);

  host.fill('name', 'Sample Visitor');
  host.submit();
  await settle();
  assert.equal(host.idCount, 1);
  assert.equal(requests[1].requestId, requests[0].requestId);

  host.fill('name', 'Updated Visitor');
  assert.equal(host.idCount, 1);
  host.submit();
  await settle();
  assert.equal(host.idCount, 2);
  assert.notEqual(requests[2].requestId, requests[0].requestId);
  assert.equal(requests[2].name, 'Updated Visitor');
  assert.equal(host.events.length, 1);
  assert.equal(host.nodes().some((node) => node.props.className === 'lf-success'), true);
});

test('the dedicated private trip form starts at the details and keeps all three trip choices optional', async () => {
  const requests = [];
  const host = formHost(async (_url, init) => {
    requests.push(JSON.parse(init.body));
    return { ok: true, json: async () => ({ success: true }) };
  }, 'en', undefined, {
    initialInterest: 'Tourism',
    interestOptions: [{ value: 'Tourism', label: 'Private trip' }],
    acceptTripContext: true,
  }, '?style=culture&sample=istanbul-3-days');
  const initial = host.nodes();
  assert.equal(initial.find(node => node.props.role === 'progressbar').props['aria-label'], 'Step 1 of 2');
  assert.equal(initial.some(node => node.props.name === 'interest'), false);
  assert.equal(initial.some(node => node.props.children === 'Back'), false);
  assert.ok(initial.some(node => node.props.children === 'Starting from the three-day Istanbul itinerary'));
  assert.equal(initial.find(node => node.props.name === 'tripStyles' && node.props.value === 'culture').props.checked, true);
  assert.equal(initial.find(node => node.props.name === 'tripNote').props.required, undefined);
  for (const name of ['groupSize', 'destination', 'support']) {
    const field = initial.find(node => node.props.name === name);
    assert.ok(field);
    assert.equal(field.props.value, '');
    assert.equal(field.props.required, undefined);
  }
  host.fill('timeline', '1–2 months');
  host.fill('destination', 'cappadocia');
  host.fill('support', 'stay');
  initial.find(node => node.props.name === 'tripStyles' && node.props.value === 'food').props.onChange({ target: { checked: true } });
  host.fill('tripNote', ' We would like to stay near a ferry stop. ');
  host.submit();
  assert.equal(host.nodes().find(node => node.props.role === 'progressbar').props['aria-label'], 'Step 2 of 2');
  host.fill('name', 'Sample Visitor');
  assert.equal(host.nodes().find(node => node.props.name === 'country').props.required, false);
  host.fill('contact', 'Email');
  host.fill('email', 'unused@example.test');
  host.fill('contact', 'WhatsApp');
  assert.equal(host.nodes().some(node => node.props.name === 'email'), false);
  host.fill('phone', '+441234567890');
  host.submit();
  await settle();
  assert.equal(requests.length, 1);
  assert.equal(requests[0].interest, 'Tourism');
  assert.equal(requests[0].destination, 'cappadocia');
  assert.equal(requests[0].support, 'stay');
  assert.equal(requests[0].tripStyles, 'culture,food');
  assert.equal(requests[0].tripSample, 'istanbul-3-days');
  assert.equal(requests[0].tripNote, 'We would like to stay near a ferry stop.');
  assert.equal(requests[0].email, '');
  assert.equal(requests[0].country, '');
  assert.equal(JSON.stringify(host.events).includes(requests[0].tripNote), false);
  assert.equal(Object.hasOwn(requests[0], 'groupSize'), false);
  const success = host.nodes().find(node => node.props.className === 'lf-success');
  assert.ok(success.props.children[1].props.children.includes('We will message you on WhatsApp.'));
});

test('new itinerary choices supply an editable style and a removable sample', () => {
  const cases = [
    ['?sample=turkiye-5-days&style=invalid', 'Five days in Istanbul and Cappadocia', 'culture'],
    ['?sample=istanbul-car-free-family', 'Car-free Istanbul with kids', 'family'],
    ['?sample=istanbul-car-free-family&style=coast', 'Car-free Istanbul with kids', 'coast'],
    ['?sample=istanbul-food-days', 'Food-focused days in Istanbul', 'food'],
    ['?sample=kas-3-days', 'Three slower days in Kaş', 'coast'],
  ];
  for (const [search, label, style] of cases) {
    const host = formHost(async () => assert.fail('Selecting an example must not send an enquiry'), 'en', undefined, {
      initialInterest: 'Tourism',
      interestOptions: [{ value: 'Tourism', label: 'Private trip' }],
      acceptTripContext: true,
    }, search);
    assert.ok(host.nodes().some(node => node.props.children === label));
    const checkbox = host.nodes().find(node => node.props.name === 'tripStyles' && node.props.value === style);
    assert.equal(checkbox.props.checked, true);
    checkbox.props.onChange({ target: { checked: false } });
    assert.equal(host.nodes().find(node => node.props.name === 'tripStyles' && node.props.value === style).props.checked, false);
    host.nodes().find(node => node.type === 'button' && node.props.children === 'Remove sample').props.onClick();
    assert.equal(host.nodes().some(node => node.props.children === label), false);
  }
});

test('choosing a sample on the same page keeps the draft and replaces its prior automatic style', async () => {
  const requests = [];
  const host = formHost(async (_url, init) => {
    requests.push(JSON.parse(init.body));
    return { ok: true, json: async () => ({ success: true }) };
  }, 'en', undefined, {
    initialInterest: 'Tourism',
    interestOptions: [{ value: 'Tourism', label: 'Private trip' }],
  });
  const field = name => host.nodes().find(node => node.props.name === name);
  const style = value => host.nodes().find(node => node.props.name === 'tripStyles' && node.props.value === value);
  const hasCopy = copy => host.nodes().some(node => node.props.children === copy);

  host.fill('timeline', '1–2 months');
  host.fill('tripNote', 'A relaxed trip with an easy base.');
  style('family').props.onChange({ target: { checked: true } });
  host.submit();
  host.fill('name', 'Sample Visitor');
  host.fill('contact', 'Email');
  host.fill('email', 'visitor@example.test');
  host.setProps({ tripSelection: { revision: 1, style: 'food', sample: 'istanbul-food-days' } });

  assert.equal(field('timeline').props.value, '1–2 months');
  assert.equal(field('tripNote').props.value, 'A relaxed trip with an easy base.');
  assert.equal(style('family').props.checked, true);
  assert.equal(style('food').props.checked, true);
  assert.ok(hasCopy('Food-focused days in Istanbul'));
  host.nodes().find(node => node.type === 'button' && node.props.children === 'Remove sample').props.onClick();
  host.setProps({ tripSelection: { revision: 1, style: 'food', sample: 'istanbul-food-days' } });
  assert.equal(hasCopy('Food-focused days in Istanbul'), false);

  host.setProps({ tripSelection: { revision: 2, style: 'coast', sample: 'kas-3-days' } });
  assert.equal(style('food').props.checked, false);
  assert.equal(style('coast').props.checked, true);
  assert.equal(style('family').props.checked, true);
  assert.ok(hasCopy('Three slower days in Kaş'));
  host.setProps({ tripSelection: { revision: 3, style: 'culture', sample: 'unsupported-sample' } });
  assert.ok(hasCopy('Three slower days in Kaş'));
  assert.equal(style('culture').props.checked, false);
  assert.equal(requests.length, 0);

  host.submit();
  assert.equal(field('name').props.value, 'Sample Visitor');
  assert.equal(field('email').props.value, 'visitor@example.test');
  host.submit();
  await settle();
  assert.equal(requests.length, 1);
  assert.equal(requests[0].tripSample, 'kas-3-days');
  assert.equal(requests[0].tripStyles, 'coast,family');
  assert.equal(requests[0].tripNote, 'A relaxed trip with an easy base.');
});

test('general questions use a bounded message without a travel timeline and follow the selected contact route', async () => {
  const cases = {
    en: ['Your question', 'We will email you to arrange a video call.'],
    de: ['Ihre Frage', 'Wir schreiben Ihnen per E-Mail, um ein Videogespräch zu vereinbaren.'],
    ru: ['Ваш вопрос', 'Мы свяжемся с вами по электронной почте, чтобы назначить видеозвонок.'],
    ar: ['سؤالك', 'سنراسلك بالبريد الإلكتروني لترتيب مكالمة فيديو.'],
  };
  for (const [locale, [label, confirmation]] of Object.entries(cases)) {
    const requests = [];
    const host = formHost(async (_url, init) => {
      requests.push(JSON.parse(init.body));
      return { ok: true, json: async () => ({ success: true }) };
    }, locale);
    host.fill('interest', 'Other');
    host.submit();
    const nodes = host.nodes();
    const field = nodes.find(node => node.props.name === 'question');
    assert.equal(field.type, 'textarea');
    assert.equal(field.props.required, true);
    assert.equal(field.props.maxLength, lead.QUESTION_LIMIT);
    assert.ok(nodes.find(node => node.props.htmlFor === field.props.id).props.children.includes(label));
    assert.equal(nodes.some(node => node.props.name === 'timeline'), false);
    host.fill('question', '   '); host.submit();
    assert.equal(host.nodes().find(node => node.props.name === 'question').props['aria-invalid'], true);
    host.fill('question', ' Does ITO have a printed route guide? '); host.submit();
    host.fill('name', 'Sample Visitor'); host.fill('country', 'Germany');
    host.fill('contact', 'Video meeting'); host.fill('email', 'visitor@example.test');
    host.submit();
    await settle();
    assert.equal(requests.length, 1);
    assert.equal(requests[0].question, 'Does ITO have a printed route guide?');
    const success = host.nodes().find(node => node.props.className === 'lf-success');
    assert.ok(success.props.children[1].props.children.includes(confirmation));
    assert.equal(JSON.stringify(host.events).includes(requests[0].question), false);
  }
});
