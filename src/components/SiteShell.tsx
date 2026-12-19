import type { ReactNode } from 'react';
import type { Locale } from '@/i18n/locale';
import { SmoothScroll } from './motion/SmoothScroll';
import { ActionBar } from './ActionBar';
import { Footer } from './Footer';
import { Header } from './Header';
import { StatusBadge } from './StatusBadge';
import { SkipLink } from './SkipLink';

export function SiteShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <SmoothScroll>
      <SkipLink locale={locale} />
      <Header locale={locale} />
      <main id="main" tabIndex={-1}>
        <div className="mx-auto max-w-6xl px-4 pt-3">
          <StatusBadge locale={locale} />
        </div>
        {children}
      </main>
      <Footer locale={locale} />
      <ActionBar locale={locale} />
    </SmoothScroll>
  );
}
