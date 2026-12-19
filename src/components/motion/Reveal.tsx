'use client';

import { useRef, type ReactNode } from 'react';
import { useMotionContext } from '@/lib/useMotionContext';

type Props = {
  as?: 'div' | 'p' | 'section' | 'li' | 'span' | 'h2' | 'h3';
  delay?: number;
  className?: string;
  children: ReactNode;
};

/** Fades/slides content in once on entering the viewport. Fully visible without JS or with reduced motion. */
export function Reveal({ as = 'div', delay = 0, className, children }: Props) {
  const ref = useRef<HTMLElement>(null);
  useMotionContext(ref, (g) => {
    g.fromTo(
      ref.current,
      { opacity: 0, y: 16 },
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        delay,
        ease: 'power2.out',
        clearProps: 'opacity,transform',
        scrollTrigger: { trigger: ref.current, start: 'top 90%', once: true },
      },
    );
  });
  const Tag = as as 'div';
  return (
    <Tag ref={ref as React.RefObject<HTMLDivElement>} className={className}>
      {children}
    </Tag>
  );
}
