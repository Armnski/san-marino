'use client';

import { useRef } from 'react';
import { useMotionContext } from '@/lib/useMotionContext';

type Props = { variant: 'divider' | 'corner'; className?: string };

const P = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.25, vectorEffect: 'non-scaling-stroke' } as const;

/** Decorative line ornament, drawn once on entering the viewport. Colour via text utility (currentColor). */
export function Mandala({ variant, className }: Props) {
  const ref = useRef<SVGSVGElement>(null);
  useMotionContext(ref, (g) => {
    g.fromTo(
      'path',
      { drawSVG: '0%' },
      {
        drawSVG: '100%',
        duration: 1.6,
        ease: 'power2.inOut',
        stagger: 0.08,
        scrollTrigger: { trigger: ref.current, start: 'top 90%', once: true },
      },
    );
  });

  if (variant === 'corner') {
    return (
      <svg ref={ref} viewBox="0 0 80 80" aria-hidden="true" focusable="false" className={className}>
        <path {...P} d="M0 20 A20 20 0 0 0 20 0" />
        <path {...P} d="M0 40 A40 40 0 0 0 40 0" />
        <path {...P} d="M0 64 A64 64 0 0 0 64 0" />
        <path {...P} d="M0 0 L8 24 Q4 34 0 38" />
        <path {...P} d="M0 0 L24 8 Q34 4 38 0" />
        <path {...P} d="M0 0 Q26 26 46 46 Q50 28 40 40" />
        <path {...P} d="M20 0 Q30 14 22 22 Q14 30 0 20" />
        <path {...P} d="M40 0 Q50 22 42 42 Q22 50 0 40" />
      </svg>
    );
  }

  return (
    <svg ref={ref} viewBox="0 0 240 40" aria-hidden="true" focusable="false" className={className}>
      <path {...P} d="M0 20 H90" />
      <path {...P} d="M150 20 H240" />
      <path {...P} d="M120 18 C112 12 112 6 120 2 C128 6 128 12 120 18 Z" />
      <path {...P} d="M120 20 C108 18 102 12 100 8 C108 6 116 10 120 20 Z" />
      <path {...P} d="M120 20 C132 18 138 12 140 8 C132 6 124 10 120 20 Z" />
      <path {...P} d="M120 22 C108 22 100 26 96 32 C106 34 116 30 120 22 Z" />
      <path {...P} d="M120 22 C132 22 140 26 144 32 C134 34 124 30 120 22 Z" />
      <path {...P} d="M92 20 A28 28 0 0 1 148 20" />
      <path {...P} d="M92 20 A28 28 0 0 0 148 20" />
      <path {...P} d="M117 20 A3 3 0 1 0 123 20 A3 3 0 1 0 117 20" />
    </svg>
  );
}
