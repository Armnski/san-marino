import { describe, expect, it } from 'vitest';
import {
  A11Y_STORAGE_KEY,
  a11yInitScript,
  applyA11yPrefs,
  parseA11yPrefs,
  type A11yPrefs,
} from './a11y';

const defaults: A11yPrefs = { fontScale: 0, contrast: false, reduceMotion: false, readable: false };

function fakeEl() {
  const attrs: Record<string, string> = {};
  return {
    attrs,
    setAttribute: (k: string, v: string) => {
      attrs[k] = v;
    },
    removeAttribute: (k: string) => {
      delete attrs[k];
    },
  };
}

describe('parseA11yPrefs', () => {
  it('returns defaults for null', () => expect(parseA11yPrefs(null)).toEqual(defaults));
  it('parses partial prefs', () =>
    expect(parseA11yPrefs('{"fontScale":2,"contrast":true}')).toEqual({
      ...defaults,
      fontScale: 2,
      contrast: true,
    }));
  it('returns defaults for invalid JSON', () => expect(parseA11yPrefs('kaputt')).toEqual(defaults));
  it('returns defaults for non-object JSON', () => expect(parseA11yPrefs('null')).toEqual(defaults));
  it('resets out-of-range fontScale to 0', () =>
    expect(parseA11yPrefs('{"fontScale":7}').fontScale).toBe(0));
  it('ignores non-boolean flags', () =>
    expect(parseA11yPrefs('{"contrast":"yes","readable":1}')).toEqual(defaults));
});

describe('applyA11yPrefs', () => {
  it('sets attributes', () => {
    const el = fakeEl();
    applyA11yPrefs(el as unknown as HTMLElement, {
      fontScale: 1,
      contrast: true,
      reduceMotion: true,
      readable: true,
    });
    expect(el.attrs).toEqual({
      'data-font-scale': '1',
      'data-contrast': 'high',
      'data-motion': 'reduce',
      'data-readable': 'true',
    });
  });
  it('removes attributes for defaults', () => {
    const el = fakeEl();
    applyA11yPrefs(el as unknown as HTMLElement, { fontScale: 2, contrast: true, reduceMotion: true, readable: true });
    applyA11yPrefs(el as unknown as HTMLElement, defaults);
    expect(el.attrs).toEqual({});
  });
});

describe('a11yInitScript', () => {
  it('is valid standalone JS that applies stored prefs', () => {
    const el = fakeEl();
    const store: Record<string, string> = {
      [A11Y_STORAGE_KEY]: '{"fontScale":2,"contrast":true}',
    };
    new Function('document', 'localStorage', a11yInitScript)(
      { documentElement: el },
      { getItem: (k: string) => store[k] ?? null },
    );
    expect(el.attrs['data-font-scale']).toBe('2');
    expect(el.attrs['data-contrast']).toBe('high');
  });
  it('does not throw when storage is unavailable', () => {
    const el = fakeEl();
    expect(() =>
      new Function('document', 'localStorage', a11yInitScript)(
        { documentElement: el },
        { getItem: () => { throw new Error('denied'); } },
      ),
    ).not.toThrow();
  });
});
