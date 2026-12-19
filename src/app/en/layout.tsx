import type { ReactNode } from 'react';
import { fontClasses } from '@/lib/fonts';
import '../globals.css';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={fontClasses}>
      <body>{children}</body>
    </html>
  );
}
