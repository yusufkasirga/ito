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

/** <head> içine yazılan başlatma betiği: rıza varsayılanları, ardından GTM. */
export function gtmBootstrap(id: string = GTM_ID): string {
  return `(function(w,d,s,l,i){
if(/^\\/admin(\\/|$)/.test(w.location.pathname))return;
w[l]=w[l]||[];function g(){w[l].push(arguments);}
g('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',region:${JSON.stringify(CONSENT_REGIONS)}});
g('consent','default',{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted',analytics_storage:'granted'});
g('set','url_passthrough',false);
w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});
var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;
j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f);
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
