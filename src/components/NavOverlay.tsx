'use client';

import { useEffect, useRef, useState } from 'react';
import { getDictionary } from '@/i18n';
import type { Locale } from '@/i18n/locale';
import { LanguageSwitch } from './LanguageSwitch';
import { NavLink } from './NavLink';
import type { RouteKey } from '@/i18n/routes';

const NAV_KEYS = ['home', 'menu', 'order', 'reserve', 'celebrations', 'contact'] as const satisfies readonly RouteKey[];

export function NavOverlay({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) d.showModal(); // native modal: focus trap + Esc
    if (!open && d.open) d.close();
  }, [open]);

  // Close when the viewport grows past the mobile breakpoint.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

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
        aria-label={t.nav.openMenu}
        onClick={() => setOpen(true)}
        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-fg/40 bg-bg text-fg md:hidden"
      >
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      </button>
      <dialog
        data-lenis-prevent
        ref={dialogRef}
        aria-label={t.nav.mainLabel}
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
        className="m-0 h-full max-h-none w-full max-w-none bg-bg p-6 text-fg backdrop:bg-black/60"
      >
        <div className="flex justify-end">
          <button
            type="button"
            onClick={close}
            aria-label={t.nav.closeMenu}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-fg/40"
          >
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M5 5l14 14M19 5L5 19" />
            </svg>
          </button>
        </div>
        <nav aria-label={t.nav.mainLabel} className="mt-6">
          <ul className="space-y-2">
            {NAV_KEYS.map((key) => (
              <li key={key}>
                <NavLink
                  routeKey={key}
                  locale={locale}
                  onClick={() => setOpen(false)}
                  className="block min-h-11 py-2 font-display text-3xl aria-[current=page]:underline"
                >
                  {t.nav[key]}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-6">
          <LanguageSwitch locale={locale} className="inline-flex" />
        </div>
      </dialog>
    </>
  );
}
