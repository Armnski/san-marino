export type A11yPrefs = {
  fontScale: 0 | 1 | 2;
  contrast: boolean;
  reduceMotion: boolean;
  readable: boolean;
};

export const A11Y_STORAGE_KEY = 'sm-a11y';

export const defaultA11yPrefs: A11yPrefs = {
  fontScale: 0,
  contrast: false,
  reduceMotion: false,
  readable: false,
};

// NOTE: parseA11yPrefs and applyA11yPrefs are serialized with .toString() into
// the pre-paint inline script. They must stay self-contained (no references to
// module-level values or helpers) and use plain syntax only.
export function parseA11yPrefs(raw: string | null): A11yPrefs {
  const out: A11yPrefs = { fontScale: 0, contrast: false, reduceMotion: false, readable: false };
  if (!raw) return out;
  try {
    const o = JSON.parse(raw);
    if (o && typeof o === 'object') {
      if (o.fontScale === 1 || o.fontScale === 2) out.fontScale = o.fontScale;
      if (o.contrast === true) out.contrast = true;
      if (o.reduceMotion === true) out.reduceMotion = true;
      if (o.readable === true) out.readable = true;
    }
  } catch {
    // fall through to defaults
  }
  return out;
}

export function applyA11yPrefs(el: HTMLElement, p: A11yPrefs): void {
  const set = (name: string, value: string | null) => {
    if (value === null) el.removeAttribute(name);
    else el.setAttribute(name, value);
  };
  set('data-font-scale', p.fontScale ? String(p.fontScale) : null);
  set('data-contrast', p.contrast ? 'high' : null);
  set('data-motion', p.reduceMotion ? 'reduce' : null);
  set('data-readable', p.readable ? 'true' : null);
}

/** Generated from the tested functions above; runs before first paint. */
export const a11yInitScript = `try{var p=(${parseA11yPrefs.toString()})(localStorage.getItem(${JSON.stringify(
  A11Y_STORAGE_KEY,
)}));(${applyA11yPrefs.toString()})(document.documentElement,p)}catch(e){}`;

export function loadA11yPrefs(): A11yPrefs {
  try {
    return parseA11yPrefs(window.localStorage.getItem(A11Y_STORAGE_KEY));
  } catch {
    return { ...defaultA11yPrefs };
  }
}

export function saveA11yPrefs(p: A11yPrefs): void {
  try {
    window.localStorage.setItem(A11Y_STORAGE_KEY, JSON.stringify(p));
  } catch {
    // storage unavailable
  }
}

/** Browser only. */
export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    document.documentElement.getAttribute('data-motion') === 'reduce'
  );
}
