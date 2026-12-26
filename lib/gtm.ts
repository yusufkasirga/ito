// Google Tag Manager kapsayıcısı. GA4 ve diğer etiketler GTM panelinde yönetilir.
export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID ?? 'GTM-KWW6VC9T';

// Avrupa Ekonomik Alanı, Birleşik Krallık ve İsviçre: rıza bandı olmadan
// analitik ve reklam çerezleri varsayılan olarak kapalı (Consent Mode v2).
// GA4 bu ziyaretçiler için çerezsiz, kimliksiz ping gönderir.
const CONSENT_REGIONS = [
  'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IE', 'IT',
  'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE', 'IS', 'LI', 'NO',
  'GB', 'CH',
];

// GTM betiği (yaklaşık 190 KB) sayfa açılırken değil, ziyaretçinin ilk
// hareketinde iner; hiç hareket yoksa 20 sn sonra. Böylece telefonda ilk
// çizim ve ilk dokunuş bu betikle yarışmaz. Kural Web Analytics kapısıyla
// aynı mantıktadır (lib/bot-signals.mjs).
// İşaret sekme boyunca hatırlanır; sonraki sayfalarda GTM hemen yüklenir.
// Rıza varsayılanları ve dataLayer hemen kurulur, erken olaylar kuyrukta bekler.
// 'scroll' bilerek yok: sayfanın kendi kaydırması da güvenilir olay üretir (şehir
// sayfalarındaki şeritler gibi); dokunma, tekerlek ve tuş gerçek kaydırmayı zaten yakalar.
const GTM_SIGNAL_EVENTS = ['pointermove', 'pointerdown', 'touchstart', 'keydown', 'wheel'];
const GTM_FALLBACK_MS = 20000;
const GTM_SEEN_KEY = 'ito:gtm';

/** <head> içine yazılan başlatma betiği: rıza varsayılanları, ardından GTM. */
export function gtmBootstrap(id: string = GTM_ID): string {
  return `(function(w,d,s,l,i){
if(/^\\/admin(\\/|$)/.test(w.location.pathname))return;
w[l]=w[l]||[];function g(){w[l].push(arguments);}
g('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',region:${JSON.stringify(CONSENT_REGIONS)}});
g('consent','default',{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted',analytics_storage:'granted'});
g('set','url_passthrough',false);
var ev=${JSON.stringify(GTM_SIGNAL_EVENTS)},o={capture:true,passive:true},done=false,t;
function load(){if(done)return;done=true;clearTimeout(t);
ev.forEach(function(n){w.removeEventListener(n,sig,o);});
try{w.sessionStorage.setItem(${JSON.stringify(GTM_SEEN_KEY)},'1');}catch(e){}
w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});
var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;
j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f);}
function sig(e){if(e.isTrusted)load();}
var seen=false;try{seen=w.sessionStorage.getItem(${JSON.stringify(GTM_SEEN_KEY)})==='1';}catch(e){}
if(seen){load();return;}
ev.forEach(function(n){w.addEventListener(n,sig,o);});
t=setTimeout(load,${GTM_FALLBACK_MS});
})(window,document,'script','dataLayer',${JSON.stringify(id)});`;
}

type DataLayerWindow = Window & { dataLayer?: unknown[] };

/** Sitedeki dönüşüm olaylarını GTM'e iletir (GA4'te olay olarak kullanılır). */
export function pushDataLayer(event: string, params: Record<string, string> = {}): void {
  if (typeof window === 'undefined') return;
  const w = window as DataLayerWindow;
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event, ...params });
}
