'use client';

import { useEffect } from 'react';
import { track } from '@vercel/analytics';
import { pushDataLayer } from '@/lib/gtm';

/**
 * WhatsApp tıklama ölçümü (denetim bulgusu Y-01).
 *
 * Sitenin tek dönüşüm noktası WhatsApp bağlantıları. Bu bileşen tek bir
 * belge düzeyi dinleyici kurar; her wa.me bağlantısına ayrı ayrı onClick
 * eklemek gerekmez, yeni eklenen butonlar da otomatik kapsanır.
 *
 * Gizlilik: sunucuya kişisel veri gitmez. Yalnızca hangi bölümden tıklandığı,
 * sayfa yolu ve dil gönderilir — form içeriği veya kullanıcı bilgisi değil.
 * Aynı olay GTM dataLayer'ına da gönderilir (GA4 dönüşümü için).
 */
export default function WhatsAppTracker() {
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const el = e.target as HTMLElement | null;
      const link = el?.closest?.('a[href*="wa.me"]') as HTMLAnchorElement | null;
      if (!link) return;

      // Kaynak: önce açık etiket, sonra en yakın bölüm/landmark
      const explicit = link.closest('[data-wa-source]')?.getAttribute('data-wa-source');
      const section = link.closest('section')?.id;
      const landmark = link.closest('header') ? 'header'
        : link.closest('footer') ? 'footer'
        : link.closest('nav') ? 'nav'
        : null;
      const floating = link.classList.contains('wa-btn') ? 'floating-button' : null;

      const source = explicit || floating || section || landmark || 'other';

      const path = window.location.pathname;
      const locale = path.startsWith('/de') ? 'de' : path.startsWith('/ru') ? 'ru' : 'en';

      track('whatsapp_click', { source, locale, path });
      pushDataLayer('whatsapp_click', { wa_source: source, locale });
    }

    document.addEventListener('click', onClick, { capture: true });
    return () => document.removeEventListener('click', onClick, { capture: true });
  }, []);

  return null;
}
