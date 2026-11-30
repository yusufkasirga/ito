'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';

export default function HomeSectionLink({ targetId, className, children }: {
  targetId: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={`#${targetId}`}
      className={className}
      prefetch={false}
      onNavigate={() => document.getElementById(targetId)?.focus({ preventScroll: true })}
    >
      {children}
    </Link>
  );
}
