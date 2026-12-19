'use client';

import { useEffect, type ReactNode } from 'react';
import Lenis from 'lenis';
import { registerGsap, ScrollTrigger } from '@/lib/gsap';
import { prefersReducedMotion } from '@/lib/a11y';

/** Lenis smooth scrolling, off under reduced motion (OS or A11y switch). */
export function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    const gsap = registerGsap();
    let lenis: Lenis | null = null;
    const tick = (time: number) => lenis?.raf(time * 1000);

    const start = () => {
      if (lenis) return;
      lenis = new Lenis();
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    };
    const stop = () => {
      if (!lenis) return;
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenis = null;
      gsap.ticker.lagSmoothing(500, 33);
    };
    const sync = () => (prefersReducedMotion() ? stop() : start());

    sync();
    const mo = new MutationObserver(sync);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-motion'] });
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    mq.addEventListener('change', sync);
    return () => {
      mo.disconnect();
      mq.removeEventListener('change', sync);
      stop();
    };
  }, []);

  return <>{children}</>;
}
