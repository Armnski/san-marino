'use client';

import { useEffect, useState } from 'react';
import { site } from '@/config/site';
import { getDictionary, type Dictionary } from '@/i18n';
import type { Locale } from '@/i18n/locale';
import { formatWeeklyHours, getOpeningStatus, type OpeningStatus } from '@/lib/opening-hours';

function statusText(status: OpeningStatus, t: Dictionary): string {
  if (status.state === 'open') return t.status.open.replace('{time}', status.closesAt);
  if (status.state === 'opens-later-today') return t.status.opensAt.replace('{time}', status.opensAt);
  if (!status.next) return t.status.closedNone;
  if (status.next.isTomorrow) return t.status.closedTomorrow.replace('{time}', status.next.opensAt);
  return t.status.closedOpens
    .replace('{day}', t.weekdays[status.next.weekday])
    .replace('{time}', status.next.opensAt);
}

export function StatusBadge({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  // null until mounted: SSR and first render show the neutral hours, never an invented status.
  const [status, setStatus] = useState<OpeningStatus | null>(null);

  useEffect(() => {
    const update = () => setStatus(getOpeningStatus(site.hours, new Date()));
    update();
    const id = setInterval(update, 60_000);
    return () => clearInterval(id);
  }, []);

  const text = status ? statusText(status, t) : formatWeeklyHours(site.hours, locale);
  const dot =
    status?.state === 'open' ? 'bg-green' : status?.state === 'opens-later-today' ? 'bg-accent' : 'bg-on-bg-accent';

  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-fg/30 px-3 py-1 text-sm">
      {status && <span aria-hidden="true" className={`h-2.5 w-2.5 rounded-full ${dot}`} />}
      <span aria-live="polite">{text}</span>
    </span>
  );
}
