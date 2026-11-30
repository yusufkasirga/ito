import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';
import ts from 'typescript';

const code = ts.transpileModule(readFileSync(new URL('../../app/components/ArticleFeedback.tsx', import.meta.url), 'utf8'), {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX },
}).outputText;
const context = { path: '/blog/test-guide', locale: 'en', revision: 'a'.repeat(64) };
function host(fetchImpl, locale = 'en') {
  const state = []; const requests = [];
  let cursor = 0; let sequence = 0;
  const jsx = (type, props) => ({ type, props: props ?? {} });
  const hooks = {
    useId: () => 'test-feedback',
    useState(initial) {
      const index = cursor++;
      if (!(index in state)) state[index] = initial;
      return [state[index], value => { state[index] = typeof value === 'function' ? value(state[index]) : value; }];
    },
    useRef(initial) {
      const index = cursor++;
      if (!(index in state)) state[index] = { current: initial };
      return state[index];
    },
  };
  const modules = { react: hooks, 'react/jsx-runtime': { jsx, jsxs: jsx }, './ArticleFeedback.module.css': { default: {} } };
  const evaluated = { exports: {} };
  vm.runInNewContext(code, { exports: evaluated.exports, AbortSignal,
    crypto: { randomUUID: () => `00000000-0000-4000-8000-${(++sequence).toString().padStart(12, '0')}` },
    require: name => { assert.ok(name in modules, `Unexpected dependency: ${name}`); return modules[name]; },
    fetch: async (url, options) => { requests.push({ url, body: JSON.parse(options.body) }); return fetchImpl(url, options); },
  });
  function render() { cursor = 0; return evaluated.exports.default({ context: { ...context, locale } }); }
  function nodes(tree = render()) {
    if (!tree || typeof tree !== 'object') return [];
    return [tree, ...[tree.props?.children].flat(Infinity).flatMap(child => nodes(child ?? null))];
  }
  const text = node => typeof node === 'string' ? node : node && typeof node === 'object' ? [node.props?.children].flat(Infinity).map(text).join('') : '';
  const buttons = () => nodes().filter(node => node.type === 'button' && node.props.type === 'button');
  const submit = () => nodes().find(node => node.type === 'form').props.onSubmit({ preventDefault() {} });
  return { nodes, text, buttons, submit, requests };
}
const settle = () => new Promise(resolve => setImmediate(resolve));

test('feedback UI has no personal-data fields and localizes all five published article languages', () => {
  for (const locale of ['en', 'de', 'es', 'ko', 'zh-CN']) {
    const view = host(() => assert.fail('Viewing a guide must not submit feedback'), locale);
    assert.equal(view.nodes()[0].props.lang, locale);
    assert.ok(view.text(view.nodes().find(node => node.type === 'h2')).length > 5);
    assert.equal(view.buttons().length, 2);
    assert.equal(view.nodes().some(node => ['input', 'textarea'].includes(node.type)), false);
    assert.equal(view.nodes().find(node => node.props.type === 'submit').props.disabled, true);
  }
});

test('feedback success waits for a confirmed save and repeated pending clicks send one request', async () => {
  let resolve;
  const view = host(() => new Promise(done => { resolve = done; }));
  view.buttons()[0].props.onClick();
  view.submit(); view.submit();
  assert.equal(view.requests.length, 1);
  assert.equal(view.nodes().find(node => node.type === 'fieldset').props.disabled, true);
  assert.equal(view.nodes().some(node => node.props.role === 'status'), false);
  resolve(Response.json({ success: true }));
  await settle();
  assert.equal(view.nodes().some(node => node.props.role === 'status'), true);
  assert.deepEqual(Object.keys(view.requests[0].body).sort(), ['helpful', 'locale', 'path', 'reason', 'requestId', 'revision']);
  assert.equal(view.requests[0].body.helpful, true);
  assert.equal(view.requests[0].body.reason, 'answered');
});

test('a failed feedback attempt keeps its decision and identity for a safe retry', async () => {
  let count = 0;
  const view = host(async () => Response.json(++count === 1 ? { error: 'unavailable' } : { success: true }, { status: count === 1 ? 503 : 200 }));
  view.buttons()[1].props.onClick();
  view.nodes().find(node => node.type === 'select').props.onChange({ target: { value: 'unclear' } });
  view.submit(); await settle();
  assert.ok(view.nodes().some(node => node.props.role === 'alert'));
  assert.equal(view.nodes().find(node => node.type === 'select').props.value, 'unclear');
  view.submit(); await settle();
  assert.deepEqual(view.requests[0], view.requests[1]);
  assert.equal(view.nodes().some(node => node.props.role === 'status'), true);
});

test('a changed article prompts a reload without recording feedback for a different version', async () => {
  const view = host(async () => Response.json({ error: 'article-changed' }, { status: 409 }));
  view.buttons()[0].props.onClick(); view.submit(); await settle();
  assert.ok(view.nodes().some(node => node.type === 'a' && node.props.href === context.path));
  assert.equal(view.nodes().some(node => node.props.role === 'status'), false);
});
