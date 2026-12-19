'use client';

import { useEffect, type RefObject } from 'react';
import type { gsap } from 'gsap';
import { registerGsap } from './gsap';
import { prefersReducedMotion } from './a11y';

/**
 * Runs `setup` inside a gsap.context scoped to `scope` unless motion is reduced.
 * When reduced motion switches on (A11y menu → html[data-motion]), the context is
 * reverted so everything jumps to its natural, fully visible end state.
 * When it switches off again nothing replays.
 */
export function useMotionContext(scope: RefObject<Element | null>, setup: (g: typeof gsap) => void): void {
  useEffect(() => {
    const g = registerGsap();
    let ctx: gsap.Context | null = null;
    if (!prefersReducedMotion()) {
      ctx = g.context(() => setup(g), scope.current ?? undefined);
    }
    const mo = new MutationObserver(() => {
      if (prefersReducedMotion() && ctx) {
        ctx.revert();
        ctx = null;
      }
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-motion'] });
    return () => {
      mo.disconnect();
      ctx?.revert();
    };
    // setup is intentionally run once on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
