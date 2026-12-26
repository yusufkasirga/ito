'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';

export default function HomeSectionLink({ targetId, className, onNavigate, children }: {
  targetId: string;
  className?: string;
  onNavigate?: () => void;
  children: ReactNode;
}) {
  return (
    <Link
      href={`#${targetId}`}
      className={className}
      prefetch={false}
      onNavigate={() => {
        onNavigate?.();
        const target = document.getElementById(targetId);
        target?.focus({ preventScroll: true });
        if (location.hash === '#' + targetId) target?.scrollIntoView({ block: 'start' });
      }}
    >
      {children}
    </Link>
  );
}
