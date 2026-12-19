import type { ReactNode } from 'react';
import { fontClasses } from '@/lib/fonts';
import { A11yScript } from '@/components/A11yScript';
import { A11yMenu } from '@/components/A11yMenu';
import '../globals.css';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="de" className={fontClasses} data-cuisine="indian" suppressHydrationWarning>
      <head>
        <A11yScript />
      </head>
      <body>
        {/* Temporary placement; Task 6 moves the trigger into the header. */}
        <A11yMenu locale="de" />
        {children}
      </body>
    </html>
  );
}
