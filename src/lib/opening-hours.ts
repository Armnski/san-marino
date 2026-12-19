export type WeekdayKey = 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun';
/** "HH:MM"; close > open, no window past midnight. */
export type TimeWindow = { open: string; close: string };
export type OpeningHours = {
  timezone: 'Europe/Berlin';
  weekly: Record<WeekdayKey, TimeWindow[]>;
  /** Keyed by YYYY-MM-DD; an empty array means closed. */
  exceptions: Record<string, TimeWindow[]>;
};
export type OpeningStatus =
  | { state: 'open'; closesAt: string }
  | { state: 'opens-later-today'; opensAt: string }
  | {
      state: 'closed';
      next: { weekday: WeekdayKey; isTomorrow: boolean; opensAt: string } | null;
    };

const WEEKDAYS: WeekdayKey[] = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];

function berlinParts(hours: OpeningHours, now: Date) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: hours.timezone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    weekday: 'short',
    hourCycle: 'h23',
  }).formatToParts(now);
  const get = (t: string) => parts.find((p) => p.type === t)!.value;
  const weekday = get('weekday').toLowerCase().slice(0, 3) as WeekdayKey;
  return {
    isoDate: `${get('year')}-${get('month')}-${get('day')}`,
    time: `${get('hour')}:${get('minute')}`,
    weekday,
  };
}

function addDays(isoDate: string, days: number): { isoDate: string; weekday: WeekdayKey } {
  const [y, m, d] = isoDate.split('-').map(Number);
  const date = new Date(Date.UTC(y, m - 1, d + days));
  return { isoDate: date.toISOString().slice(0, 10), weekday: WEEKDAYS[date.getUTCDay()] };
}

function weekdayOf(isoDate: string): WeekdayKey {
  return addDays(isoDate, 0).weekday;
}

export function windowsForDate(hours: OpeningHours, isoDate: string): TimeWindow[] {
  const exception = hours.exceptions[isoDate];
  if (exception) return exception;
  return hours.weekly[weekdayOf(isoDate)] ?? [];
}

// "HH:MM" strings compare correctly lexicographically.
export function getOpeningStatus(hours: OpeningHours, now: Date): OpeningStatus {
  const { isoDate, time } = berlinParts(hours, now);
  const today = [...windowsForDate(hours, isoDate)].sort((a, b) => a.open.localeCompare(b.open));

  const current = today.find((w) => time >= w.open && time < w.close);
  if (current) return { state: 'open', closesAt: current.close };

  const later = today.find((w) => w.open > time);
  if (later) return { state: 'opens-later-today', opensAt: later.open };

  for (let i = 1; i <= 7; i++) {
    const day = addDays(isoDate, i);
    const windows = [...windowsForDate(hours, day.isoDate)].sort((a, b) => a.open.localeCompare(b.open));
    if (windows.length > 0) {
      return {
        state: 'closed',
        next: { weekday: day.weekday, isTomorrow: i === 1, opensAt: windows[0].open },
      };
    }
  }
  return { state: 'closed', next: null };
}
