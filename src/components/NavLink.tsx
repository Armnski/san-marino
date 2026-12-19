'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import { routeKeyForPath, routes, type RouteKey } from '@/i18n/routes';
import type { Locale } from '@/i18n/locale';

export function NavLink({
  routeKey,
  locale,
  className,
  onClick,
  children,
}: {
  routeKey: RouteKey;
  locale: Locale;
  className?: string;
  onClick?: () => void;
  children: ReactNode;
}) {
  const current = routeKeyForPath(usePathname() ?? '') === routeKey;
  return (
    <Link href={routes[routeKey][locale]} aria-current={current ? 'page' : undefined} onClick={onClick} className={className}>
      {children}
    </Link>
  );
}
