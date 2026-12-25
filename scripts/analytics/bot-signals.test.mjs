import assert from 'node:assert/strict';
import test from 'node:test';
import { isBotUserAgent, isLikelyAutomation, isEngaged, ENGAGED_MIN_VISIBLE_MS } from '../../lib/bot-signals.mjs';

const chromeWin = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const iphone = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1';

test('normal tarayıcılar bot sayılmaz', () => {
  assert.equal(isBotUserAgent(chromeWin), false);
  assert.equal(isBotUserAgent(iphone), false);
  assert.equal(isLikelyAutomation({ webdriver: false, userAgent: iphone }), false);
});

test('bilinen botlar ve başsız tarayıcılar yakalanır', () => {
  for (const ua of [
    'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)',
    'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; GPTBot/1.2; +https://openai.com/gptbot)',
    'meta-webindexer/1.1 (+https://developers.facebook.com/docs/sharing/webmasters/crawler)',
    'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/131.0.0.0 Safari/537.36',
    'Mozilla/5.0 (compatible; AhrefsBot/7.0; +http://ahrefs.com/robot/)',
    'Mozilla/5.0 (Linux; Android 11; moto g power (2022)) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Mobile Safari/537.36 Chrome-Lighthouse',
    '',
  ]) assert.equal(isBotUserAgent(ua), true, ua);
});

test('webdriver bayrağı tek başına otomasyon sayılır', () => {
  assert.equal(isLikelyAutomation({ webdriver: true, userAgent: chromeWin }), true);
  assert.equal(isLikelyAutomation(undefined), true);
});

test('etkileşimli ziyaret için hem etkileşim hem süre gerekir', () => {
  assert.equal(isEngaged({ visibleMs: ENGAGED_MIN_VISIBLE_MS, interacted: true }), true);
  assert.equal(isEngaged({ visibleMs: ENGAGED_MIN_VISIBLE_MS - 1, interacted: true }), false);
  assert.equal(isEngaged({ visibleMs: 60_000, interacted: false }), false);
});

test('sahte referans kaynakları elenir, gerçek kaynaklar kalır', async () => {
  const { isSpamReferrer } = await import('../../lib/bot-signals.mjs');
  assert.equal(isSpamReferrer('https://www.aocr.org/?'), true);
  assert.equal(isSpamReferrer('https://aocr.org/'), true);
  assert.equal(isSpamReferrer('aocr.org'), true);
  assert.equal(isSpamReferrer('https://www.google.com/'), false);
  assert.equal(isSpamReferrer('https://notaocr.org/'), false);
  assert.equal(isSpamReferrer(''), false);
  assert.equal(isSpamReferrer('::bozuk'), false);
});

test('analitik yalnızca insan işaretiyle başlar', async () => {
  const { shouldStartAnalytics, HUMAN_FALLBACK_VISIBLE_MS } = await import('../../lib/bot-signals.mjs');
  assert.equal(shouldStartAnalytics({ interacted: false, visibleMs: 0 }), false);
  assert.equal(shouldStartAnalytics({ interacted: false, visibleMs: HUMAN_FALLBACK_VISIBLE_MS - 1 }), false);
  assert.equal(shouldStartAnalytics({ interacted: true, visibleMs: 0 }), true);
  assert.equal(shouldStartAnalytics({ interacted: false, visibleMs: HUMAN_FALLBACK_VISIBLE_MS }), true);
});
