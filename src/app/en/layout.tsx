import type { ReactNode } from 'react';
import { fontClasses } from '@/lib/fonts';
import { A11yScript } from '@/components/A11yScript';
import { SiteShell } from '@/components/SiteShell';
import '../globals.css';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={fontClasses} data-cuisine="indian" suppressHydrationWarning>
      <head>
        <A11yScript />
      </head>
      <body>
        <SiteShell locale="en">{children}</SiteShell>
      </body>
    </html>
  );
}
