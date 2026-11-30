'use client';

import { useState } from 'react';
import type { ArticleFeedbackSummary as Summary } from '@/lib/article-feedback-store.mjs';

const reasons: Record<string, string> = { answered: 'Yanıt bulundu', 'missing-information': 'Eksik bilgi', unclear: 'Anlaşılmıyor', outdated: 'Güncellik', 'broken-link': 'Bozuk bağlantı', 'wrong-language': 'Dil' };

export default function ArticleFeedbackSummary() {
  const [summary, setSummary] = useState<Summary | { enabled: false } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  async function load() {
    if (loading) return;
    setLoading(true); setError('');
    try {
      const response = await fetch('/api/admin/article-feedback', { credentials: 'same-origin', cache: 'no-store', signal: AbortSignal.timeout(15000) });
      if (response.status === 401) { setSummary(null); setError('Oturum sona erdi. Özeti görmek için yeniden giriş yap.'); return; }
      const result = await response.json();
      if (!response.ok || (result.enabled !== false && (!Array.isArray(result.rows) || !Number.isInteger(result.sampled)))) throw new Error('summary');
      setSummary(result);
    } catch { setError('Geri bildirim özeti yüklenemedi. Tekrar deneyebilirsin.'); }
    finally { setLoading(false); }
  }
  return <section className="admin-feedback-summary" aria-labelledby="admin-feedback-title" aria-busy={loading}>
    <div><h2 id="admin-feedback-title">Makale geri bildirimleri</h2><button type="button" className="admin-secondary" onClick={() => void load()} disabled={loading}>{loading ? 'Yükleniyor…' : 'Özeti yükle'}</button></div>
    {error && <p className="admin-error" role="alert">{error}</p>}
    {summary?.enabled === false && <p role="status">Makale geri bildirimi henüz etkin değil.</p>}
    {summary?.enabled && <>
      <p>{summary.sampled} yanıt incelendi: {summary.helpful} yanıt buldu, {summary.notHelpful} geliştirme istedi. Aynı ziyaretçi birden fazla yanıt verebilir.</p>
      {summary.sampleLimited && <p className="admin-notice">Özet sınırlı bir örnektir: taranan en fazla 2.000 kayıt içinden en çok 500 yanıt. Toplam site sonucu olarak kullanılmamalıdır.</p>}
      {!summary.rows.length ? <p>Henüz kayıtlı geri bildirim yok.</p> : <div className="admin-feedback-table" tabIndex={0} role="region" aria-label="Makale geri bildirim tablosu"><table>
        <caption>Geliştirme isteyen yanıt sayısına göre ilk 20 makale sürümü</caption>
        <thead><tr><th scope="col">Makale ve sürüm</th><th scope="col">Dil</th><th scope="col">Yanıt buldu</th><th scope="col">Geliştirme istedi</th><th scope="col">Nedenler</th></tr></thead>
        <tbody>{summary.rows.slice(0, 20).map(row => <tr key={`${row.path}:${row.revision}`}>
          <th scope="row"><a href={row.path} target="_blank" rel="noopener noreferrer">{row.path}<span className="admin-sr-only"> (yeni sekme)</span></a><small>Sürüm {row.revision.slice(0, 8)}</small></th>
          <td>{row.locale}</td><td>{row.helpful}</td><td>{row.notHelpful}</td><td>{Object.entries(row.reasons).map(([reason, count]) => `${reasons[reason] ?? reason}: ${count}`).join(' · ')}</td>
        </tr>)}</tbody>
      </table></div>}
    </>}
  </section>;
}
