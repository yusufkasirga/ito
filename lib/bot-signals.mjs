// Tarayıcı tarafında bot/otomasyon izi arayan küçük, saf yardımcılar.
// Vercel Web Analytics yalnızca JavaScript çalıştıran istemcileri sayar;
// başsız (headless) tarayıcıyla gezen botlar da JS çalıştırdığı için
// "ziyaretçi" gibi görünür. Bu dosya o kayıtları kaynakta elemek için.

const BOT_UA = /\bbot\b|bot\/|bot;|crawl|spider|slurp|headless|lighthouse|pagespeed|prerender|phantomjs|puppeteer|playwright|selenium|facebookexternalhit|meta-externalagent|meta-webindexer|google-inspectiontool|googleother|bingpreview|ahrefs|semrush|python-requests|curl\/|wget\//i;

/** Kullanıcı aracısı (user agent) metni bilinen bir bot/otomasyon izi taşıyor mu? */
export function isBotUserAgent(ua) {
  if (typeof ua !== 'string' || ua.trim() === '') return true;
  return BOT_UA.test(ua);
}

/**
 * navigator benzeri bir nesneden "büyük olasılıkla otomasyon" kararı verir.
 * Selenium/Puppeteer/Playwright varsayılan olarak navigator.webdriver = true bildirir.
 */
export function isLikelyAutomation(nav) {
  if (!nav) return true;
  if (nav.webdriver === true) return true;
  return isBotUserAgent(nav.userAgent);
}

/** Etkileşim + görünür süre eşiği: gerçek okur sayılmak için ikisi birden gerekir. */
export const ENGAGED_MIN_VISIBLE_MS = 8000;

export function isEngaged({ visibleMs, interacted }) {
  return Boolean(interacted) && Number(visibleMs) >= ENGAGED_MIN_VISIBLE_MS;
}
