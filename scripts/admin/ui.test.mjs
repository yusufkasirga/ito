import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';
import ts from 'typescript';

// Execute the real detail component's handlers. Persistence and network are fakes;
// these checks do not represent a browser or production-provider test.
const source = ts.transpileModule(readFileSync(new URL('../../app/admin/AdminPanel.tsx', import.meta.url), 'utf8'), {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX },
}).outputText + '\nexports.LeadDetailForTest = LeadDetail;';

const lead = { id: '00000000-0000-4000-8000-000000000001', name: 'Test Visitor', email: 'visitor@example.test', phone: '',
  country: 'Germany', interest: 'Tourism', timeline: '1–2 months', contact: 'Email', locale: 'en', page: '/contact',
  status: 'new', notes: '', created_at: '2026-11-30T10:00:00.000Z', revision: 7,
  notification_status: 'failed', notification_attempts: 1 };

function detailHost(fetchImpl) {
  const state = [];
  const requests = [];
  const deleted = [];
  let currentLead = { ...lead };
  let cursor = 0;
  let expired = false;
  const jsx = (type, props) => ({ type, props: props ?? {} });
  const modules = {
    react: { useEffect() {}, useState(initial) {
      const index = cursor++;
      if (!(index in state)) state[index] = initial;
      return [state[index], value => { state[index] = typeof value === 'function' ? value(state[index]) : value; }];
    } },
    'react/jsx-runtime': { jsx, jsxs: jsx },
    'next/link': { default: () => null }, './admin.css': {}, './ArticleFeedbackSummary': { default: () => null },
  };
  const evaluated = { exports: {} };
  vm.runInNewContext(source, { exports: evaluated.exports, AbortSignal,
    require: name => { assert.ok(name in modules, `Unexpected dependency: ${name}`); return modules[name]; },
    fetch: async (url, options) => { requests.push({ url, ...options, body: JSON.parse(options.body) }); return fetchImpl(url, options); },
  });
  function render() {
    cursor = 0;
    return evaluated.exports.LeadDetailForTest({ lead: currentLead,
      onSave: value => { currentLead = value; }, onDeleted: id => deleted.push(id), onExpired: () => { expired = true; } });
  }
  function nodes(tree = render()) {
    if (!tree || typeof tree !== 'object') return [];
    return [tree, ...[tree.props?.children].flat(Infinity).flatMap(child => nodes(child ?? null))];
  }
  function text(node) {
    if (typeof node === 'string' || typeof node === 'number') return String(node);
    if (!node || typeof node !== 'object') return '';
    return [node.props?.children].flat(Infinity).map(text).join('');
  }
  function button(label) { return nodes().find(node => node.type === 'button' && text(node) === label); }
  return { nodes, button, text, requests, deleted, get expired() { return expired; } };
}
const settle = () => new Promise(resolve => setImmediate(resolve));

test('operator removal needs its explicit confirmation and sends the displayed revision', async () => {
  const host = detailHost(async () => Response.json({ deleted: true, scope: 'active-record' }));
  assert.equal(host.button('Kişisel alanları kaldır'), undefined);
  host.button('Kaldırma adımını aç').props.onClick();
  assert.equal(host.button('Kişisel alanları kaldır').props.disabled, true);
  host.nodes().find(node => node.props.id === 'lead-delete-confirm').props.onChange({ target: { value: 'SİL' } });
  assert.equal(host.button('Kişisel alanları kaldır').props.disabled, false);
  host.button('Kişisel alanları kaldır').props.onClick();
  await settle();
  assert.equal(host.requests.length, 1);
  assert.equal(host.requests[0].method, 'DELETE');
  assert.deepEqual(host.requests[0].body, { revision: 7 });
  assert.deepEqual(host.deleted, [lead.id]);
});

test('a stale edit leaves the operator draft visible and requests a refresh', async () => {
  const host = detailHost(async () => Response.json({ error: 'stale-record' }, { status: 409 }));
  host.nodes().find(node => node.props.id === 'lead-notes').props.onChange({ target: { value: 'Keep my draft' } });
  await host.nodes().find(node => node.type === 'form').props.onSubmit({ preventDefault() {} });
  assert.equal(host.requests[0].body.revision, 7);
  assert.equal(host.nodes().find(node => node.props.id === 'lead-notes').props.value, 'Keep my draft');
  assert.ok(host.nodes().some(node => node.props.role === 'alert' && host.text(node).includes('listeyi yenile')));
});

test('an unsuccessful notification retry keeps the lead visible and does not claim delivery', async () => {
  const host = detailHost(async () => Response.json({ lead: { ...lead, revision: 9, notification_attempts: 2 }, attempted: true, providerAccepted: false }));
  host.button('Bildirimi yeniden dene').props.onClick();
  await settle();
  assert.equal(host.requests[0].method, 'POST');
  assert.match(host.requests[0].url, /\/notification$/);
  assert.deepEqual(host.requests[0].body, { revision: 7 });
  assert.ok(host.nodes().some(node => node.props.role === 'alert' && host.text(node).includes('kabul edilmedi')));
  assert.deepEqual(host.deleted, []);
});

test('a session expiry during removal returns to authentication without pretending the record was removed', async () => {
  const host = detailHost(async () => Response.json({ error: 'unauthorized' }, { status: 401 }));
  host.button('Kaldırma adımını aç').props.onClick();
  host.nodes().find(node => node.props.id === 'lead-delete-confirm').props.onChange({ target: { value: 'SİL' } });
  host.button('Kişisel alanları kaldır').props.onClick();
  await settle();
  assert.equal(host.expired, true);
  assert.deepEqual(host.deleted, []);
});
