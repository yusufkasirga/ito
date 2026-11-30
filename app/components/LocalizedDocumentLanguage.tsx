'use client';

import { useEffect } from 'react';

export default function LocalizedDocumentLanguage({ locale }: { locale: 'de' | 'ru' }) {
  useEffect(() => {
    const previous = document.documentElement.lang;
    document.documentElement.lang = locale;
    return () => { document.documentElement.lang = previous; };
  }, [locale]);
  return null;
}
