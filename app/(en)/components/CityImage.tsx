'use client';

import { useState } from 'react';
import Image from 'next/image';
import { destFocus } from '@/lib/imageFocus';
import { destinationPhotoPaths } from '@/lib/destinationPhotos';

/** Uses an explicit primary or a known local city photo, followed by a supplied fallback. */
export default function CityImage({
  slug,
  accent,
  alt,
  fallback,
  primary,
  priority = false,
  sizes = '100vw',
}: {
  slug: string;
  accent: string;
  alt: string;
  fallback?: string;
  primary?: string;
  priority?: boolean;
  /** Görselin ekrandaki genişliği — next/image doğru boyutu seçsin diye */
  sizes?: string;
}) {
  const destinationPath = `/images/dest/${slug}.jpg`;
  const sources = [primary || destinationPath, fallback].filter(
    (source): source is string => !!source && (!source.startsWith('/images/dest/') || destinationPhotoPaths.has(source)),
  );
  const [unavailable, setUnavailable] = useState<string[]>([]);
  const src = sources.find((source) => !unavailable.includes(source));
  const recordError = (source: string) =>
    setUnavailable((failed) => failed.includes(source) ? failed : [...failed, source]);
  // A supplied regional fallback illustrates the card; its title identifies the exact destination.
  const regionalFallback = src === fallback && src !== primary && src !== destinationPath && src?.startsWith('/images/dest/');

  return (
    <span style={{ position: 'absolute', inset: 0, zIndex: 0, overflow: 'hidden' }}>
      <span
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(130% 130% at 20% 15%, ${accent} 0%, #0a1a2b 60%, #071726 100%)`,
        }}
      />
      <span
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'radial-gradient(rgba(255,250,241,.05) 1px, transparent 1px)',
          backgroundSize: '18px 18px',
          opacity: 0.5,
        }}
      />
      {src && (
        <Image
          key={src}
          src={src}
          alt={regionalFallback ? '' : alt}
          fill
          sizes={sizes}
          preload={priority}
          onError={() => recordError(src)}
          // An image can fail before React attaches the error handler.
          ref={(el) => {
            if (el?.complete && el.naturalWidth === 0) recordError(src);
          }}
          style={{ objectFit: 'cover', objectPosition: src === destinationPath ? destFocus(slug) : '50% 50%' }}
        />
      )}
    </span>
  );
}
