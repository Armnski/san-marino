'use client';

import { useEffect, useState } from 'react';
import type { MenuCategory } from '@/lib/menu';

export function MenuCategoryNav({ categories, label }: { categories: MenuCategory[]; label: string }) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const els = categories
      .map((c) => document.getElementById(`cat-${c.id}`))
      .filter((e): e is HTMLElement => !!e);
    if (els.length === 0 || typeof IntersectionObserver === 'undefined') return;
    const visible = new Set<string>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target.id);
          else visible.delete(e.target.id);
        }
        const first = els.find((el) => visible.has(el.id));
        if (first) setActive(first.id.replace('cat-', ''));
      },
      { rootMargin: '-72px 0px -60% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [categories]);

  return (
    <nav aria-label={label} className="bg-bg/95 border-fg/15 sticky top-0 z-20 mt-4 -mx-4 border-b px-4 backdrop-blur">
      <ul className="flex gap-2 overflow-x-auto py-2">
        {categories.map((c) => {
          const on = active === c.id;
          return (
            <li key={c.id} className="shrink-0">
              <a
                href={`#cat-${c.id}`}
                aria-current={on ? 'location' : undefined}
                className={`inline-flex min-h-11 items-center rounded-full border px-4 text-sm font-semibold ${
                  on ? 'bg-primary text-on-primary border-primary' : 'border-fg/40 hover:bg-fg/10'
                }`}
              >
                {c.title}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
