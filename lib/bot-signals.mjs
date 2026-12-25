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

// Sahte referans (referrer spam) kaynakları. Bu alan adları siteye gerçekten
// bağlantı vermiyor; botlar Referer başlığını taklit edip panelde "kaynak"
// olarak görünüyor. Yeni bir spam kaynağı görülürse buraya eklemek yeterli.
export const SPAM_REFERRER_HOSTS = ['aocr.org'];

/** Referans URL'si (veya alan adı) bilinen bir spam kaynağına mı ait? Alt alan adları da sayılır. */
export function isSpamReferrer(referrer, list = SPAM_REFERRER_HOSTS) {
  if (typeof referrer !== 'string' || referrer.trim() === '') return false;
  let host;
  try {
    host = new URL(referrer.includes('://') ? referrer : `https://${referrer}`).hostname.toLowerCase();
  } catch {
    return false;
  }
  return list.some((spam) => host === spam || host.endsWith(`.${spam}`));
}

// Bazı botlar sıradan bir Chrome gibi görünür (webdriver bayrağı yok, normal
// kullanıcı aracısı); sayfayı açıp hiçbir şeye dokunmadan çıkar. Bu yüzden
// Web Analytics ancak gerçek bir insan işareti görüldüğünde başlatılır:
// güvenilir bir fare/dokunma/klavye/kaydırma hareketi ya da sayfanın uzun
// süre görünür kalması.
export const HUMAN_SIGNAL_EVENTS = ['pointermove', 'pointerdown', 'touchstart', 'keydown', 'wheel', 'scroll'];
export const HUMAN_FALLBACK_VISIBLE_MS = 20000;

export function shouldStartAnalytics({ interacted, visibleMs }) {
  return Boolean(interacted) || Number(visibleMs) >= HUMAN_FALLBACK_VISIBLE_MS;
}
