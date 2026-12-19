'use client';

import { useEffect, useRef, useState } from 'react';
import { getDictionary } from '@/i18n';
import type { Locale } from '@/i18n/locale';
import {
  applyA11yPrefs,
  defaultA11yPrefs,
  loadA11yPrefs,
  saveA11yPrefs,
  type A11yPrefs,
} from '@/lib/a11y';

const SCALE_LABELS = ['A', 'A+', 'A++'] as const;

export function A11yMenu({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).a11y;
  const [open, setOpen] = useState(false);
  const [prefs, setPrefs] = useState<A11yPrefs>(defaultA11yPrefs);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    // Sync React state with what the pre-paint script already applied.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPrefs(loadA11yPrefs());
  }, []);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) d.showModal(); // native modal: focus trap + Esc
    if (!open && d.open) d.close();
  }, [open]);

  function update(next: A11yPrefs) {
    setPrefs(next);
    saveA11yPrefs(next);
    applyA11yPrefs(document.documentElement, next);
  }

  function close() {
    setOpen(false);
    triggerRef.current?.focus();
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label={t.open}
        onClick={() => setOpen(true)}
        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-fg/40 bg-bg text-fg"
      >
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
          <circle cx="12" cy="4.5" r="2" />
          <path d="M4 8.5h16v2h-6v4l2 6.5h-2.2L12 15.5 10.2 21H8l2-6.5v-4H4z" />
        </svg>
      </button>
      <dialog
        data-lenis-prevent
        ref={dialogRef}
        aria-labelledby="a11y-title"
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        className="m-auto w-[min(92vw,26rem)] rounded-lg border border-fg/30 bg-bg p-0 text-fg backdrop:bg-black/60"
      >
        <div className="p-6">
        <div className="flex items-center justify-between">
          <h2 id="a11y-title" className="font-display text-xl">
            {t.menuTitle}
          </h2>
          <button type="button" onClick={close} className="min-h-11 px-3 underline">
            {t.close}
          </button>
        </div>

        <div className="mt-5 space-y-5">
          <div role="group" aria-labelledby="a11y-scale">
            <p id="a11y-scale" className="mb-2 font-semibold">
              {t.largeText}
            </p>
            <div className="flex gap-2">
              {SCALE_LABELS.map((label, i) => (
                <button
                  key={label}
                  type="button"
                  aria-pressed={prefs.fontScale === i}
                  onClick={() => update({ ...prefs, fontScale: i as 0 | 1 | 2 })}
                  className="min-h-11 min-w-11 flex-1 rounded border border-fg px-3 aria-pressed:bg-primary aria-pressed:text-on-primary"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <Toggle
            label={t.highContrast}
            checked={prefs.contrast}
            onChange={(v) => update({ ...prefs, contrast: v })}
          />
          <Toggle
            label={t.reduceMotion}
            checked={prefs.reduceMotion}
            onChange={(v) => update({ ...prefs, reduceMotion: v })}
          />
          <Toggle
            label={t.readableFont}
            checked={prefs.readable}
            onChange={(v) => update({ ...prefs, readable: v })}
          />
        </div>

        <button
          type="button"
          onClick={() => update({ ...defaultA11yPrefs })}
          className="mt-6 min-h-11 rounded border border-fg px-4"
        >
          {t.reset}
        </button>
        </div>
      </dialog>
    </>
  );
}

function Toggle({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label className="flex min-h-11 cursor-pointer items-center justify-between gap-4">
      <span className="font-semibold">{label}</span>
      <input
        type="checkbox"
        role="switch"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="h-6 w-6 accent-[var(--c-on-bg-accent)]"
      />
    </label>
  );
}
