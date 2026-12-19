import { describe, it, expect } from 'vitest';
import { formatWeeklyHours, getOpeningStatus, windowsForDate, type OpeningHours, type WeekdayKey } from './opening-hours';
import { site } from '@/config/site';

const berlin = (local: string, offset = '+01:00') => new Date(`${local}:00${offset}`);
const hours = site.hours;

describe('getOpeningStatus', () => {
  it('open at 12:00', () => {
    expect(getOpeningStatus(hours, berlin('2026-12-19T12:00'))).toEqual({ state: 'open', closesAt: '14:30' });
  });
  it('close is exclusive: 14:30 opens later today', () => {
    expect(getOpeningStatus(hours, berlin('2026-12-19T14:30'))).toEqual({ state: 'opens-later-today', opensAt: '17:00' });
  });
  it('11:29 opens at 11:30', () => {
    expect(getOpeningStatus(hours, berlin('2026-12-19T11:29'))).toEqual({ state: 'opens-later-today', opensAt: '11:30' });
  });
  it('17:00 is open', () => {
    expect(getOpeningStatus(hours, berlin('2026-12-19T17:00'))).toEqual({ state: 'open', closesAt: '22:30' });
  });
  it('22:30 closed, opens tomorrow', () => {
    expect(getOpeningStatus(hours, berlin('2026-12-19T22:30'))).toEqual({
      state: 'closed',
      next: { weekday: 'sun', isTomorrow: true, opensAt: '11:30' },
    });
  });
  it('summer time: open at 22:00 closes 22:30', () => {
    expect(getOpeningStatus(hours, berlin('2026-07-01T22:00', '+02:00'))).toEqual({ state: 'open', closesAt: '22:30' });
  });
  it('day of DST change (2026-03-29) uses Berlin local time', () => {
    expect(getOpeningStatus(hours, berlin('2026-03-29T12:00', '+02:00'))).toEqual({ state: 'open', closesAt: '14:30' });
  });
  it('exception closes 12/24', () => {
    const h: OpeningHours = { ...hours, exceptions: { '2026-12-24': [] } };
    expect(getOpeningStatus(h, berlin('2026-12-24T12:00'))).toEqual({
      state: 'closed',
      next: { weekday: 'fri', isTomorrow: true, opensAt: '11:30' },
    });
  });
  it('no windows at all → closed, next null', () => {
    const empty = Object.fromEntries(
      ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'].map((d) => [d, []]),
    ) as Record<WeekdayKey, []>;
    const h: OpeningHours = { timezone: 'Europe/Berlin', weekly: empty, exceptions: {} };
    expect(getOpeningStatus(h, berlin('2026-12-19T12:00'))).toEqual({ state: 'closed', next: null });
  });
});

describe('windowsForDate', () => {
  it('weekly entry', () => {
    expect(windowsForDate(hours, '2026-12-19')).toEqual([
      { open: '11:30', close: '14:30' },
      { open: '17:00', close: '22:30' },
    ]);
  });
  it('exception beats weekly', () => {
    const h: OpeningHours = { ...hours, exceptions: { '2026-12-19': [{ open: '12:00', close: '13:00' }] } };
    expect(windowsForDate(h, '2026-12-19')).toEqual([{ open: '12:00', close: '13:00' }]);
  });
});

describe('formatWeeklyHours', () => {
  it('collapses identical days (de)', () => {
    expect(formatWeeklyHours(site.hours, 'de')).toBe('Täglich 11:30–14:30 & 17:00–22:30');
  });
  it('collapses identical days (en)', () => {
    expect(formatWeeklyHours(site.hours, 'en')).toBe('Daily 11:30–14:30 & 17:00–22:30');
  });
  it('lists per day when days differ', () => {
    const h: OpeningHours = {
      ...site.hours,
      weekly: { ...site.hours.weekly, mon: [] , sun: [{ open: '12:00', close: '22:00' }] },
    };
    const s = formatWeeklyHours(h, 'en');
    expect(s).toContain('Monday closed');
    expect(s).toContain('Sunday 12:00–22:00');
    expect(s).toContain('Tuesday 11:30–14:30 & 17:00–22:30');
  });
});
